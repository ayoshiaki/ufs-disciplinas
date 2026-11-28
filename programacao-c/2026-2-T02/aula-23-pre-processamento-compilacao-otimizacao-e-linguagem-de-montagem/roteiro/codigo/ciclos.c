/* ciclos.c: assembly dentro do C */
#include <stdio.h>
#include <stdint.h>

static inline uint64_t ciclos(void)
{
    uint32_t lo, hi;

    __asm__ volatile ("rdtsc" : "=a"(lo), "=d"(hi));
    return ((uint64_t) hi << 32) | lo;
}

static inline long soma_asm(long a, long b)
{
    __asm__ ("addq %1, %0" : "+r"(a) : "r"(b));
    return a;
}

long soma(long n);   /* definida em soma.c */

int main(void)
{
    printf("soma_asm(40, 2) = %ld\n", soma_asm(40, 2));

    uint64_t t0 = ciclos();
    long s = soma(100000000L);
    uint64_t t1 = ciclos();

    printf("soma(100000000) = %ld\n", s);
    printf("ciclos: %llu\n", (unsigned long long) (t1 - t0));
    return 0;
}
