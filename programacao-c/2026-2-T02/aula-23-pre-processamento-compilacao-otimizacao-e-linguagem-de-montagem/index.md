---
layout: default
title: "Aula 23 — Pré-processamento, compilação, otimização e linguagem de montagem"
disciplina: programacao-c
turma: 2026-2-T02
---

<nav class="breadcrumb">
  <a href="{{ '/' | relative_url }}">Disciplinas</a>
  <span class="breadcrumb-sep">›</span>
  <a href="{{ 'programacao-c' | relative_url }}">COMP0512 — Programação C</a>
  <span class="breadcrumb-sep">›</span>
  <a href="{{ 'programacao-c/2026-2-T02' | relative_url }}">Turma 2 · 2026/2</a>
  <span class="breadcrumb-sep">›</span>
  <span>Aula 23</span>
</nav>

<h1 class="page-title">Aula 23 — Pré-processamento, compilação, otimização e linguagem de montagem</h1>
<p class="page-subtitle">Do fonte ao executável: pré-processador, opções de compilação, otimização e integração com assembly x86-64</p>

<div class="table-card">
  <div class="table-card-header">🧪 Roteiro prático</div>
  <table>
    <tbody>
      <tr>
        <td><strong>Roteiro de laboratório: as quatro etapas do <code>gcc</code> (<code>-E</code>, <code>-S</code>, <code>-c</code> e ligação); macros, compilação condicional e <code>assert</code>; avisos, níveis de otimização (<code>-O0</code>–<code>-O3</code>), <code>volatile</code> e comportamento indefinido; ABI x86-64, funções em assembly (<code>.S</code>) e <code>__asm__</code> em linha — com tarefas, desafios e saídas esperadas</strong></td>
        <td class="td-right"><a class="badge-pdf" href="roteiro/roteiro.pdf">📄 PDF</a></td>
      </tr>
      <tr>
        <td><strong>Programas do roteiro: <code>media.c</code>, <code>macros.c</code>, <code>depura.c</code>, <code>plataforma.c</code>, <code>avisos.c</code>, <code>tempo.c</code>, <code>espera.c</code>, <code>soma.c</code>, <code>transborda.c</code>, <code>abi.c</code>, <code>soma3.S</code>, <code>chama.c</code>, <code>ciclos.c</code>, <code>troca.c</code> e <code>Makefile</code></strong></td>
        <td class="td-right"><a class="badge-pdf" href="https://github.com/ayoshiaki/ufs-disciplinas/tree/main/programacao-c/2026-2-T02/aula-23-pre-processamento-compilacao-otimizacao-e-linguagem-de-montagem/roteiro/codigo" target="_blank" rel="noopener">💻 Ver no GitHub</a></td>
      </tr>
      <tr>
        <td><strong>Soluções das tarefas e desafios: <code>troca.c</code>, <code>niveis.c</code>, <code>maior.S</code>, <code>testa_maior.c</code>, <code>cores.c</code>, <code>soma_vetor.S</code> e <code>compara.c</code></strong></td>
        <td class="td-right"><a class="badge-pdf" href="https://github.com/ayoshiaki/ufs-disciplinas/tree/main/programacao-c/2026-2-T02/aula-23-pre-processamento-compilacao-otimizacao-e-linguagem-de-montagem/roteiro/solucoes" target="_blank" rel="noopener">💻 Ver no GitHub</a></td>
      </tr>
      <tr>
        <td><strong>Ambiente Linux x86-64 no navegador (GitHub Codespaces):</strong> execute o roteiro sem instalar nada localmente (use sua conta gratuita do GitHub e lembre-se de excluir o Codespace após concluir)</td>
        <td class="td-right"><a class="badge-pdf" href="https://github.com/codespaces/new?repo=ayoshiaki/ufs-disciplinas&ref=main&devcontainer_path=.devcontainer/comp0512-aula23/devcontainer.json" target="_blank" rel="noopener">🚀 Abrir no Codespaces</a></td>
      </tr>
    </tbody>
  </table>
</div>
