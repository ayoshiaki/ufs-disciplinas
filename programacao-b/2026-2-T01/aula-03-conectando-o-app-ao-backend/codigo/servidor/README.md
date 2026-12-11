# Servidor da agenda

API REST em Node.js + Express. Uma lista de contatos por dupla, gravada em
`dados.json`. É o servidor que a turma usa na aula: **cada aluno o roda** no seu próprio
codespace, e escreve só o app.

## Rodar

Precisa de Node.js 20 ou mais novo.

```sh
npm install
npm start              # http://localhost:3000
npm run lento          # igual, mas cada resposta demora 1,5 s
```

Variáveis de ambiente opcionais: `PORT` (padrão 3000), `ATRASO_MS` (padrão 0) e
`ARQUIVO` (padrão `dados.json`). Para recomeçar do zero, pare o servidor e apague
`dados.json`: cada dupla volta a ganhar os quatro contatos iniciais no primeiro
acesso.

## Rotas

| Método | Caminho | Corpo | Resposta |
|---|---|---|---|
| `GET` | `/duplas/:dupla/contatos` | --- | `200` + vetor ordenado por nome |
| `GET` | `/duplas/:dupla/contatos/:id` | --- | `200` + contato, ou `404` |
| `POST` | `/duplas/:dupla/contatos` | `{ nome, email, cidade? }` | `201` + contato criado; `400` inválido; `409` e-mail repetido |
| `PUT` | `/duplas/:dupla/contatos/:id` | contato inteiro | `200`; `400`; `404`; `409` |
| `PATCH` | `/duplas/:dupla/contatos/:id` | só o que muda, ex. `{ favorito: true }` | `200`; `400`; `404`; `409` |
| `DELETE` | `/duplas/:dupla/contatos/:id` | --- | `204` sem corpo, ou `404` |

`:dupla` aceita letras minúsculas, dígitos e hífen (`dupla-07`). Erros sempre
voltam como `{ "erro": "mensagem", "campos": { "email": "..." } }`, com `campos`
só quando o problema é de um campo específico.

Teste rápido:

```sh
curl http://localhost:3000/duplas/dupla-07/contatos
curl -X POST -H 'Content-Type: application/json' \
     -d '{"nome":"Ada Lovelace","email":"ada@exemplo.com"}' \
     http://localhost:3000/duplas/dupla-07/contatos
```

## Deixar o servidor acessível para os celulares da turma

O Expo Go no celular precisa de um endereço **https** público; o `localhost` do
notebook não serve. Opções, da mais simples para a mais robusta:

1. **Túnel rápido da Cloudflare (recomendado para a aula).** Sem cadastro:

   ```sh
   brew install cloudflared        # uma vez
   npm start                       # em um terminal
   cloudflared tunnel --url http://localhost:3000   # em outro
   ```

   O `cloudflared` imprime um endereço como
   `https://palavras-aleatorias.trycloudflare.com`. É esse endereço que vai no
   `SERVIDOR` do `api.js`. Ele muda a cada vez que o túnel é aberto, então
   **abra o túnel antes da aula e não o feche** até o fim.

2. **ngrok.** Exige conta gratuita e o token configurado uma vez:

   ```sh
   brew install ngrok                          # uma vez
   ngrok config add-authtoken SEU-TOKEN        # uma vez
   npm start                                   # em um terminal
   ngrok http 3000                             # em outro
   ```

   O endereço vai no `SERVIDOR` do mesmo jeito, algo como
   `https://96fd-....ngrok-free.app`, e também muda a cada vez que o túnel é
   aberto (no plano gratuito). O painel em `http://localhost:4040` mostra cada
   requisição que passou pelo túnel, com cabeçalhos e respostas.

   **Página de aviso do plano gratuito.** Quando a requisição parece vir de um
   navegador, o ngrok responde com uma página HTML de aviso em vez de repassá-la
   ao Express. Essa página não traz `Access-Control-Allow-Origin`, então no
   Snack **Web** o `fetch` falha com `Failed to fetch` ou *blocked by CORS
   policy* (e a requisição nem aparece no terminal do servidor). O Expo Go não
   é afetado. Por isso todo `api.js` e o `01-painel-http` mandam o cabeçalho
   `ngrok-skip-browser-warning: 1`, que pula o aviso; com o Cloudflare ele é
   simplesmente ignorado.

3. **GitHub Codespaces.** O servidor roda numa máquina do GitHub, aberta pelo
   link [Abrir no Codespaces](https://github.com/codespaces/new?repo=ayoshiaki/ufs-disciplinas&ref=main&devcontainer_path=.devcontainer/comp0511-aula03/devcontainer.json),
   que já instala as dependências e encaminha a porta 3000. Depois de
   `npm start`, torne a porta **pública** na aba Ports. O endereço fica no
   formato `https://<nome>-3000.app.github.dev` e não muda enquanto o mesmo
   codespace existir. Passo a passo em `../../tutorial/roteiro-backend-codespaces.pdf`.

4. **Hospedagem gratuita** (Render, Railway, Fly.io etc.). Suba esta pasta como
   um serviço Node com comando `npm start`. O endereço fica fixo, mas nos planos
   gratuitos o disco costuma ser apagado quando o serviço reinicia (`dados.json`
   some) e o primeiro acesso depois de um tempo parado pode levar dezenas de
   segundos.

## O que projetar durante a aula

Deixe o terminal do `npm start` visível. Cada requisição aparece em uma linha:

```
15:21:06  PATCH  /duplas/dupla-teste/contatos/8e2d...  {"favorito":true}  -> 200 (4 ms)
15:21:16  DELETE /duplas/dupla-teste/contatos/8e2d...  -> 204 (3 ms)
```

Linhas `OPTIONS` antes de cada requisição só aparecem para quem usa o Snack
**Web**: é a consulta prévia do CORS que o navegador faz. Como o app manda o
cabeçalho `ngrok-skip-browser-warning`, até o `GET` passa por ela. O Expo Go não
faz essa consulta.
