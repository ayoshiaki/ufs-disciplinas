/* tempo.c: o mesmo laço em vários níveis de otimização */
#include <stdio.h>
#include <time.h>

#define N 10000000

static double v[N];

int main(void)
{
    for (int i = 0; i < N; i++)
        v[i] = i % 10;

    clock_t t0 = clock();
    double s = 0.0;
    for (int r = 0; r < 20; r++)
        for (int i = 0; i < N; i++)
            s += v[i] * 0.5;
    clock_t t1 = clock();

    printf("soma = %.1f\n", s);
    printf("tempo = %.3f s\n", (double) (t1 - t0) / CLOCKS_PER_SEC);
    return 0;
}
