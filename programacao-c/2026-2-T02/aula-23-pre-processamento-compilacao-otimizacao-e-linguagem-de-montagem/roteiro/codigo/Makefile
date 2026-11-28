CC     = gcc
CFLAGS = -Wall -Wextra -pedantic
ASM    = -S -fno-asynchronous-unwind-tables

PROGS = media macros depura plataforma tempo espera transborda chama ciclos

todos: $(PROGS)

media macros depura plataforma tempo espera transborda: %: %.c
	$(CC) $(CFLAGS) $< -o $@

chama: chama.c soma3.S
	$(CC) $(CFLAGS) chama.c soma3.S -o $@

ciclos: ciclos.c soma.c
	$(CC) $(CFLAGS) -O2 ciclos.c soma.c -o $@

# assembly gerado pelo compilador, para leitura
asm: soma.c abi.c
	$(CC) -O0 $(ASM) soma.c -o soma_O0.s
	$(CC) -O2 $(ASM) soma.c -o soma_O2.s
	$(CC) -O1 $(ASM) abi.c  -o abi.s

limpa:
	rm -f $(PROGS) *.o *.i *.s

.PHONY: todos asm limpa
