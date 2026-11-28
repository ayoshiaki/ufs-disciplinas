/* media.c: média de quatro notas */
#include <stdio.h>

#define N 4
#define APROVADO(m) ((m) >= 5.0)

int main(void)
{
    double v[N] = {8.0, 6.5, 4.0, 7.5};
    double soma = 0.0;

    for (int i = 0; i < N; i++)
        soma += v[i];
    double m = soma / N;
    printf("media = %.2f (%s)\n", m, APROVADO(m) ? "aprovado" : "reprovado");
    return 0;
}
