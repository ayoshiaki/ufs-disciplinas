---
layout: default
title: "Aula 03 — Conectando o app ao backend"
disciplina: programacao-b
turma: 2026-2-T01
---

<nav class="breadcrumb">
  <a href="{{ '/' | relative_url }}">Disciplinas</a>
  <span class="breadcrumb-sep">›</span>
  <a href="{{ 'programacao-b' | relative_url }}">COMP0511 — Programação B</a>
  <span class="breadcrumb-sep">›</span>
  <a href="{{ 'programacao-b/2026-2-T01' | relative_url }}">Turma 1 · 2026/2</a>
  <span class="breadcrumb-sep">›</span>
  <span>Aula 03</span>
</nav>

<h1 class="page-title">Aula 03 — Conectando o app ao backend</h1>
<p class="page-subtitle">A agenda de contatos que cria, altera e remove no nosso servidor</p>

<div class="table-card">
  <div class="table-card-header">📄 Slides</div>
  <table>
    <tbody>
      <tr>
        <td><strong>Anatomia de requisição e resposta HTTP, métodos e códigos de status, um servidor REST com Express (validação, CORS), a camada <code>api.js</code>, formulários controlados com <code>POST</code>, alterar com <code>PATCH</code> e remover com <code>DELETE</code></strong></td>
        <td class="td-right"><a class="badge-pdf" href="slides.pdf">📄 PDF</a></td>
      </tr>
    </tbody>
  </table>
</div>

<div class="table-card">
  <div class="table-card-header">📓 Roteiro</div>
  <table>
    <tbody>
      <tr>
        <td><strong>Roteiro prático: a agenda em três checkpoints — a lista lê do nosso servidor, a tela Novo cria contatos com formulário validado, favoritar e remover</strong></td>
        <td class="td-right"><a class="badge-pdf" href="tutorial/roteiro.pdf">📄 PDF</a></td>
      </tr>
    </tbody>
  </table>
</div>

<div class="table-card">
  <div class="table-card-header">💻 Código da aula</div>
  <table>
    <tbody>
      <tr>
        <td><strong>Um <code>App.js</code> por exemplo para colar no Snack, o ponto de partida da agenda, o gabarito de cada checkpoint (<code>App.js</code> + <code>api.js</code>) e o servidor Express</strong></td>
        <td class="td-right"><a class="badge-pdf" href="https://github.com/ayoshiaki/ufs-disciplinas/tree/main/programacao-b/2026-2-T01/aula-03-conectando-o-app-ao-backend/codigo" target="_blank" rel="noopener">💻 Ver no GitHub</a></td>
      </tr>
    </tbody>
  </table>
</div>

<div class="table-card">
  <div class="table-card-header">🖥️ Servidor da agenda</div>
  <table>
    <tbody>
      <tr>
        <td><strong>Passo a passo para subir a API REST no seu GitHub Codespaces, tornar a porta pública e usar o endereço no app</strong></td>
        <td class="td-right"><a class="badge-pdf" href="tutorial/roteiro-backend-codespaces.pdf">📄 PDF</a></td>
      </tr>
      <tr>
        <td><strong>O seu codespace, já configurado: Node 22, dependências instaladas e porta 3000 encaminhada. Depois é só <code>npm start</code> e tornar a porta 3000 pública</strong></td>
        <td class="td-right"><a class="badge-pdf" href="https://github.com/codespaces/new?repo=ayoshiaki/ufs-disciplinas&ref=main&devcontainer_path=.devcontainer/comp0511-aula03/devcontainer.json" target="_blank" rel="noopener">🚀 Abrir no Codespaces</a></td>
      </tr>
    </tbody>
  </table>
</div>

<div class="table-card">
  <div class="table-card-header">🚀 Tutorial final: a agenda em produção</div>
  <table>
    <tbody>
      <tr>
        <td><strong>Servidor no Render com banco Postgres no Neon, endereço do servidor em variável de ambiente e o app como APK pelo EAS Build — tudo em planos gratuitos, a partir do codespace</strong></td>
        <td class="td-right"><a class="badge-pdf" href="tutorial/producao.pdf">📄 PDF</a></td>
      </tr>
    </tbody>
  </table>
</div>
