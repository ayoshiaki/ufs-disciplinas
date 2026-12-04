# Código da aula --- Listas, navegação e dados da rede

Todos os arquivos são `App.js` de um projeto **Snack** (https://snack.expo.dev).
Abra o Snack, apague o `App.js` que vem pronto, cole o arquivo desejado e leia o
QR code com o **Expo Go**.

Alguns exemplos importam bibliotecas que não vêm no Snack vazio
(`react-native-safe-area-context`, `@react-navigation/native`,
`@react-navigation/native-stack` e `react-native-screens`). O Snack detecta o
`import` e mostra **Add dependency**: aceite.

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

**Aviso ao projetar a aula:** publique cada checkpoint só depois que a turma
tentar a etapa. O `ponto-de-partida` pode ser liberado logo no início, para quem
não fez o exercício de casa.
