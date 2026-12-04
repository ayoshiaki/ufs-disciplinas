# Listas, navegação e dados da rede — roteiro prático

**COMP0511 — Programação B · DCOMP/UFS**
Prof. Dr. André Yoshiaki Kashiwabara — andreyoshiaki@dcomp.ufs.br

Este roteiro acompanha os slides. Continuamos no **Snack** (<https://snack.expo.dev>)
e no **Expo Go**, a partir do exercício de casa da aula passada.

## Objetivos

Ao final desta aula você será capaz de:

- explicar por que uma `View` não rola e escolher entre `ScrollView` e `FlatList`;
- montar uma `FlatList` com `data`, `keyExtractor` e `renderItem`, com separador e mensagem de lista vazia;
- manter o conteúdo fora do entalhe e da barra de gestos com `react-native-safe-area-context`;
- criar uma pilha de navegação com duas telas e passar dados entre elas por `route.params`;
- buscar dados em uma API com `fetch`, `async`/`await` e `useEffect`, tratando carregamento e erro.

## Antes de começar

1. Abra o Snack do seu exercício de casa. Se não o tiver, use
   [`codigo/agenda/ponto-de-partida/App.js`](../codigo/agenda/ponto-de-partida/App.js).
2. Conecte o Expo Go (**My Device** → QR code). Se a rede bloquear, use o botão **Web**.
3. Hoje o Snack vai pedir para instalar bibliotecas novas. Quando aparecer o aviso
   **Add dependency**, aceite: ele acrescenta a biblioteca ao `package.json` do projeto.

---

## 1. A pergunta do exercício de casa

Onde mora o estado das curtidas? **Dentro do `Cartao`.** Cada `<Cartao>` na tela é
uma instância separada, com a sua própria memória. O React associa esse estado à
posição do componente na árvore, identificada pela `key` — por isso a `key` deve
ser o `id` do contato, nunca o índice do vetor.

```js
function Cartao({ nome, usuario, foto, habilidades }) {
  const [curtidas, setCurtidas] = useState(0);   // um por cartão
  // ...
}
```

O problema que ficou: com quatro cartões, o último some na borda de baixo e não há
como alcançá-lo. **Uma `View` não rola.**

---

## 2. Listas que rolam

### `ScrollView`

Rola, mas cria **todos** os filhos de uma vez, visíveis ou não.

```js
<ScrollView>
  {CONTATOS.map((c) => <Linha key={c.id} nome={c.nome} />)}
</ScrollView>
```

**Antes de rodar, escreva a sua resposta:** com 1000 contatos e uma tela que
mostra 14 linhas, quantas `Linha` existem na memória logo que a tela abre?

Depois confira: cole [`codigo/01-scrollview/App.js`](../codigo/01-scrollview/App.js)
no Snack e toque no painel azul. Em seguida, faça o mesmo com
[`codigo/02-flatlist/App.js`](../codigo/02-flatlist/App.js), antes e depois de rolar
até o fim.

| Linhas na memória | ao abrir | depois de rolar até o fim |
|---|---|---|
| `ScrollView` | 1000 | 1000 |
| `FlatList` | ~150 | ~300 |

(Medido em uma janela de 390×800; no seu celular os números mudam, mas a proporção não.)

### `FlatList`

Uma lista **virtualizada**: recebe o vetor inteiro, mas só mantém na memória os
itens dentro de uma janela ao redor da parte visível. O custo passa a depender do
tamanho da tela, não do tamanho da lista.

```js
<FlatList
  data={CONTATOS}                                  // o vetor inteiro
  keyExtractor={(c) => c.id}                       // a chave de cada item (texto)
  renderItem={({ item }) => <Linha nome={item.nome} />}   // como desenhar UM item
/>
```

> **Armadilha:** `renderItem` recebe um objeto `{ item, index, ... }`, não o
> contato. `(contato) => contato.nome` dá `undefined`. Desestruture: `({ item })`.

Propriedades que vamos usar na agenda:

| Propriedade | Para quê |
|---|---|
| `ItemSeparatorComponent` | desenhado **entre** os itens (não depois do último) |
| `ListEmptyComponent` | aparece quando `data` está vazio |
| `ListHeaderComponent` | conteúdo acima dos itens, rolando junto |
| `refreshing` + `onRefresh` | o gesto de puxar para atualizar |

**Quando usar cada um:** `View` + `map` para poucos itens fixos (etiquetas);
`ScrollView` para conteúdo curto e variado (formulário); `FlatList` para muitos
itens do mesmo tipo, ou quando você não sabe quantos serão. Nunca ponha uma
`FlatList` dentro de uma `ScrollView` na mesma direção: isso desliga a virtualização.

---

## 3. Áreas seguras

Entalhe da câmera, barra de status e barra de gestos cobrem partes da tela.
A biblioteca `react-native-safe-area-context` mede esses recortes e aplica o
espaçamento necessário:

```js
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  return (
    <SafeAreaProvider>                    {/* mede, uma vez, na raiz */}
      <SafeAreaView style={{ flex: 1 }}>  {/* aplica */}
        {/* ... */}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
```

Experimente com [`codigo/03-area-segura/App.js`](../codigo/03-area-segura/App.js):
troque `SafeAreaView` por `View` e veja o título ir para baixo do relógio.

> O `SafeAreaView` que vem dentro do próprio `react-native` está **obsoleto**
> (só funcionava no iOS). Importe sempre de `react-native-safe-area-context`.

`edges` escolhe as bordas protegidas: `<SafeAreaView edges={['bottom']}>` só cuida
da borda de baixo.

### Tarefa 1 — checkpoint 1: a lista rola (15 min)

A partir do seu exercício de casa:

1. troque o `map` dos cartões por uma `FlatList`;
2. envolva a tela em `SafeAreaProvider` + `SafeAreaView` e apague o `paddingTop: 48`;
3. ponha um separador de 12 pontos entre os cartões;
4. quando a busca não achar ninguém, mostre *Ninguém com "xyz" no nome*.

**Conferência:** os quatro cartões rolam; o campo de busca não some ao rolar;
buscar `xyz` mostra a mensagem.

---

## 4. Navegação entre telas

Um aplicativo organiza as telas em uma **pilha**: abrir uma tela empilha, voltar
desempilha. Usamos a biblioteca **React Navigation**.

```js
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Pilha = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Pilha.Navigator>
        <Pilha.Screen name="Lista" component={Lista} options={{ title: 'Contatos' }} />
        <Pilha.Screen name="Detalhe" component={Detalhe} />
      </Pilha.Navigator>
    </NavigationContainer>
  );
}
```

Toda tela registrada recebe `navigation` e `route` por props:

```js
// quem envia
navigation.navigate('Detalhe', { contato: item });

// quem recebe
function Detalhe({ route }) {
  const { contato } = route.params;
  // ...
}
```

Rode [`codigo/04-navegacao/App.js`](../codigo/04-navegacao/App.js) para ver o
mínimo funcionando.

**Antes de testar, escreva a sua resposta:** na Lista você digita `ma` na busca e
toca em um contato. No Detalhe, curte três vezes. Depois volta.

- (a) A busca ainda mostra `ma`?
- (b) Abrindo o mesmo contato de novo, as curtidas valem 3?

<details>
<summary>Resposta</summary>

(a) **Sim**: a Lista ficou embaixo na pilha, montada, com todo o seu estado.
(b) **Não**: voltar desempilha e *desmonta* o Detalhe; o estado morre com ele.
Se um dado precisa sobreviver, o estado tem de morar em quem vive mais.
</details>

O cabeçalho da pilha já respeita a borda de cima. Na Lista, proteja só o resto:
`<SafeAreaView edges={['bottom', 'left', 'right']}>`.

### Tarefa 2 — checkpoint 2: lista e detalhe (20 min)

1. crie as telas `Lista` e `Detalhe` e a pilha no `App` (mantenha o `SafeAreaProvider` por fora);
2. na Lista, troque o cartão por uma `LinhaContato`: foto pequena, nome, usuário e uma seta `›`;
3. o toque na linha abre o Detalhe levando o contato em `params`;
4. o Detalhe mostra foto grande, nome, cidade, e-mail e o botão de curtir;
5. o título do cabeçalho é o nome do contato:
   `options={({ route }) => ({ title: route.params.contato.nome })}`.

Os contatos agora precisam dos campos `cidade` e `email` — acrescente-os ao vetor.

---

## 5. Dados vindos da rede

Os contatos passam a vir de <https://randomuser.me>, uma API gratuita de pessoas
fictícias. Abra no navegador e veja o JSON:

<https://randomuser.me/api/?results=2&nat=br&seed=comp0511>

A `seed` faz o servidor devolver sempre as mesmas pessoas — a turma inteira vê a mesma lista.

### `fetch`, `async` e `await`

`fetch` devolve uma **promessa**. `await` pausa a função `async` até ela se
resolver, sem travar a tela.

```js
async function carregar() {
  const resposta = await fetch(ENDERECO);
  if (!resposta.ok) {                           // 404 e 500 NÃO viram exceção sozinhos
    throw new Error(`HTTP ${resposta.status}`);
  }
  const json = await resposta.json();
  return json.results;
}
```

**Antes de rodar, escreva a sua resposta:** quantas requisições esta tela faz?

```js
function Lista() {
  const [contatos, setContatos] = useState([]);
  fetch(ENDERECO).then((r) => r.json()).then((json) => setContatos(json.results));
  return <FlatList data={contatos} /* ... */ />;
}
```

<details>
<summary>Resposta</summary>

Infinitas. Renderizar dispara o `fetch`; o `fetch` chama `setContatos`; o estado
mudou, então a tela renderiza de novo — e dispara outro `fetch`. O corpo do
componente roda a cada renderização e deve apenas *descrever* a tela.
</details>

### `useEffect`

`useEffect(funcao, dependencias)` executa `funcao` **depois** que a tela é desenhada,
e de novo só quando algo em `dependencias` mudar.

| Dependências | Quando o efeito roda |
|---|---|
| `[]` | só depois da primeira renderização |
| `[pagina]` | na primeira, e sempre que `pagina` mudar |
| (omitido) | depois de **toda** renderização — quase nunca é o que se quer |

O efeito em si não pode ser `async`; declare uma função `async` dentro dele e chame-a.

### Os três estados

Toda tela que busca dados tem três situações: **carregando**, **erro** e **pronto**.

```js
const [contatos, setContatos] = useState([]);
const [carregando, setCarregando] = useState(true);
const [erro, setErro] = useState(null);

useEffect(() => {
  async function carregar() {
    try {
      const resposta = await fetch(ENDERECO);
      if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
      const json = await resposta.json();
      setContatos(json.results.map(paraContato));
    } catch (e) {
      setErro(e.message);          // sem rede também cai aqui
    } finally {
      setCarregando(false);        // roda com sucesso OU com erro
    }
  }
  carregar();
}, []);

if (carregando) return <ActivityIndicator size="large" />;
if (erro) return <Text>Não foi possível carregar: {erro}</Text>;
return <FlatList data={contatos} /* ... */ />;
```

O exemplo mínimo está em [`codigo/05-fetch/App.js`](../codigo/05-fetch/App.js).

### Converta na borda

A API tem o formato dela; as telas têm o nosso. Uma função só faz a tradução:

```js
function paraContato(u) {
  return {
    id: u.login.uuid,
    nome: `${u.name.first} ${u.name.last}`,
    usuario: '@' + u.login.username,
    foto: u.picture.large,
    cidade: `${u.location.city} (${u.location.state})`,
    email: u.email,
  };
}
```

Assim, Lista e Detalhe não mudam nada em relação ao checkpoint 2.

### Quando a rede não colabora

| Sintoma | Causa provável e o que fazer |
|---|---|
| Tela girando para sempre | faltou `setCarregando(false)` no caminho do erro: use `finally` |
| Erro 404 tratado como sucesso | `fetch` só rejeita sem rede; confira `resposta.ok` |
| `undefined is not an object` | o JSON tem outro formato; imprima `json` com `console.log` |
| Funciona no Snack Web, falha no Android | endereço `http://`: o Android bloqueia; use `https://` |
| Centenas de requisições | `fetch` no corpo do componente, ou `useEffect` sem `[]` |

### Tarefa 3 — checkpoints 3 e 4: a agenda de verdade (25 min)

**Checkpoint 3**

1. apague o vetor `CONTATOS`;
2. na Lista, busque 30 pessoas dentro de um `useEffect`:
   `https://randomuser.me/api/?results=30&nat=br&seed=comp0511&inc=login,name,picture,location,email`;
3. escreva `paraContato`;
4. trate carregando (`ActivityIndicator`) e erro (mensagem em vermelho).

Para testar o erro, troque `randomuser.me` por `randomuser.mx`. Depois desfaça.

**Checkpoint 4**

5. no erro, um botão **Tentar de novo** chama a busca outra vez;
6. puxar a lista para baixo traz a página seguinte (`&page=2`, `&page=3`, ...):
   `refreshing={atualizando}` e `onRefresh={aoPuxar}` na `FlatList`.

Para o checkpoint 4, a função `carregar` precisa sair de dentro do `useEffect`,
porque passa a ser chamada de três lugares: ao abrir a tela, no botão e no gesto.

---

## 6. Desafio para casa

A partir do checkpoint 4:

1. a busca passa a filtrar também pela **cidade**;
2. no Detalhe, tocar no e-mail abre o aplicativo de e-mail:
   `Linking.openURL('mailto:' + contato.email)` (importe `Linking` de `react-native`);
3. **rolagem infinita**: quando o usuário chegar perto do fim da lista
   (`onEndReached`), busque a página seguinte e **acrescente** os novos contatos
   ao vetor (`setContatos((atuais) => [...atuais, ...novos])`), em vez de substituir;
4. uma **estrela** na linha marca o contato como favorito, e os favoritos
   sobrevivem a abrir e fechar o Detalhe.

Pergunta que decide o item 4: em qual tela deve morar o estado dos favoritos?
Lembre da pergunta sobre a pilha. Dica: guarde os ids favoritos em um vetor ou
objeto, não um booleano dentro de cada linha — a `FlatList` descarta as linhas
que saem de vista, e o estado delas vai junto.

**Entrega:** a URL do Snack, pelo SIGAA.

### Critérios de avaliação

| Critério | Peso |
|---|---|
| Busca por nome **ou** cidade funciona enquanto se digita | 15% |
| O e-mail abre o aplicativo de e-mail | 15% |
| A rolagem infinita acrescenta sem repetir nem apagar os anteriores | 35% |
| Os favoritos sobrevivem à navegação e à rolagem | 35% |

---

## Referências

- React Native Docs — ScrollView, FlatList, Using List Views, Optimizing FlatList Configuration, Networking — <https://reactnative.dev/docs/getting-started>
- React Docs — Rendering Lists, Preserving and Resetting State, Synchronizing with Effects — <https://react.dev/learn>
- React Navigation Docs — Hello React Navigation, Moving between screens, Passing parameters to routes, Navigation lifecycle — <https://reactnavigation.org/docs/getting-started>
- `react-native-safe-area-context` — <https://github.com/AppAndFlow/react-native-safe-area-context>
- MDN — Using the Fetch API — <https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch>
- Flanagan, D. *JavaScript: The Definitive Guide*. 7. ed. O'Reilly, 2020 — §13.2–13.3 (promessas, `async`/`await`) e §15.11.1 (`fetch`).
- Banks, A.; Porcello, E. *Learning React*. 2. ed. O'Reilly, 2020 — cap. 8 (dados).
- Random User Generator — <https://randomuser.me/documentation>

A lista completa, com dados bibliográficos, está em [`../referencias.bib`](../referencias.bib).
