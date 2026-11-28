/* compara.c (solução): assembly à mão contra o compilador */
#include <stdio.h>
#include <stdint.h>
#include <stdlib.h>

#define N 10000000L

static inline uint64_t ciclos(void)
{
    uint32_t lo, hi;

    __asm__ volatile ("rdtsc" : "=a"(lo), "=d"(hi));
    return ((uint64_t) hi << 32) | lo;
}

long soma_vetor(const long *v, long n);     /* soma_vetor.S */

long soma_vetor_c(const long *v, long n)
{
    long s = 0;

    for (long i = 0; i < n; i++)
        s += v[i];
    return s;
}

int main(void)
{
    long *v = malloc(N * sizeof *v);

    if (v == NULL)
        return 1;
    for (long i = 0; i < N; i++)
        v[i] = i % 100;

    uint64_t t0 = ciclos();
    long a = soma_vetor(v, N);
    uint64_t t1 = ciclos();
    long b = soma_vetor_c(v, N);
    uint64_t t2 = ciclos();

    printf("assembly: %ld em %llu ciclos\n", a, (unsigned long long) (t1 - t0));
    printf("C:        %ld em %llu ciclos\n", b, (unsigned long long) (t2 - t1));
    free(v);
    return 0;
}
