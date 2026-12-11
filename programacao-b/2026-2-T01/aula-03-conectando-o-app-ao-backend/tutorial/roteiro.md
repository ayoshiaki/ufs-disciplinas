# Conectando o app ao backend — roteiro prático

**COMP0511 — Programação B · DCOMP/UFS**
Prof. Dr. André Yoshiaki Kashiwabara — andreyoshiaki@dcomp.ufs.br

Este roteiro acompanha os slides. Continuamos no **Snack** (<https://snack.expo.dev>)
e no **Expo Go**, a partir do checkpoint 4 da aula passada. Hoje a agenda deixa de
ler dados de `randomuser.me` e passa a ler **e escrever** em um servidor que
**você** roda no seu próprio codespace do GitHub.

## Objetivos

Ao final desta aula você será capaz de:

- ler uma requisição e uma resposta HTTP: método, caminho, cabeçalho, corpo e código de status;
- explicar o que faz cada rota de um servidor Express e por que ele valida tudo de novo;
- concentrar o acesso à rede em um único arquivo (`api.js`) que as telas usam;
- montar um formulário com campos controlados, erro por campo e envio com `POST`;
- alterar com `PATCH` e remover com `DELETE`, mostrando sempre o que o servidor devolveu.

## Antes de começar

1. Abra o Snack do seu checkpoint 4. Se não o tiver, use
   [`codigo/agenda/ponto-de-partida/App.js`](../codigo/agenda/ponto-de-partida/App.js).
   **No seletor de versão do Snack, escolha o SDK 54.** No SDK 58, um bug do Snack
   (<https://github.com/expo/snack/issues/734>) impede que ele monte o
   `react-native-screens`, do qual a navegação depende, e o `package.json` mostra
   *Failed to resolve dependency*.
2. Suba o seu servidor no GitHub Codespaces (é preciso estar logado no GitHub):
   1. Abra o link **Abrir no Codespaces** da página da aula
      (<https://github.com/codespaces/new?repo=ayoshiaki/ufs-disciplinas&ref=main&devcontainer_path=.devcontainer/comp0511-aula03/devcontainer.json>) e clique em **Create codespace**. Na primeira vez leva de um a
      três minutos.
   2. No terminal do codespace, rode `npm start`. Deixe esse terminal aberto: cada
      requisição do seu app aparece ali em uma linha.
   3. **Torne a porta pública.** Na aba **Ports**, clique com o botão direito na
      porta `3000` e escolha **Port Visibility → Public**. A porta começa privada e
      volta a ser privada quando o codespace reinicia: confira de novo sempre que
      religá-lo. Com a porta privada, o GitHub responde com a página de login no
      lugar do servidor, e o app mostra *Não foi possível carregar: Failed to fetch*
      no Snack Web (ou *Network request failed* no Expo Go).
   4. Copie o endereço da coluna **Forwarded Address**, algo como
      `https://nome-aleatorio-abc123-3000.app.github.dev`.
3. Anote o **endereço do seu servidor** e o **nome da sua dupla** (como `dupla-07`).
   O codespace desliga depois de 30 minutos sem você mexer nele: se o app parar de
   responder, abra <https://github.com/codespaces>, religue-o e rode `npm start` de novo.
   O endereço continua o mesmo.
4. Abra o endereço do servidor no navegador do celular ou do notebook. Deve aparecer
   `{"mensagem":"API da agenda --- COMP0511", ...}`. Depois, acrescente
   `/duplas/dupla-07/contatos` (com a sua dupla) e veja os quatro contatos iniciais.

---

## 1. A pergunta do exercício de casa

Você favorita três contatos no celular, fecha o Expo Go e abre a mesma agenda no
Snack Web. As estrelas estão lá?

<details>
<summary>Resposta</summary>

**Não.** `useState` vive enquanto o componente está montado, no aparelho em que ele
roda. Para dois aparelhos verem os mesmos dados, os dados precisam morar em um
terceiro lugar que os dois consultam: um **servidor**. O app deixa de ser o dono dos
dados e passa a ser uma janela para eles.
</details>

---

## 2. O que viaja na rede

HTTP é um protocolo de **requisição e resposta**. O app manda uma requisição; o
servidor devolve uma resposta. O servidor não se lembra da requisição anterior:
cada uma leva tudo o que é preciso.

```
POST /duplas/dupla-07/contatos              ← método + caminho
Content-Type: application/json              ← cabeçalho
                                            
{"nome":"Grace Hopper","email":"grace@exemplo.com"}   ← corpo
```

```
201 Created                                 ← código de status
Content-Type: application/json

{"id":"8e2d...","nome":"Grace Hopper","email":"grace@exemplo.com",
 "cidade":"","favorito":false,"criadoEm":"2026-..."}
```

O corpo viaja como **texto**: `JSON.stringify` transforma o objeto em texto, e o
cabeçalho `Content-Type: application/json` avisa o servidor de que aquele texto é JSON.

### Recursos e métodos

O **caminho** nomeia a coisa (o *recurso*); o **método** diz o que fazer com ela.

| Método | Na agenda | Corpo | Seguro | Idempotente |
|---|---|---|---|---|
| `GET` | listar ou ler um contato | — | sim | sim |
| `POST` | criar um contato | o contato novo | não | não |
| `PUT` | substituir o contato inteiro | o contato completo | não | sim |
| `PATCH` | alterar parte do contato | só o que muda | não | não (o nosso, sim) |
| `DELETE` | remover | — | não | sim |

- **Seguro**: não muda nada no servidor.
- **Idempotente**: repetir tem o mesmo efeito que fazer uma vez. Dois `POST` iguais
  criariam dois contatos; dois `DELETE` removem um só.

### Códigos de status

A primeira casa diz de quem é o problema: `2xx` deu certo, `4xx` culpa do cliente,
`5xx` culpa do servidor.

| Código | Na agenda |
|---|---|
| `200 OK` | listou, leu ou alterou |
| `201 Created` | criou; o corpo é o contato novo |
| `204 No Content` | removeu; **não há corpo** |
| `400 Bad Request` | dados inválidos |
| `404 Not Found` | `id` ou rota que não existe |
| `409 Conflict` | e-mail que já está na lista |
| `500` | erro no código do servidor |

### Experimente: o painel HTTP

Cole [`codigo/01-painel-http/App.js`](../codigo/01-painel-http/App.js) em um Snack
novo, troque `SERVIDOR` e `DUPLA` no topo e toque nos quatro botões.

**Antes de tocar duas vezes em "Criar Ada", escreva a sua resposta:** o que volta na
segunda vez? O `fetch` cai no `catch`?

<details>
<summary>Resposta</summary>

Volta **`409 Conflict`**, com o corpo
`{"erro":"e-mail já cadastrado","campos":{"email":"já existe um contato com este e-mail"}}`.
E **não** há exceção: para o `fetch`, uma resposta 409 é uma resposta como outra
qualquer. Ele só rejeita quando não há resposta nenhuma (sem rede, endereço errado).
Quem separa sucesso de erro é `resposta.ok` (verdadeiro para 200–299).
</details>

---

## 3. O servidor

O servidor está pronto em [`codigo/servidor/servidor.js`](../codigo/servidor/servidor.js)
e é ele que roda no seu codespace. Você não precisa escrevê-lo, mas precisa saber lê-lo.

### Rotas

Uma rota Express é **método + caminho + função**. `:dupla` e `:id` são partes
variáveis do caminho e chegam em `req.params`.

```js
app.get('/duplas/:dupla/contatos/:id', (req, res) => {
  const contato = req.contatos.find((c) => c.id === req.params.id);
  if (!contato) return res.status(404).json({ erro: 'contato não encontrado' });
  res.json(contato);                           // 200 é o padrão
});
```

| Método | Caminho | Corpo | Resposta |
|---|---|---|---|
| `GET` | `/duplas/:dupla/contatos` | — | `200` + vetor ordenado por nome |
| `GET` | `/duplas/:dupla/contatos/:id` | — | `200` + contato, ou `404` |
| `POST` | `/duplas/:dupla/contatos` | `{ nome, email, cidade? }` | `201`; `400`; `409` |
| `PUT` | `/duplas/:dupla/contatos/:id` | contato inteiro | `200`; `400`; `404`; `409` |
| `PATCH` | `/duplas/:dupla/contatos/:id` | só o que muda | `200`; `400`; `404`; `409` |
| `DELETE` | `/duplas/:dupla/contatos/:id` | — | `204` sem corpo, ou `404` |

Todo erro volta no formato `{ "erro": "mensagem", "campos": { "email": "..." } }`,
com `campos` só quando o problema é de um campo específico.

### Middleware

Antes das rotas, toda requisição passa por funções `(req, res, next)` registradas
com `app.use`, na ordem: registrar no terminal → atraso (só no modo lento) →
`cors()` → `express.json()`, que transforma o corpo em `req.body`. Se nenhuma rota
casar, a resposta é `404`; se uma rota lançar exceção, `500`.

### Por que o servidor valida de novo?

**Antes de ler a resposta, escreva a sua:** o app vai validar o formulário antes de
enviar. O servidor ainda precisa validar?

<details>
<summary>Resposta</summary>

**Sim.** Qualquer programa fala HTTP, não só o nosso app. Este comando passa longe
do formulário:

```sh
curl -X POST -H 'Content-Type: application/json' \
  -d '{"nome":"","email":"x","favorito":"sim"}' \
  https://.../duplas/dupla-07/contatos
```

No app, a validação é **conforto** (rápida, sem rede, mensagem amigável). No servidor,
é **segurança**: é quem decide. Pelo mesmo motivo, o `id` é criado pelo servidor, e
um `id` enviado pelo app é descartado.
</details>

### CORS e o endereço público

- **CORS.** O navegador só entrega a uma página respostas de *outro* endereço se esse
  endereço autorizar. Por isso, quem usa o **Snack Web** vê no terminal uma linha
  `OPTIONS` antes de cada `POST`, `PATCH` e `DELETE`: é o navegador perguntando se
  pode. O Expo Go não é navegador e não pergunta. `app.use(cors())` autoriza todos.
- **Endereço público.** `localhost` no celular é o próprio celular. Por isso o
  servidor roda num **codespace** do GitHub, uma máquina na nuvem: o GitHub
  encaminha a porta 3000 para um endereço `https` público, como
  `https://nome-aleatorio-abc123-3000.app.github.dev`. Se o servidor mudar de
  lugar, o endereço muda; é por isso que ele fica em **uma** linha do seu `api.js`.

---

## 4. Uma camada para a rede: `api.js`

Hoje três telas vão falar com o servidor, de quatro jeitos. Em vez de espalhar
`fetch` pelas telas, um arquivo só conhece o servidor; as telas chamam funções com
nome do que querem fazer.

No Snack, crie o arquivo `api.js` pelo ícone de **novo arquivo**, na barra lateral.

```js
const SERVIDOR = 'https://COLE-O-ENDERECO-3000.app.github.dev';  // o seu codespace
const DUPLA = 'dupla-00';                                       // a sua dupla

const CONTATOS = `${SERVIDOR}/duplas/${DUPLA}/contatos`;

// Uma requisição HTTP qualquer. Devolve o JSON da resposta
// ou lança um Error com .status e .campos (erros por campo).
async function requisitar(url, metodo = 'GET', corpo) {
  const opcoes = { method: metodo, headers: {} };
  if (corpo !== undefined) {
    opcoes.headers['Content-Type'] = 'application/json';
    opcoes.body = JSON.stringify(corpo);
  }

  const resposta = await fetch(url, opcoes);      // sem rede: lança aqui
  if (resposta.status === 204) {
    return null;                                  // 204: deu certo, sem corpo
  }
  // se o corpo não for JSON (ex.: página de erro do GitHub ou de um túnel), segue com {}
  const json = await resposta.json().catch(() => ({}));

  if (!resposta.ok) {                             // 400, 404, 409, 500...
    const erro = new Error(json.erro || `HTTP ${resposta.status}`);
    erro.status = resposta.status;
    erro.campos = json.campos || {};
    throw erro;
  }
  return json;
}

export function listarContatos() {
  return requisitar(CONTATOS);
}
```

Na tela: `import { listarContatos } from './api';`

| Resultado | O que a tela recebe |
|---|---|
| `200`, `201` | o JSON |
| `204` | `null` |
| `400`, `409` | `Error` com `.campos` |
| `404`, `500` | `Error` com `.status` |
| sem rede | `TypeError` lançado pelo `fetch` |

Uma regra só: se deu certo, devolve; se não, **lança**. A tela usa um único
`try`/`catch` para os dois tipos de falha.

### Tarefa 1 — checkpoint 1: a lista vem do nosso servidor (15 min)

1. crie `api.js` com `requisitar` e `listarContatos`;
2. preencha `SERVIDOR` e `DUPLA`;
3. na Lista, troque o `fetch` por `setContatos(await listarContatos())`;
4. apague `paraContato`, `endereco` e o controle de página: o servidor já responde no
   formato das telas (`id`, `nome`, `email`, `cidade`, `favorito`);
5. os contatos não têm foto: faça um componente `Avatar` com as iniciais do nome em um
   círculo; na linha, mostre a cidade (ou o e-mail, se não houver cidade).

**Conferência:** aparecem Bertha Lutz, César Lattes, Nise da Silveira e Tobias
Barreto; no terminal do seu codespace surge um `GET` com o nome da sua dupla.

---

## 5. Formulários e `POST`

### Campos controlados

Um **campo controlado** mostra o que está no estado e avisa cada tecla:

```js
const [email, setEmail] = useState('');

<TextInput
  value={email}
  onChangeText={setEmail}
  keyboardType="email-address"   // teclado com @
  autoCapitalize="none"          // nada de "Ana@..."
  autoCorrect={false}
/>
```

### Um objeto de erros

`validar` devolve `{ campo: 'mensagem' }` só para os campos com problema — o mesmo
formato do `campos` que o servidor devolve no `400` e no `409`. Assim, erros do app e
do servidor vão para o mesmo estado e aparecem no mesmo lugar.

```js
function validar({ nome, email }) {
  const erros = {};
  if (nome.trim().length < 2) {
    erros.nome = 'o nome precisa de ao menos 2 letras';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    erros.email = 'e-mail inválido';
  }
  return erros;               // {} quando está tudo certo
}

function Campo({ rotulo, erro, ...props }) {
  return (
    <View>
      <Text>{rotulo}</Text>
      <TextInput {...props} />
      {erro && <Text style={estilos.erro}>{erro}</Text>}
    </View>
  );
}
```

A demonstração sem rede está em [`codigo/02-formulario/App.js`](../codigo/02-formulario/App.js).

### Enviar

```js
async function salvar() {
  const encontrados = validar({ nome, email });
  setErros(encontrados);
  setErroGeral(null);
  if (Object.keys(encontrados).length > 0) return;

  setEnviando(true);                          // desliga o botão: nada de POST duplo
  try {
    await criarContato({ nome, email, cidade });
    navigation.goBack();
  } catch (e) {
    setErros(e.campos || {});                 // 400/409: erro em um campo
    if (!e.campos || Object.keys(e.campos).length === 0) {
      setErroGeral(e.message);                // sem rede, 500...
    }
    setEnviando(false);
  }
}
```

No botão: `disabled={enviando}` e, enquanto envia, um `ActivityIndicator` no lugar do
texto. Dois toques rápidos fariam dois `POST` — e `POST` não é idempotente.

### A Lista volta desatualizada

**Antes de testar, escreva a sua resposta:** a Lista carrega com
`useEffect(() => { carregar(); }, [])`. Você cria a Grace Hopper na tela Novo e volta.
A Grace aparece?

<details>
<summary>Resposta</summary>

**Não.** A Lista nunca saiu da pilha: continuou montada enquanto o Novo estava por
cima, e o efeito com `[]` só roda ao montar. A saída é rodar a busca toda vez que a
tela **volta a ficar visível**:

```js
import { useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';

useFocusEffect(
  useCallback(() => {
    carregar();
  }, [])
);
```

O `useCallback` impede que a função mude a cada renderização — sem ele, o efeito
rodaria em laço.
</details>

### Um botão no cabeçalho

```js
<Pilha.Screen
  name="Lista"
  component={Lista}
  options={({ navigation }) => ({
    title: 'Contatos',
    headerRight: () => (
      <Pressable onPress={() => navigation.navigate('Novo')}>
        <Text style={estilos.acaoCabecalho}>+ Novo</Text>
      </Pressable>
    ),
  })}
/>
<Pilha.Screen name="Novo" component={Novo} options={{ title: 'Novo contato' }} />
```

### Tarefa 2 — checkpoint 2: criar contatos (20 min)

1. em `api.js`, escreva `criarContato(dados)` (um `POST` em `CONTATOS`);
2. crie a tela Novo: nome, e-mail e cidade (opcional);
3. valide no app; mostre cada erro embaixo do seu campo;
4. envie; erros do servidor (`e.campos`) no mesmo lugar; erro geral acima do botão;
5. desligue o botão enquanto envia;
6. ponha `+ Novo` no cabeçalho da Lista;
7. troque o `useEffect` da Lista por `useFocusEffect`.

**Conferência:**

- nome `G` e e-mail `grace`: dois erros, e **nenhuma** linha nova no terminal;
- Grace Hopper com `grace@exemplo.com`: `POST ... -> 201` e ela aparece na Lista ao voltar;
- outro contato com `GRACE@exemplo.com`: `409`, com a mensagem embaixo do e-mail.

---

## 6. Alterar e remover

### `PUT` ou `PATCH`?

`PUT` **substitui** o recurso inteiro: o que faltar é apagado. `PATCH` manda só as
**mudanças**. Para ligar a estrela, `PATCH` com `{ "favorito": true }` basta. No nosso
servidor, `PUT` sem `cidade` deixa a cidade vazia; `PATCH` sem `cidade` não toca nela.

```js
export function alterarContato(id, mudancas) {
  return requisitar(`${CONTATOS}/${id}`, 'PATCH', mudancas);
}

export function removerContato(id) {
  return requisitar(`${CONTATOS}/${id}`, 'DELETE');
}
```

### A verdade é o que o servidor diz

No Detalhe, o contato vira estado local, que começa com o que veio da Lista e é
substituído pelo que o servidor devolver:

```js
const [contato, setContato] = useState(route.params.contato);

async function alternarFavorito() {
  setOcupado(true);
  setErro(null);
  try {
    const atualizado = await alterarContato(contato.id, { favorito: !contato.favorito });
    setContato(atualizado);                   // o que ficou gravado
  } catch (e) {
    setErro(e.message);
  } finally {
    setOcupado(false);
  }
}
```

Não use `setContato({ ...contato, favorito: true })`: a mudança pode ter falhado, e a
tela estaria mentindo. A Lista não precisa ser avisada — o `useFocusEffect` relê o
servidor quando ela volta a aparecer.

### Remover, com confirmação

`DELETE` responde `204 No Content`: deu certo e não há corpo (por isso `requisitar`
devolve `null` antes de chamar `.json()`). Remover não tem volta, então o primeiro
toque só pergunta:

```js
async function remover() {
  if (!confirmando) {                         // primeiro toque só pergunta
    setConfirmando(true);
    return;
  }
  setOcupado(true);
  setErro(null);
  try {
    await removerContato(contato.id);
    navigation.goBack();
  } catch (e) {
    setErro(e.message);
    setOcupado(false);
    setConfirmando(false);
  }
}
```

O botão muda para vermelho com o texto *Toque de novo para remover*. Funciona igual
no celular e no Snack Web.

### Quando o servidor não colabora

| Sintoma | Causa provável e o que fazer |
|---|---|
| `Network request failed` | endereço do servidor errado, com `http://` ou com `/` no final; confira `SERVIDOR` |
| `HTTP 502` | o servidor parou ou o codespace desligou: religue-o e rode `npm start` de novo |
| `Failed to fetch` no Snack Web, resposta em HTML (página de login do GitHub) ou `HTTP 401` | a porta 3000 está privada: aba **Ports** → **Port Visibility** → **Public** |
| *Failed to resolve dependency* no `package.json` do Snack | Snack no SDK 58 (bug do Snack): escolha o SDK 54 |
| `400` dizendo que falta o nome, e você mandou | faltou `Content-Type: application/json`: o servidor não leu o corpo |
| `404 rota inexistente` | caminho digitado errado (`/contato` em vez de `/contatos`) |
| Falha só no Snack Web, com aviso de CORS | servidor sem `cors()`; no celular funciona |
| A Lista não mostra o que acabou de criar | `useEffect(..., [])` em vez de `useFocusEffect` |
| Dois contatos iguais | botão ligado durante o envio |

### Tarefa 3 — checkpoint 3: alterar e remover (15 min)

1. em `api.js`, escreva `alterarContato(id, mudancas)` e `removerContato(id)`;
2. no Detalhe, o contato vira estado local;
3. um botão de estrela faz `PATCH` com `{ favorito }` e chama `setContato` com a resposta;
4. um botão Remover, com confirmação em dois toques, faz `DELETE` e volta para a Lista;
5. na Lista, mostre `★` nos favoritos.

**Conferência:** favoritar → `PATCH ... -> 200` e a estrela aparece na Lista; remover →
`DELETE ... -> 204` e o contato sumiu. Abra a agenda no Snack Web: os mesmos dados.

---

## 7. Desafio para casa

A partir do checkpoint 3:

1. **editar**: no Detalhe, um botão *Editar* abre o formulário preenchido com o
   contato e salva com `PUT` (escreva `substituirContato(id, contato)` em `api.js`);
   o mesmo `409` do e-mail repetido deve aparecer embaixo do campo;
2. um interruptor (`Switch`) **só favoritos** no topo da Lista;
3. **estrela otimista**: a estrela muda no instante do toque, antes da resposta; se o
   servidor responder erro, ela **volta** ao que era e a mensagem aparece;
4. **sem rede**: sempre que `listarContatos` der certo, guarde a lista com
   `AsyncStorage`; quando falhar, mostre a última lista guardada com um aviso
   *offline — dados de HH:MM*, em vez da tela de erro.

Para o item 4, instale pelo Snack (aceite o **Add dependency**):

```js
import AsyncStorage from '@react-native-async-storage/async-storage';

await AsyncStorage.setItem('contatos', JSON.stringify({ quando: Date.now(), contatos }));
const guardado = JSON.parse(await AsyncStorage.getItem('contatos'));   // null se não houver
```

Pergunta que decide o item 1: a tela Novo e a tela Editar precisam ser dois
componentes? Dica: o formulário pode receber os valores iniciais e a função de
salvar por props.

**Entrega:** a URL do Snack, pelo SIGAA.

### Critérios de avaliação

| Critério | Peso |
|---|---|
| Editar com `PUT`, com erros do app e do servidor por campo | 30% |
| O filtro "só favoritos" combina com a busca por nome | 15% |
| A estrela otimista desfaz a mudança quando o servidor falha | 25% |
| Sem rede, a última lista aparece com o aviso e o horário | 30% |

---

## Referências

- MDN — An Overview of HTTP — <https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview>
- MDN — Using the Fetch API — <https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch>
- MDN — Cross-Origin Resource Sharing (CORS) — <https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS>
- Fielding, R. T.; Nottingham, M.; Reschke, J. *HTTP Semantics*. RFC 9110, 2022 — §9 (métodos) e §15 (códigos de status). DOI 10.17487/RFC9110.
- Dusseault, L.; Snell, J. *PATCH Method for HTTP*. RFC 5789, 2010. DOI 10.17487/RFC5789.
- Fielding, R. T. *Architectural Styles and the Design of Network-based Software Architectures*. Tese (Doutorado), UC Irvine, 2000 — cap. 5 (REST).
- Express 5.x — Routing, Using middleware, Error handling — <https://expressjs.com/>
- Brown, E. *Web Development with Node and Express*. 2. ed. O'Reilly, 2019.
- Fowler, M. *Patterns of Enterprise Application Architecture*. Addison-Wesley, 2002 — cap. 18, *Gateway*.
- OWASP Top 10:2021 — A04 Insecure Design — <https://owasp.org/Top10/A04_2021-Insecure_Design/>
- React Docs — Reacting to Input with State — <https://react.dev/learn>
- React Native Docs — Handling Text Input, TextInput — <https://reactnative.dev/docs/getting-started>
- React Navigation Docs — Navigation lifecycle, `useFocusEffect`, Header buttons — <https://reactnavigation.org/docs/getting-started>
- `@react-native-async-storage/async-storage` — <https://docs.expo.dev/versions/latest/sdk/async-storage/>
- GitHub Docs — Forwarding ports in your codespace — <https://docs.github.com/en/codespaces/developing-in-a-codespace/forwarding-ports-in-your-codespace>

A lista completa, com dados bibliográficos, está em [`../referencias.bib`](../referencias.bib).
