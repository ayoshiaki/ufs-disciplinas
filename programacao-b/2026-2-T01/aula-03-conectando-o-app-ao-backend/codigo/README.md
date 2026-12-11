# Código da aula --- Conectando o app ao backend

Dois lados:

- `servidor/` é a API REST (Node + Express) que **cada aluno roda** no seu próprio
  GitHub Codespaces, com a porta 3000 pública em https. Veja
  `../tutorial/roteiro-backend-codespaces.pdf` e `servidor/README.md`.
- Todo o resto são arquivos de um projeto **Snack** (https://snack.expo.dev).
  Abra o Snack, apague o `App.js` que vem pronto e cole o arquivo desejado.

A partir do checkpoint 1 a agenda tem **dois arquivos**: `App.js` e `api.js`. No
Snack, crie o segundo pelo ícone de novo arquivo, na barra lateral de arquivos.
Em todo `api.js` (e no `01-painel-http`), troque as duas linhas do topo:

```js
const SERVIDOR = 'https://COLE-O-ENDERECO-3000.app.github.dev';  // o seu codespace
const DUPLA = 'dupla-00';                                         // a sua dupla
```

O endereço é o do codespace (`...-3000.app.github.dev`), sem `/` no final. No
plano B, ele pode ser de um túnel da Cloudflare ou do ngrok (`...ngrok-free.app`).
As requisições já mandam o cabeçalho `ngrok-skip-browser-warning`, sem o qual o
Snack **Web** falha com erro de CORS atrás do ngrok gratuito; veja
`servidor/README.md`.

Como nas aulas anteriores, o Snack mostra **Add dependency** para as bibliotecas
de navegação e de área segura: aceite.

| Diretório | Quando usar na aula | O que introduz |
|---|---|---|
| `servidor/` | Bloco do servidor --- projetar o código e o terminal | rotas, `express.json`, validação, 201/400/404/409/204, CORS |
| `01-painel-http/` | Bloco de HTTP --- demonstração | a requisição e a resposta cruas: método, caminho, corpo, status |
| `02-formulario/` | Bloco de formulários --- demonstração | campos controlados, objeto de erros, validar antes de enviar |
| `agenda/ponto-de-partida/` | Início da aula | o checkpoint 4 da aula anterior (lê de `randomuser.me`) |
| `agenda/checkpoint-1/` | Gabarito da Tarefa 1 | `api.js` com `requisitar` e `listarContatos`; a Lista lê do nosso servidor |
| `agenda/checkpoint-2/` | Gabarito da Tarefa 2 | tela Novo, `criarContato` (POST), erros do servidor por campo, `useFocusEffect` |
| `agenda/checkpoint-3/` | Gabarito final | favorito com `alterarContato` (PATCH), remover com `removerContato` (DELETE) |
| `servidor-producao/` | Tutorial final (`../tutorial/producao.pdf`) | mesmas rotas com Postgres (`DATABASE_URL`), limite de requisições, `/saude` |
| `app-producao/` | Tutorial final | `api.js` com `EXPO_PUBLIC_API_URL` e `eas.json` com o perfil que gera APK |

## Como foi testado

**No Snack, use o SDK 54.** No SDK 58, o Snack não consegue montar o
`react-native-screens`, do qual o React Navigation depende: o `package.json`
mostra *Failed to resolve dependency* com vários `Unknown prop type ...
"undefined"` do `@react-native/codegen`, em qualquer versão do pacote (bug do
Snack: https://github.com/expo/snack/issues/734). No SDK 54 funciona. Atenção:
o Expo Go novo das lojas só abre projetos SDK 58; se o celular não abrir o QR
code, use o botão **Web** do Snack.

**Expo SDK 58 fora do Snack.** O código não precisa de mudança para o SDK 58:
nenhuma API removida no React Native 0.87/0.88 é usada, o React Navigation
continua na 7 e o `react-native-safe-area-context` foi para a 5.11 sem mudança
de API.

Em 2026-12-11, num projeto `blank@sdk-58` (expo 58.1.2, React 19.3, React
Native 0.88.2, `@react-navigation/native` 7.5, `native-stack` 7.21,
`react-native-safe-area-context` 5.11; `expo-doctor` sem problemas):

- os seis programas empacotam com `expo export --platform web`;
- com Jest (`jest-expo` 58 e Testing Library 14), cada `App.js` foi renderizado
  conversando com o servidor de verdade (porta 3999): no `01-painel-http`,
  200/201/409/400/404; no `02-formulario`, `ana@` recusado e `ana@x.com`
  aceito; no `ponto-de-partida`, a lista carrega do `randomuser.me`; no
  `checkpoint-1`, os quatro contatos e o Detalhe; no `checkpoint-2`, os dois
  erros sem `POST`, `POST` 201 com a Grace na Lista e 409 com "já existe um
  contato com este e-mail"; no `checkpoint-3`, `PATCH` 200 com "★ Favorito" e
  `DELETE` 204 em dois toques, de volta à Lista sem a Grace.

Não foi testado no SDK 58: o Expo Go num celular de verdade. Em 2026-12-11, o
`checkpoint-1` rodou no Snack Web (SDK 54) contra o servidor num codespace com a
porta 3000 pública; com a porta privada, o app mostrava *Failed to fetch*.

Em 2026-09-27, com Expo SDK 57 / React Native 0.86, cada `App.js` foi
empacotado com `expo export --platform web` e aberto em uma janela de 390×800,
apontando para o servidor rodando em `localhost:3000` (Node 24, Express 5.2):

- `01-painel-http`: Listar → 200; Criar Ada → 201, e de novo → 409; Criar
  inválido → 400 com os dois campos; Rota errada → 404.
- `02-formulario`: e-mail `ana@` recusado; `ana@x.com` aceito.
- `checkpoint-1`: a lista mostra os quatro contatos iniciais; o Detalhe abre.
- `checkpoint-2`: nome `G` e e-mail `grace` mostram os dois erros sem chamar o
  servidor; Grace Hopper válida é criada e aparece na Lista ao voltar; outro
  contato com `GRACE@exemplo.com` volta 409 e a mensagem aparece sob o e-mail.
- `checkpoint-3`: favoritar → PATCH 200 e a estrela aparece na Lista; remover em
  dois toques → DELETE 204, volta e o contato sumiu.

Em 2026-09-30, pelo ngrok gratuito: o Expo Go listou, criou, favoritou e
removeu contatos; no Snack Web, sem o cabeçalho `ngrok-skip-browser-warning` o
`GET` falhava por CORS, e com ele a consulta `OPTIONS` voltou 204 e o `GET` 200,
ambos com `Access-Control-Allow-Origin: *`.

O GitHub Codespaces e o túnel da Cloudflare **não** foram testados daqui. Faça o
ensaio do `../tutorial/roteiro-backend-codespaces.pdf` na rede da sala antes da
aula.

**Aviso ao projetar a aula:** publique cada checkpoint só depois que a turma
tentar a etapa. O `ponto-de-partida` pode ser liberado logo no início.
