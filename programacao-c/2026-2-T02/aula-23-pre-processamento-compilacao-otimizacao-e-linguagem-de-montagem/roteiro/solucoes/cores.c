/* cores.c (solução): X-macros, uma lista só para enum e nomes */
#include <stdio.h>

#define CORES  \
    X(VERMELHO) \
    X(VERDE)    \
    X(AZUL)     \
    X(AMARELO)

#define X(c) c,
enum cor { CORES NUM_CORES };
#undef X

#define X(c) #c,
static const char *nome_cor[] = { CORES };
#undef X

int main(void)
{
    for (enum cor c = 0; c < NUM_CORES; c++)
        printf("%d = %s\n", c, nome_cor[c]);
    return 0;
}
