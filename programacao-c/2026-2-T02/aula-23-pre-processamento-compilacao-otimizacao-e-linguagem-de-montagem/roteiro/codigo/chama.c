/* chama.c: C chamando uma função escrita em assembly */
#include <stdio.h>

long soma3(long a, long b, long c);   /* definida em soma3.S */

int main(void)
{
    printf("soma3(1, 2, 3) = %ld\n", soma3(1, 2, 3));
    printf("soma3(10, -4, 100) = %ld\n", soma3(10, -4, 100));
    return 0;
}
