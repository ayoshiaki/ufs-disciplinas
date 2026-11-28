/* troca.c (solução) */
#include <stdio.h>

#define TROCA(T, a, b) do { T tmp_ = (a); (a) = (b); (b) = tmp_; } while (0)

int main(void)
{
    int x = 9, y = 4;
    double p = 1.5, q = 0.5;
    int v[2] = {2, 1};

    if (x > y)
        TROCA(int, x, y);
    else
        printf("ja estavam em ordem\n");
    printf("x = %d, y = %d\n", x, y);

    if (p > q)
        TROCA(double, p, q);
    printf("p = %.1f, q = %.1f\n", p, q);

    TROCA(int, v[0], v[1]);
    printf("v = {%d, %d}\n", v[0], v[1]);
    return 0;
}
