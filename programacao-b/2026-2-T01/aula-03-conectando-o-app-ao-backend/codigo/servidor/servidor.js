// ============================================================
// Servidor da agenda --- uma API REST com Express
// Cada dupla tem a sua própria lista de contatos:
//
//   GET    /duplas/:dupla/contatos        lista todos
//   GET    /duplas/:dupla/contatos/:id    um contato
//   POST   /duplas/:dupla/contatos        cria        -> 201
//   PUT    /duplas/:dupla/contatos/:id    substitui   -> 200
//   PATCH  /duplas/:dupla/contatos/:id    altera parte-> 200
//   DELETE /duplas/:dupla/contatos/:id    remove      -> 204
//
// Rodar:  npm install  e depois  npm start
// Lento:  npm run lento   (espera 1,5 s antes de cada resposta)
// ============================================================
import express from 'express';
import cors from 'cors';
import { randomUUID } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const PORTA = Number(process.env.PORT || 3000);
const ATRASO_MS = Number(process.env.ATRASO_MS || 0);
const ARQUIVO = process.env.ARQUIVO || 'dados.json';
const LIMITE_POR_DUPLA = 100;

// ---------- os dados: { 'dupla-07': [contato, contato, ...], ... } ----------
// Tudo fica na memória e é copiado para o arquivo a cada mudança.
// Um sistema de verdade usaria um banco de dados; a ideia é a mesma.
const banco = existsSync(ARQUIVO) ? JSON.parse(readFileSync(ARQUIVO, 'utf8')) : {};

function salvar() {
  writeFileSync(ARQUIVO, JSON.stringify(banco, null, 2));
}

// toda dupla nova começa com estes quatro contatos (e-mails fictícios)
const INICIAIS = [
  { nome: 'Nise da Silveira', email: 'nise@exemplo.com', cidade: 'Maceió (AL)' },
  { nome: 'César Lattes', email: 'lattes@exemplo.com', cidade: 'Curitiba (PR)' },
  { nome: 'Bertha Lutz', email: 'bertha@exemplo.com', cidade: 'São Paulo (SP)' },
  { nome: 'Tobias Barreto', email: 'tobias@exemplo.com', cidade: 'Tobias Barreto (SE)' },
];

function novoContato({ nome, email, cidade = '', favorito = false }) {
  return {
    id: randomUUID(),                 // quem cria o id é o servidor, nunca o app
    nome: nome.trim(),
    email: email.trim().toLowerCase(),
    cidade: cidade.trim(),
    favorito,
    criadoEm: new Date().toISOString(),
  };
}

function contatosDa(dupla) {
  if (!banco[dupla]) {
    banco[dupla] = INICIAIS.map(novoContato);
    salvar();
  }
  return banco[dupla];
}

// ---------- validação: o servidor NUNCA confia no que chega ----------
// parcial = true no PATCH: só confere os campos que vieram.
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

// só estes campos podem vir do app; id e criadoEm são do servidor
function soPermitidos(dados) {
  const limpo = {};
  for (const campo of ['nome', 'email', 'cidade', 'favorito']) {
    if (campo in dados) limpo[campo] = dados[campo];
  }
  return limpo;
}

function emailRepetido(lista, email, id) {
  const alvo = email.trim().toLowerCase();
  return lista.some((c) => c.email === alvo && c.id !== id);
}

// ---------- o aplicativo Express ----------
const app = express();
app.set('etag', false);   // sem cache condicional: todo GET responde 200 com a lista

// 1. registra cada requisição no terminal (é o que a turma vê projetado)
app.use((req, res, next) => {
  const inicio = Date.now();
  res.on('finish', () => {
    const hora = new Date().toLocaleTimeString('pt-BR');
    const corpo = req.body && Object.keys(req.body).length ? ' ' + JSON.stringify(req.body) : '';
    console.log(`${hora}  ${req.method.padEnd(6)} ${req.originalUrl}${corpo}  -> ${res.statusCode} (${Date.now() - inicio} ms)`);
  });
  next();
});

// 2. atraso artificial, para enxergar o "carregando" no celular
app.use((req, res, next) => setTimeout(next, ATRASO_MS));

// 3. CORS: autoriza páginas de outros endereços (o Snack Web) a chamar a API
app.use(cors());

// 4. transforma o corpo JSON da requisição em objeto: req.body
app.use(express.json({ limit: '10kb' }));

// o nome da dupla vira parte do caminho: só letras minúsculas, dígitos e hífen
app.param('dupla', (req, res, next, dupla) => {
  if (!/^[a-z0-9-]{1,30}$/.test(dupla)) {
    return res.status(400).json({ erro: 'nome de dupla inválido: use algo como dupla-07' });
  }
  req.contatos = contatosDa(dupla);
  next();
});

app.get('/', (req, res) => {
  res.json({
    mensagem: 'API da agenda --- COMP0511',
    exemplo: '/duplas/dupla-07/contatos',
  });
});

// ---------- as rotas: método + caminho + função ----------
app.get('/duplas/:dupla/contatos', (req, res) => {
  const ordenados = [...req.contatos].sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
  res.json(ordenados);                                   // 200 é o padrão
});

app.get('/duplas/:dupla/contatos/:id', (req, res) => {
  const contato = req.contatos.find((c) => c.id === req.params.id);
  if (!contato) return res.status(404).json({ erro: 'contato não encontrado' });
  res.json(contato);
});

app.post('/duplas/:dupla/contatos', (req, res) => {
  const dados = soPermitidos(req.body ?? {});
  const campos = validar(dados, false);
  if (Object.keys(campos).length) {
    return res.status(400).json({ erro: 'dados inválidos', campos });
  }
  if (emailRepetido(req.contatos, dados.email)) {
    return res.status(409).json({
      erro: 'e-mail já cadastrado',
      campos: { email: 'já existe um contato com este e-mail' },
    });
  }
  if (req.contatos.length >= LIMITE_POR_DUPLA) {
    return res.status(400).json({ erro: `limite de ${LIMITE_POR_DUPLA} contatos por dupla` });
  }
  const contato = novoContato(dados);
  req.contatos.push(contato);
  salvar();
  res.status(201).json(contato);                          // 201 Created
});

// PUT e PATCH diferem só em uma coisa: o PUT exige o contato inteiro
function alterar(parcial) {
  return (req, res) => {
    const contato = req.contatos.find((c) => c.id === req.params.id);
    if (!contato) return res.status(404).json({ erro: 'contato não encontrado' });

    const dados = soPermitidos(req.body ?? {});
    const campos = validar(dados, parcial);
    if (Object.keys(campos).length) {
      return res.status(400).json({ erro: 'dados inválidos', campos });
    }
    if ('email' in dados && emailRepetido(req.contatos, dados.email, contato.id)) {
      return res.status(409).json({
        erro: 'e-mail já cadastrado',
        campos: { email: 'já existe um contato com este e-mail' },
      });
    }
    if ('nome' in dados) contato.nome = dados.nome.trim();
    if ('email' in dados) contato.email = dados.email.trim().toLowerCase();
    if ('cidade' in dados) contato.cidade = dados.cidade.trim();
    else if (!parcial) contato.cidade = '';
    if ('favorito' in dados) contato.favorito = dados.favorito;
    else if (!parcial) contato.favorito = false;
    salvar();
    res.json(contato);
  };
}
app.put('/duplas/:dupla/contatos/:id', alterar(false));
app.patch('/duplas/:dupla/contatos/:id', alterar(true));

app.delete('/duplas/:dupla/contatos/:id', (req, res) => {
  const posicao = req.contatos.findIndex((c) => c.id === req.params.id);
  if (posicao === -1) return res.status(404).json({ erro: 'contato não encontrado' });
  req.contatos.splice(posicao, 1);
  salvar();
  res.status(204).end();                                  // 204 No Content
});

// ---------- o que sobrou: rota inexistente e erros ----------
app.use((req, res) => {
  res.status(404).json({ erro: `rota inexistente: ${req.method} ${req.path}` });
});

app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ erro: 'o corpo não é um JSON válido' });
  }
  if (err.status && err.status < 500) {                   // ex.: 413, corpo grande demais
    return res.status(err.status).json({ erro: err.message });
  }
  console.error(err);
  res.status(500).json({ erro: 'erro interno do servidor' });
});

app.listen(PORTA, () => {
  console.log(`Agenda ouvindo em http://localhost:${PORTA}` + (ATRASO_MS ? ` (atraso de ${ATRASO_MS} ms)` : ''));
});
