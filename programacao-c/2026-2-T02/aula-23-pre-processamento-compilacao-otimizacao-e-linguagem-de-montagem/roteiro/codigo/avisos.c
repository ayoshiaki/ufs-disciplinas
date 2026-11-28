/* avisos.c: compila, mas está errado */
#include <stdio.h>
#include <string.h>

int main(void)
{
    char nome[] = "Ana";
    int nota = 7;
    double media = 7.5;
    int faltas;

    if (nota = 10)
        printf("nota maxima\n");
    printf("media = %d\n", media);
    printf("faltas = %d\n", faltas);
    for (int i = 0; i < strlen(nome); i++)
        printf("%c", nome[i]);
    printf("\n");
    return 0;
}
