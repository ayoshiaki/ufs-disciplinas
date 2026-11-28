#!/bin/bash
# gera_saidas.sh: roda os experimentos do roteiro e grava saidas/*.txt
set -u
cd "$(dirname "$0")"
R=$PWD
T=$(mktemp -d)
cp codigo/* solucoes/* "$T"/ 2>/dev/null
cp codigo/troca.c "$T"/troca_inicial.c
cd "$T"
make -s macros depura plataforma >/dev/null

roda() {  # mostra o comando e a saída (stdout+stderr), sem caminhos absolutos
    echo "\$ $*"
    bash -c "$*" 2>&1 | sed "s#$T/##g"
}

{
roda gcc -E media.c '|' wc -l
roda gcc -E media.c '|' tail -6
roda gcc -c media.c
roda nm media.o
roda gcc media.o -o media
roda ./media
roda ./macros
roda gcc -E macros.c '|' tail -7 '|' head -5
roda ./depura
roda gcc -DDEPURA depura.c -o depura
roda ./depura
roda gcc -DNDEBUG depura.c -o depura
roda ./depura
roda ./plataforma
roda gcc -std=c99 plataforma.c -o plataforma
roda ./plataforma '|' grep padrao
roda gcc -dM -E - '<' /dev/null '|' wc -l
} > "$R/saidas/preprocessador.txt"

{
roda gcc avisos.c -o avisos '2>&1' '|' grep warning:
roda gcc -Wall -Wextra avisos.c -o avisos '2>&1' '|' grep warning:
roda ./avisos
for o in O0 O1 O2 O3 "O2 -ffast-math"; do
    roda gcc -$o tempo.c -o tempo
    roda ./tempo
done
roda gcc -O0 espera.c -o espera
roda ./espera
roda gcc -O2 espera.c -o espera
roda ./espera
roda gcc -O0 -S -fno-asynchronous-unwind-tables soma.c -o soma_O0.s
roda gcc -O2 -S -fno-asynchronous-unwind-tables soma.c -o soma_O2.s
roda grep -c "'^[[:space:]]*[a-z]'" soma_O0.s soma_O2.s
roda gcc -O0 transborda.c -o transborda
roda ./transborda
roda ./transborda 41
roda gcc -O2 transborda.c -o transborda
roda ./transborda
roda gcc -O2 -fwrapv transborda.c -o transborda
roda ./transborda
roda gcc -fsanitize=undefined transborda.c -o transborda
roda ./transborda
} > "$R/saidas/compilacao.txt"

{
roda gcc -O1 -fomit-frame-pointer -S -fno-asynchronous-unwind-tables abi.c -o - '|' grep -E "'^[[:space:]]+[a-z]'"
roda gcc chama.c soma3.S -o chama
roda ./chama
roda gcc -c chama.c soma3.S
roda nm chama.o soma3.o
roda gcc -O2 ciclos.c soma.c -o ciclos
roda ./ciclos
roda gcc -O0 ciclos.c soma.c -o ciclos
roda ./ciclos
} > "$R/saidas/montagem.txt"

{
roda gcc troca_inicial.c -o troca
roda gcc troca.c -o troca
roda ./troca
for n in 0 1 3; do
    roda gcc -DNIVEL=$n niveis.c -o niveis
    roda ./niveis
done
roda gcc -DNIVEL=7 niveis.c -o niveis
roda gcc testa_maior.c maior.S -o testa_maior
roda ./testa_maior
roda gcc cores.c -o cores
roda ./cores
for o in O0 O2 O3; do
    roda gcc -$o compara.c soma_vetor.S -o compara
    roda ./compara
done
} > "$R/saidas/tarefas.txt"

# listagem limpa de abi.c para o corpo do roteiro
gcc -O1 -fomit-frame-pointer -S -fno-asynchronous-unwind-tables abi.c -o - \
    | grep -E '^_?[a-z0-9]+:|^[[:space:]]+[a-z]' | sed -E 's/^_//; s/[[:space:]]+##.*$//' \
    > "$R/saidas/abi_limpo.txt"

rm -rf "$T"
