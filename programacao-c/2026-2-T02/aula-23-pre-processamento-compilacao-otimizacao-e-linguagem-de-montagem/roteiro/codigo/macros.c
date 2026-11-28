/* macros.c: o pré-processador só troca texto */
#include <stdio.h>

#define QUADRADO(x) x * x
#define DOBRO(x)    (x) + (x)
#define MAX(a, b)   ((a) > (b) ? (a) : (b))
#define MOSTRA(e)   printf(#e " = %d\n", e)

int main(void)
{
    int i = 5, j = 3;

    MOSTRA(QUADRADO(4));
    MOSTRA(QUADRADO(2 + 3));
    MOSTRA(100 / DOBRO(5));
    MOSTRA(MAX(i++, j));
    MOSTRA(i);
    return 0;
}
