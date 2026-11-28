---
layout: default
title: "COMP0512 — Programação C — Turma 2 · 2026/2"
---

<nav class="breadcrumb">
  <a href="{{ '/' | relative_url }}">Disciplinas</a>
  <span class="breadcrumb-sep">›</span>
  <a href="{{ 'programacao-c' | relative_url }}">COMP0512 — Programação C</a>
  <span class="breadcrumb-sep">›</span>
  <span>Turma 2 · 2026/2</span>
</nav>

<h1 class="page-title">COMP0512 — Programação C</h1>
<p class="page-subtitle">Turma 2 · 2026/2 · Material organizado por aula</p>

<div class="weeks-timeline">

  <a class="week-card" href="{{ 'programacao-c/2026-2-T02/aula-01-apresentacao-e-fundamentos-de-c' | relative_url }}">
    <div class="week-num">01</div>
    <div class="week-body">
      <div class="week-title">Apresentação da Disciplina e Fundamentos de C</div>
      <div class="week-desc">Conteúdo, metodologia e avaliação; revisão de fundamentos da linguagem C com PRIMM.</div>
      <div class="week-badges"><span class="week-badge pdf">1 PDF</span><span class="week-badge nb">1 notebook</span></div>
    </div>
  </a>

  <a class="week-card" href="{{ 'programacao-c/2026-2-T02/aula-02-tipos-de-dados-estruturas-e-tads' | relative_url }}">
    <div class="week-num">02</div>
    <div class="week-body">
      <div class="week-title">Tipos de Dados, Estruturas de Dados e TADs</div>
      <div class="week-desc">Os três conceitos a partir de um mesmo programa: representação, organização na memória e abstração.</div>
      <div class="week-badges"><span class="week-badge pdf">1 PDF</span><span class="week-badge nb">1 notebook</span></div>
    </div>
  </a>

  <a class="week-card" href="{{ 'programacao-c/2026-2-T02/aula-03-registros-struct-e-alinhamento-de-memoria' | relative_url }}">
    <div class="week-num">03</div>
    <div class="week-body">
      <div class="week-title">Registros (struct) e alinhamento de memória</div>
      <div class="week-desc">Declaração e acesso, registros aninhados e por que o sizeof de um registro costuma ser maior que a soma dos campos.</div>
      <div class="week-badges"><span class="week-badge pdf">1 PDF</span><span class="week-badge nb">1 notebook</span></div>
    </div>
  </a>

  <a class="week-card" href="{{ 'programacao-c/2026-2-T02/aula-04-enumeracoes-e-typedef' | relative_url }}">
    <div class="week-num">04</div>
    <div class="week-body">
      <div class="week-title">Enumerações (enum) e typedef</div>
      <div class="week-desc">Dar nome aos valores e aos tipos: constantes de enumeração em switch e como índice, apelidos de tipo e o que cada um não garante.</div>
      <div class="week-badges"><span class="week-badge pdf">1 PDF</span><span class="week-badge nb">1 notebook</span></div>
    </div>
  </a>

  <a class="week-card" href="{{ 'programacao-c/2026-2-T02/aula-05-ponteiros-conceitos-operadores-e-aritmetica' | relative_url }}">
    <div class="week-num">05</div>
    <div class="week-body">
      <div class="week-title">Ponteiros em C: conceitos, operadores e aritmética</div>
      <div class="week-desc">O que um ponteiro guarda, os operadores <code>&amp;</code> e <code>*</code>, funções que alteram variáveis do chamador e o caminhar sobre vetores.</div>
      <div class="week-badges"><span class="week-badge pdf">1 PDF</span><span class="week-badge nb">1 notebook</span></div>
    </div>
  </a>

  <a class="week-card" href="{{ 'programacao-c/2026-2-T02/aula-06-vetores-strings-e-passagem-por-referencia' | relative_url }}">
    <div class="week-num">06</div>
    <div class="week-body">
      <div class="week-title">Vetores, strings e passagem por referência</div>
      <div class="week-desc">O que uma função recebe quando você entrega um vetor: o tamanho que se perde, o terminador <code>'\0'</code> e quando o <code>&amp;</code> é necessário.</div>
      <div class="week-badges"><span class="week-badge pdf">1 PDF</span><span class="week-badge nb">1 notebook</span></div>
    </div>
  </a>

  <a class="week-card" href="{{ 'programacao-c/2026-2-T02/aula-07-alocacao-dinamica-de-memoria' | relative_url }}">
    <div class="week-num">07</div>
    <div class="week-body">
      <div class="week-title">Alocação dinâmica de memória</div>
      <div class="week-desc">Quando o tamanho só se sabe rodando: <code>malloc</code>, <code>calloc</code>, <code>realloc</code>, <code>free</code> e as quatro falhas clássicas.</div>
      <div class="week-badges"><span class="week-badge pdf">1 PDF</span><span class="week-badge nb">1 notebook</span></div>
    </div>
  </a>

  <a class="week-card" href="{{ 'programacao-c/2026-2-T02/aula-08-alocacao-dinamica-de-vetores-e-matrizes' | relative_url }}">
    <div class="week-num">08</div>
    <div class="week-body">
      <div class="week-title">Alocação dinâmica de vetores e matrizes</div>
      <div class="week-desc">Duas formas de alocar uma matriz: vetor de ponteiros (<code>double **</code>) e bloco único com índice <code>i*nc+j</code> — contiguidade, custo e os erros silenciosos.</div>
      <div class="week-badges"><span class="week-badge pdf">1 PDF</span><span class="week-badge nb">1 notebook</span></div>
    </div>
  </a>

  <a class="week-card" href="{{ 'programacao-c/2026-2-T02/aula-09-modularizacao-headers-multiplos-arquivos-e-bibliotecas' | relative_url }}">
    <div class="week-num">09</div>
    <div class="week-body">
      <div class="week-title">Modularização de programas</div>
      <div class="week-desc">Headers, múltiplos arquivos e bibliotecas: interface e implementação, o caminho de <code>.c</code> a executável, <code>make</code> e os erros que o compilador não pega.</div>
      <div class="week-badges"><span class="week-badge pdf">1 PDF</span><span class="week-badge nb">1 notebook</span></div>
    </div>
  </a>

  <a class="week-card" href="{{ 'programacao-c/2026-2-T02/aula-10-padroes-de-codificacao-e-pratica-de-modularizacao' | relative_url }}">
    <div class="week-num">10</div>
    <div class="week-body">
      <div class="week-title">Padrões de codificação</div>
      <div class="week-desc">E a prática de modularizar seguindo um padrão: nomes, estado global, <code>static</code>, <code>const</code>, o <code>.h</code> como contrato e as ferramentas que cobram o padrão.</div>
      <div class="week-badges"><span class="week-badge pdf">1 PDF</span><span class="week-badge nb">1 notebook</span></div>
    </div>
  </a>

  <a class="week-card" href="{{ 'programacao-c/2026-2-T02/aula-11-revisao-de-programacao-c' | relative_url }}">
    <div class="week-num">11</div>
    <div class="week-body">
      <div class="week-title">Revisão de Programação C</div>
      <div class="week-desc">Oito rodadas de resumo e exercício no papel, de registros a padrões de codificação, com gabarito e placar para saber o que revisar.</div>
      <div class="week-badges"><span class="week-badge pdf">1 PDF</span><span class="week-badge nb">1 notebook</span></div>
    </div>
  </a>

  <a class="week-card" href="{{ 'programacao-c/2026-2-T02/aula-12-recursividade-conceitos-e-pilha-de-execucao' | relative_url }}">
    <div class="week-num">12</div>
    <div class="week-body">
      <div class="week-title">Recursividade</div>
      <div class="week-desc">Funções que chamam a si mesmas: caso base, passo recursivo e o que a pilha de execução guarda a cada chamada — e quando um laço é melhor.</div>
      <div class="week-badges"><span class="week-badge pdf">1 PDF</span><span class="week-badge nb">1 notebook</span></div>
    </div>
  </a>

  <a class="week-card" href="{{ 'programacao-c/2026-2-T02/aula-13-recursividade-e-efeitos-na-alocacao-de-memoria' | relative_url }}">
    <div class="week-num">13</div>
    <div class="week-body">
      <div class="week-title">Recursividade e memória</div>
      <div class="week-desc">O que a recursão gasta e onde: o limite da pilha, recursão de cauda, uma tabela no heap para todas as chamadas e quem libera o <code>malloc</code> de cada chamada.</div>
      <div class="week-badges"><span class="week-badge pdf">1 PDF</span><span class="week-badge nb">1 notebook</span></div>
    </div>
  </a>

  <a class="week-card" href="{{ 'programacao-c/2026-2-T02/aula-14-introducao-a-listas-encadeadas' | relative_url }}">
    <div class="week-num">14</div>
    <div class="week-body">
      <div class="week-title">Listas encadeadas</div>
      <div class="week-desc">Quando o vetor não basta: o nó que aponta para o próximo, percorrer até o <code>NULL</code>, inserir no início e liberar a lista sem perder o caminho.</div>
      <div class="week-badges"><span class="week-badge pdf">1 PDF</span></div>
    </div>
  </a>

  <a class="week-card" href="{{ 'programacao-c/2026-2-T02/aula-15-lista-encadeada-insercao-remocao-e-busca' | relative_url }}">
    <div class="week-num">15</div>
    <div class="week-body">
      <div class="week-title">Lista encadeada: busca, inserção e remoção</div>
      <div class="week-desc">Achar, pôr e tirar um nó em qualquer ponto da lista: o anterior que guia a inserção, o primeiro nó que pega a remoção desprevenida e o ponteiro para ponteiro que acaba com o caso especial.</div>
      <div class="week-badges"><span class="week-badge pdf">1 PDF</span><span class="week-badge nb">1 notebook</span></div>
    </div>
  </a>

  <a class="week-card" href="{{ 'programacao-c/2026-2-T02/aula-16-lista-duplamente-encadeada' | relative_url }}">
    <div class="week-num">16</div>
    <div class="week-body">
      <div class="week-title">Lista duplamente encadeada</div>
      <div class="week-desc">Um nó que sabe quem vem antes: quatro ponteiros para inserir, remover dado o nó sem perder <code>ini</code> e <code>fim</code>, o nó sentinela que dispensa os casos especiais — e exercícios.</div>
      <div class="week-badges"><span class="week-badge pdf">1 PDF</span><span class="week-badge nb">1 notebook</span></div>
    </div>
  </a>

  <a class="week-card" href="{{ 'programacao-c/2026-2-T02/aula-17-pilhas-conceito-e-implementacao' | relative_url }}">
    <div class="week-num">17</div>
    <div class="week-body">
      <div class="week-title">Pilhas: conceito e implementação</div>
      <div class="week-desc">Só se põe e se tira por uma ponta: a pilha num vetor e numa lista, os erros de pilha vazia e cheia, dobrar o vetor quando enche e quanto custa cada versão — e exercícios.</div>
      <div class="week-badges"><span class="week-badge pdf">1 PDF</span><span class="week-badge nb">1 notebook</span></div>
    </div>
  </a>

  <a class="week-card" href="{{ 'programacao-c/2026-2-T02/aula-18-filas-conceito-e-implementacao' | relative_url }}">
    <div class="week-num">18</div>
    <div class="week-body">
      <div class="week-title">Filas: conceito e implementação</div>
      <div class="week-desc">Entra por uma ponta e sai pela outra: a fila num vetor, a fila circular que dá a volta, dobrar sem embaralhar, a fila numa lista e quanto custa cada versão — e exercícios.</div>
      <div class="week-badges"><span class="week-badge pdf">1 PDF</span><span class="week-badge nb">1 notebook</span></div>
    </div>
  </a>

  <a class="week-card" href="{{ 'programacao-c/2026-2-T02/aula-19-exercicios-de-revisao-da-segunda-unidade' | relative_url }}">
    <div class="week-num">19</div>
    <div class="week-body">
      <div class="week-title">Exercícios de revisão da segunda unidade</div>
      <div class="week-desc">Oito rodadas de resumo e exercício no papel, de recursividade a filas, com gabarito e placar para saber o que revisar.</div>
      <div class="week-badges"><span class="week-badge pdf">1 PDF</span><span class="week-badge nb">1 notebook</span></div>
    </div>
  </a>

  <a class="week-card" href="{{ 'programacao-c/2026-2-T02/aula-20-operadores-bit-a-bit-e-de-deslocamento' | relative_url }}">
    <div class="week-num">20</div>
    <div class="week-body">
      <div class="week-title">Operadores bit-a-bit e de deslocamento</div>
      <div class="week-desc">Nove permissões num único número: binário, octal e hexadecimal, os operadores <code>&amp;</code>, <code>|</code>, <code>^</code> e <code>~</code>, máscaras, deslocamentos e um conjunto dentro de um <code>unsigned</code> — e exercícios.</div>
      <div class="week-badges"><span class="week-badge pdf">1 PDF</span><span class="week-badge nb">1 notebook</span></div>
    </div>
  </a>

  <a class="week-card" href="{{ 'programacao-c/2026-2-T02/aula-21-arquivos-texto-fopen-fprintf-fscanf-e-fgets' | relative_url }}">
    <div class="week-num">21</div>
    <div class="week-body">
      <div class="week-title">Arquivos texto: <code>fopen</code>, <code>fprintf</code>, <code>fscanf</code> e <code>fgets</code></div>
      <div class="week-desc">O programa lê <code>turma.txt</code> e grava <code>boletim.txt</code> sozinho: modos de abertura, <code>perror</code>, o <em>buffer</em> e o <code>fclose</code>, por que não testar <code>feof</code>, linhas com <code>fgets</code> + <code>sscanf</code> e caracteres com <code>fgetc</code> — e exercícios.</div>
      <div class="week-badges"><span class="week-badge pdf">1 PDF</span><span class="week-badge nb">1 notebook</span></div>
    </div>
  </a>

  <a class="week-card" href="{{ 'programacao-c/2026-2-T02/aula-22-arquivos-binarios-fread-fwrite-e-fseek' | relative_url }}">
    <div class="week-num">22</div>
    <div class="week-body">
      <div class="week-title">Arquivos binários: <code>fread</code>, <code>fwrite</code> e <code>fseek</code></div>
      <div class="week-desc">Achar e alterar um aluno no meio do arquivo: texto ou bytes, o que há dentro de um registro gravado, <code>fread</code> e o que ele devolve, direto ao registro <i>k</i> com <code>fseek</code> e alterar sem reescrever com <code>"r+b"</code> — e exercícios.</div>
      <div class="week-badges"><span class="week-badge pdf">2 PDFs</span><span class="week-badge nb">1 notebook</span></div>
    </div>
  </a>

  <a class="week-card" href="{{ 'programacao-c/2026-2-T02/aula-23-pre-processamento-compilacao-otimizacao-e-linguagem-de-montagem' | relative_url }}">
    <div class="week-num">23</div>
    <div class="week-body">
      <div class="week-title">Pré-processamento, compilação, otimização e linguagem de montagem</div>
      <div class="week-desc">Abrir a caixa preta do <code>gcc</code>: diretivas e macros do pré-processador, avisos, níveis de otimização (<code>-O0</code>–<code>-O3</code>), comportamento indefinido, ABI x86-64 e funções em assembly — com tarefas e desafios.</div>
      <div class="week-badges"><span class="week-badge pdf">1 PDF</span></div>
    </div>
  </a>

  <a class="week-card" href="{{ 'programacao-c/2026-2-T02/lista-de-exercicios' | relative_url }}" style="background: #eef7f1; border-color: #1f6f43;">
    <div class="week-num" style="color: #1f6f43;">📝</div>
    <div class="week-body">
      <div class="week-title" style="color: #14532d;">LISTA DE EXERCÍCIOS — Fundamentos, Ponteiros e Memória Dinâmica</div>
      <div class="week-desc">20 exercícios em seis partes sobre todo o conteúdo trabalhado até aqui: rastreios, depuração de código e implementação.</div>
      <div class="week-badges"><span class="week-badge pdf">1 PDF</span></div>
    </div>
  </a>

  <a class="week-card" href="{{ 'programacao-c/2026-2-T02/lista-de-exercicios-2' | relative_url }}" style="background: #eef7f1; border-color: #1f6f43;">
    <div class="week-num" style="color: #1f6f43;">📝</div>
    <div class="week-body">
      <div class="week-title" style="color: #14532d;">LISTA DE EXERCÍCIOS 2 — Recursividade, Listas, Pilhas e Filas</div>
      <div class="week-desc">20 exercícios em seis partes sobre a segunda unidade, com entrega manuscrita: rastreios, desenhos de memória, depuração de código e implementação.</div>
      <div class="week-badges"><span class="week-badge pdf">1 PDF</span></div>
    </div>
  </a>

  <a class="week-card" href="{{ 'programacao-c/2026-2-T02/projeto' | relative_url }}" style="background: #eef7f1; border-color: #1f6f43;">
    <div class="week-num" style="color: #1f6f43;">📒</div>
    <div class="week-body">
      <div class="week-title" style="color: #14532d;">PROJETO — Contabilidade Pessoal por Partidas Dobradas</div>
      <div class="week-desc">Sistema de terminal em C em quatro fases: contas e lançamentos, histórico navegável, persistência e relatórios.</div>
      <div class="week-badges"><span class="week-badge pdf">1 PDF</span></div>
    </div>
  </a>

</div>
