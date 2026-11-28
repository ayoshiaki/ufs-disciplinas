/* transborda.c: x + 1 é sempre maior que x? */
#include <stdio.h>
#include <stdlib.h>
#include <limits.h>

int cabe_mais_um(int x)
{
    return x + 1 > x;
}

int main(int argc, char *argv[])
{
    int x = argc > 1 ? atoi(argv[1]) : INT_MAX;

    printf("x = %d, x + 1 > x? %d\n", x, cabe_mais_um(x));
    return 0;
}
