/* niveis.c (solução): log com níveis escolhidos na compilação */
#include <stdio.h>

#ifndef NIVEL
#define NIVEL 1
#endif

#if NIVEL < 0 || NIVEL > 3
#error "NIVEL deve estar entre 0 e 3"
#endif

#define LOG(n, ...)                                                   \
    do {                                                              \
        if ((n) <= NIVEL) {                                           \
            fprintf(stderr, "[%d %s:%d] ", (n), __FILE__, __LINE__);  \
            fprintf(stderr, __VA_ARGS__);                             \
        }                                                             \
    } while (0)

int main(void)
{
    const double v[] = {8.0, 6.5, 4.0, 7.5};
    double s = 0.0;

    LOG(1, "inicio\n");
    for (int i = 0; i < 4; i++) {
        s += v[i];
        LOG(3, "i=%d s=%.1f\n", i, s);
    }
    LOG(2, "soma=%.1f\n", s);
    printf("media = %.2f\n", s / 4);
    return 0;
}
