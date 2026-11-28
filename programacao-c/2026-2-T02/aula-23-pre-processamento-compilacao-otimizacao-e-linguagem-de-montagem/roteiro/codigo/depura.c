/* depura.c: compilação condicional e assert */
#include <stdio.h>
#include <assert.h>

#ifdef DEPURA
#define LOG(...) (fprintf(stderr, "[%s:%d %s] ", __FILE__, __LINE__, __func__), \
                  fprintf(stderr, __VA_ARGS__))
#else
#define LOG(...) ((void) 0)
#endif

static int ler_notas(double *v, int max)
{
    const double dados[] = {8.0, 6.5, 4.0, 7.5};
    int n = 0;

    while (n < max && n < 4) {
        v[n] = dados[n];
        n++;
    }
    return n;
}

static double media(const double *v, int n)
{
    double s = 0.0;

    for (int i = 0; i < n; i++) {
        s += v[i];
        LOG("i=%d s=%.1f\n", i, s);
    }
    return s / n;
}

int main(void)
{
    double v[4];
    int n = 0;

    assert((n = ler_notas(v, 4)) == 4);
    if (n == 0) {
        printf("nenhuma nota lida\n");
        return 1;
    }
    printf("media = %.2f\n", media(v, n));
    return 0;
}
