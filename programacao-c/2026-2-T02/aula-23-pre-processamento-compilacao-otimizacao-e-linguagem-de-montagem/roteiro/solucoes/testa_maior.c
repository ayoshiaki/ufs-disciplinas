/* testa_maior.c */
#include <stdio.h>

long maior(const long *v, long n);

int main(void)
{
    long a[] = {3, 9, -2, 7};
    long b[] = {-5, -1, -8};
    long c[] = {42};

    printf("maior(a) = %ld\n", maior(a, 4));
    printf("maior(b) = %ld\n", maior(b, 3));
    printf("maior(c) = %ld\n", maior(c, 1));
    return 0;
}
