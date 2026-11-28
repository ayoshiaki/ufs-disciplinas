/* troca.c: uma macro que "parece" uma função */
#include <stdio.h>

#define TROCA(T, a, b) { T t = a; a = b; b = t; }

int main(void)
{
    int x = 9, y = 4;

    if (x > y)
        TROCA(int, x, y);
    else
        printf("ja estavam em ordem\n");
    printf("x = %d, y = %d\n", x, y);
    return 0;
}
