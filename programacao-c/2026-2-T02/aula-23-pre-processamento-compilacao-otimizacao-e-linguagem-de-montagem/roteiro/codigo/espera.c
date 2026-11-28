/* espera.c: um laço que "só gasta tempo" */
#include <stdio.h>
#include <time.h>

int main(void)
{
    clock_t t0 = clock();
    for (long i = 0; i < 1000000000L; i++)
        ;  /* espera */
    clock_t t1 = clock();

    printf("tempo = %.3f s\n", (double) (t1 - t0) / CLOCKS_PER_SEC);
    return 0;
}
