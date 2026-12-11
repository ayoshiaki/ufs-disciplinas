// ============================================================
// Servidor da agenda --- versão de PRODUÇÃO
// Mesmas rotas e mesmas respostas do servidor da aula; o app não muda.
// O que muda:
//   - os dados ficam num banco Postgres (DATABASE_URL), não em dados.json;
//   - a porta vem da hospedagem (PORT);
//   - limite de requisições por IP e CORS configurável (ORIGENS).
//
// Rodar:  DATABASE_URL='postgresql://...' npm start
// ============================================================
import express from 'express';
import cors from 'cors';
import { rateLimit } from 'express-rate-limit';
import pg from 'pg';
import { randomUUID } from 'node:crypto';

const PORTA = Number(process.env.PORT || 3000);
const LIMITE_POR_DUPLA = 100;
// ORIGENS: endereços de páginas web autorizadas, separados por vírgula.
// Sem ela, qualquer página pode chamar a API (o app nativo não usa CORS).
const ORIGENS = process.env.ORIGENS ? process.env.ORIGENS.split(',').map((o) => o.trim()) : '*';

if (!process.env.DATABASE_URL) {
  console.error('Falta a variável DATABASE_URL com o endereço do banco Postgres.');
  process.exit(1);
}

// ---------- o banco ----------
// Um pool reaproveita conexões entre requisições.
// O endereço do Neon termina em ?sslmode=require: o pg liga o TLS sozinho.
const banco = new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 5 });
// O Neon desliga o banco depois de alguns minutos parado e fecha as conexões
// ociosas. Sem este tratador, o erro derrubaria o servidor inteiro; com ele,
// o pool descarta a conexão e abre outra na próxima consulta.
banco.on('error', (e) => console.error('conexão com o banco perdida:', e.message));

async function criarTabelas() {
  await banco.query(`
    CREATE TABLE IF NOT EXISTS duplas (
      nome TEXT PRIMARY KEY
    );
    CREATE TABLE IF NOT EXISTS contatos (
      id        UUID PRIMARY KEY,
      dupla     TEXT NOT NULL REFERENCES duplas(nome),
      nome      TEXT NOT NULL,
      email     TEXT NOT NULL,
      cidade    TEXT NOT NULL DEFAULT '',
      favorito  BOOLEAN NOT NULL DEFAULT FALSE,
      criado_em TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      UNIQUE (dupla, email)            -- o banco também recusa e-mail repetido
    );
  `);
}

// toda dupla nova começa com estes quatro contatos (e-mails fictícios)
const INICIAIS = [
  { nome: 'Nise da Silveira', email: 'nise@exemplo.com', cidade: 'Maceió (AL)' },
  { nome: 'César Lattes', email: 'lattes@exemplo.com', cidade: 'Curitiba (PR)' },
  { nome: 'Bertha Lutz', email: 'bertha@exemplo.com', cidade: 'São Paulo (SP)' },
  { nome: 'Tobias Barreto', email: 'tobias@exemplo.com', cidade: 'Tobias Barreto (SE)' },
];

// linha do banco -> o mesmo objeto JSON que o servidor da aula devolvia
function paraJSON(linha) {
  return {
    id: linha.id,
    nome: linha.nome,
    email: linha.email,
    cidade: linha.cidade,
    favorito: linha.favorito,
    criadoEm: new Date(linha.criado_em).toISOString(),
  };
}

async function inserir(dupla, { nome, email, cidade = '', favorito = false }) {
  const { rows } = await banco.query(
    `INSERT INTO contatos (id, dupla, nome, email, cidade, favorito)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,       // $1, $2...: nunca concatene texto no SQL
    [randomUUID(), dupla, nome.trim(), email.trim().toLowerCase(), cidade.trim(), favorito],
  );
  return paraJSON(rows[0]);
}

// cria a dupla (e os quatro iniciais) no primeiro acesso
async function garantirDupla(dupla) {
  const { rowCount } = await banco.query(
    'INSERT INTO duplas (nome) VALUES ($1) ON CONFLICT DO NOTHING', [dupla]);
  if (rowCount === 1) {
    for (const c of INICIAIS) await inserir(dupla, c);
  }
}

// ---------- validação: igual à do servidor da aula ----------
function validar(dados, parcial) {
  const campos = {};
  const veio = (campo) => !parcial || campo in dados;

  if (veio('nome') && (typeof dados.nome !== 'string' || dados.nome.trim().length < 2)) {
    campos.nome = 'o nome precisa de ao menos 2 letras';
  }
  if (veio('email') && (typeof dados.email !== 'string'
      || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dados.email.trim()))) {
    campos.email = 'e-mail inválido';
  }
  if ('cidade' in dados && typeof dados.cidade !== 'string') {
    campos.cidade = 'a cidade deve ser um texto';
  }
  if ('favorito' in dados && typeof dados.favorito !== 'boolean') {
    campos.favorito = 'favorito deve ser true ou false';
  }
  return campos;
}

function soPermitidos(dados) {
  const limpo = {};
  for (const campo of ['nome', 'email', 'cidade', 'favorito']) {
    if (campo in dados) limpo[campo] = dados[campo];
  }
  return limpo;
}

const REPETIDO = {
  erro: 'e-mail já cadastrado',
  campos: { email: 'já existe um contato com este e-mail' },
};
const ehRepetido = (e) => e.code === '23505';   // código do Postgres para UNIQUE violado

// ---------- o aplicativo Express ----------
const app = express();
app.set('etag', false);
app.set('trust proxy', 1);   // atrás do proxy da hospedagem: o IP real vem em X-Forwarded-For

// 1. registra cada requisição (aparece nos logs da hospedagem)
app.use((req, res, next) => {
  const inicio = Date.now();
  res.on('finish', () => {
    console.log(`${req.method.padEnd(6)} ${req.originalUrl}  -> ${res.statusCode} (${Date.now() - inicio} ms)`);
  });
  next();
});

// 2. no máximo 120 requisições por minuto por IP
app.use(rateLimit({
  windowMs: 60 * 1000,
  limit: 120,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { erro: 'muitas requisições: espere um minuto' },
}));

// 3. CORS e corpo JSON (no máximo 10 kB)
app.use(cors({ origin: ORIGENS }));
app.use(express.json({ limit: '10kb' }));

app.param('dupla', async (req, res, next, dupla) => {
  if (!/^[a-z0-9-]{1,30}$/.test(dupla)) {
    return res.status(400).json({ erro: 'nome de dupla inválido: use algo como dupla-07' });
  }
  await garantirDupla(dupla);
  next();
});

app.get('/', (req, res) => {
  res.json({ mensagem: 'API da agenda --- COMP0511', exemplo: '/duplas/dupla-07/contatos' });
});

// a hospedagem chama esta rota para saber se o servidor está de pé
app.get('/saude', async (req, res) => {
  await banco.query('SELECT 1');
  res.json({ ok: true });
});

// ---------- as rotas ----------
app.get('/duplas/:dupla/contatos', async (req, res) => {
  const { rows } = await banco.query('SELECT * FROM contatos WHERE dupla = $1', [req.params.dupla]);
  const contatos = rows.map(paraJSON).sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
  res.json(contatos);
});

async function buscar(dupla, id) {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;        // nem chega a consultar o banco
  const { rows } = await banco.query(
    'SELECT * FROM contatos WHERE dupla = $1 AND id = $2', [dupla, id]);
  return rows[0] ? paraJSON(rows[0]) : null;
}

app.get('/duplas/:dupla/contatos/:id', async (req, res) => {
  const contato = await buscar(req.params.dupla, req.params.id);
  if (!contato) return res.status(404).json({ erro: 'contato não encontrado' });
  res.json(contato);
});

app.post('/duplas/:dupla/contatos', async (req, res) => {
  const dados = soPermitidos(req.body ?? {});
  const campos = validar(dados, false);
  if (Object.keys(campos).length) {
    return res.status(400).json({ erro: 'dados inválidos', campos });
  }
  const { rows } = await banco.query(
    'SELECT COUNT(*)::int AS n FROM contatos WHERE dupla = $1', [req.params.dupla]);
  if (rows[0].n >= LIMITE_POR_DUPLA) {
    return res.status(400).json({ erro: `limite de ${LIMITE_POR_DUPLA} contatos por dupla` });
  }
  try {
    res.status(201).json(await inserir(req.params.dupla, dados));
  } catch (e) {
    if (ehRepetido(e)) return res.status(409).json(REPETIDO);
    throw e;
  }
});

// PUT e PATCH diferem só em uma coisa: o PUT exige o contato inteiro
function alterar(parcial) {
  return async (req, res) => {
    const atual = await buscar(req.params.dupla, req.params.id);
    if (!atual) return res.status(404).json({ erro: 'contato não encontrado' });

    const dados = soPermitidos(req.body ?? {});
    const campos = validar(dados, parcial);
    if (Object.keys(campos).length) {
      return res.status(400).json({ erro: 'dados inválidos', campos });
    }
    const novo = {
      nome: 'nome' in dados ? dados.nome.trim() : atual.nome,
      email: 'email' in dados ? dados.email.trim().toLowerCase() : atual.email,
      cidade: 'cidade' in dados ? dados.cidade.trim() : (parcial ? atual.cidade : ''),
      favorito: 'favorito' in dados ? dados.favorito : (parcial ? atual.favorito : false),
    };
    try {
      const { rows } = await banco.query(
        `UPDATE contatos SET nome = $3, email = $4, cidade = $5, favorito = $6
         WHERE dupla = $1 AND id = $2 RETURNING *`,
        [req.params.dupla, atual.id, novo.nome, novo.email, novo.cidade, novo.favorito],
      );
      res.json(paraJSON(rows[0]));
    } catch (e) {
      if (ehRepetido(e)) return res.status(409).json(REPETIDO);
      throw e;
    }
  };
}
app.put('/duplas/:dupla/contatos/:id', alterar(false));
app.patch('/duplas/:dupla/contatos/:id', alterar(true));

app.delete('/duplas/:dupla/contatos/:id', async (req, res) => {
  const contato = await buscar(req.params.dupla, req.params.id);
  if (!contato) return res.status(404).json({ erro: 'contato não encontrado' });
  await banco.query('DELETE FROM contatos WHERE dupla = $1 AND id = $2', [req.params.dupla, contato.id]);
  res.status(204).end();
});

// ---------- rota inexistente e erros ----------
app.use((req, res) => {
  res.status(404).json({ erro: `rota inexistente: ${req.method} ${req.path}` });
});

app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ erro: 'o corpo não é um JSON válido' });
  }
  if (err.status && err.status < 500) {
    return res.status(err.status).json({ erro: err.message });
  }
  console.error(err);                                    // o detalhe fica no log, não na resposta
  res.status(500).json({ erro: 'erro interno do servidor' });
});

try {
  await criarTabelas();
} catch (e) {
  console.error(`Não consegui falar com o banco (confira a DATABASE_URL): ${e.message}`);
  process.exit(1);
}
app.listen(PORTA, () => {
  console.log(`Agenda (produção) ouvindo na porta ${PORTA}`);
});
