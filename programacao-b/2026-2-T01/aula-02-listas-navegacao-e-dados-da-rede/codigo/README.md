# Código da aula --- Listas, navegação e dados da rede

Todos os arquivos são `App.js` de um projeto **Snack** (https://snack.expo.dev).
Abra o Snack, apague o `App.js` que vem pronto, cole o arquivo desejado e leia o
QR code com o **Expo Go**.

Alguns exemplos importam bibliotecas que não vêm no Snack vazio
(`react-native-safe-area-context`, `@react-navigation/native`,
`@react-navigation/native-stack` e `react-native-screens`). O Snack detecta o
`import` e mostra **Add dependency**: aceite.

**No Snack, use o SDK 54.** No SDK 58, o Snack não consegue montar o
`react-native-screens`, do qual o React Navigation depende: o `package.json`
mostra *Failed to resolve dependency* com vários `Unknown prop type ...
"undefined"` do `@react-native/codegen`, em qualquer versão do pacote (bug do
Snack: https://github.com/expo/snack/issues/734). No SDK 54 funciona. Atenção:
o Expo Go novo das lojas só abre projetos SDK 58; se o celular não abrir o QR
code, use o botão **Web** do Snack.

| Diretório | Quando usar na aula | O que introduz |
|---|---|---|
| `01-scrollview/` | Bloco de listas --- demonstração | `ScrollView` com 1000 itens: todos na memória |
| `02-flatlist/` | Bloco de listas --- demonstração | `FlatList` com os mesmos 1000: só a janela visível |
| `03-area-segura/` | Bloco de áreas seguras | `SafeAreaProvider` + `SafeAreaView` |
| `04-navegacao/` | Bloco de navegação | pilha com duas telas, `navigate` com params, `goBack` |
| `05-fetch/` | Bloco de dados da rede | `fetch` + `async`/`await` + `useEffect`, três estados |
| `agenda/ponto-de-partida/` | Início da aula | uma solução do exercício de casa (a tela não rola) |
| `agenda/checkpoint-1/` | Gabarito da Tarefa 1 | `FlatList`, área segura, separador, lista vazia |
| `agenda/checkpoint-2/` | Gabarito da Tarefa 2 | Lista + Detalhe em pilha, `route.params`, título dinâmico |
| `agenda/checkpoint-3/` | Gabarito da Tarefa 3 | contatos de `randomuser.me`, `paraContato`, carregando/erro |
| `agenda/checkpoint-4/` | Gabarito final | puxar para atualizar (página seguinte) e "tentar de novo" |

Os painéis de `01` e `02` contam as linhas **montadas** (um `useEffect` soma ao
montar e subtrai ao desmontar). Medido em 2026-09-27 com Expo SDK 57 / React
Native 0.86 no navegador (janela 390×800): `ScrollView` 1000 ao abrir e 1000 depois
de rolar; `FlatList` 153 ao abrir e 302 depois de rolar até o fim.

Todos os dez arquivos foram empacotados com `expo export --platform web` e
renderizados; a navegação Lista → Detalhe do checkpoint 4 foi testada com dados
reais da API.

**Expo SDK 58 fora do Snack.** O código não precisa de mudança: nenhuma API
removida no React Native 0.87/0.88 é usada, o React Navigation continua na 7 e
o `react-native-safe-area-context` foi para a 5.11 sem mudança de API. Em
2026-12-11, num projeto `blank@sdk-58` (expo 58.1.2, React 19.3, React Native
0.88.2), os dez `App.js` passaram em testes com Jest (`jest-expo` 58 e Testing
Library 14), com dados reais do `randomuser.me`:

- `01-scrollview`: as 1000 linhas montadas; `02-flatlist`: só uma janela delas
  (no Jest não há layout, então o número não é o mesmo do navegador);
- `03-area-segura` renderiza; `04-navegacao`: `navigate` com params e `goBack`;
- `05-fetch`: carrega e sorteia outra pessoa; sem rede, mostra o erro e
  "Tentar de novo" recupera;
- `ponto-de-partida`: quatro cartões e a curtida conta; `checkpoint-1`: busca e
  lista vazia; `checkpoint-2`: Lista → Detalhe com `route.params`;
- `checkpoint-3`: contatos do `randomuser.me` e Detalhe; `checkpoint-4`: puxar
  para atualizar busca a página 2, e "Tentar de novo" depois de um erro de rede.

Não foram testados no SDK 58: o Expo Go num celular de verdade, o título
dinâmico do cabeçalho (no Jest o cabeçalho nativo não vira texto) e as
contagens do painel no navegador.

**Aviso ao projetar a aula:** publique cada checkpoint só depois que a turma
tentar a etapa. O `ponto-de-partida` pode ser liberado logo no início, para quem
não fez o exercício de casa.
