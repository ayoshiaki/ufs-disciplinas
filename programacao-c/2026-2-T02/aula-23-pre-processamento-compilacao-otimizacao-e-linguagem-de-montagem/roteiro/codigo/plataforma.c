/* plataforma.c: o que o compilador sabe sobre a máquina */
#include <stdio.h>

int main(void)
{
#if defined(__clang__)
    printf("compilador: clang %d.%d\n", __clang_major__, __clang_minor__);
#elif defined(__GNUC__)
    printf("compilador: gcc %d.%d\n", __GNUC__, __GNUC_MINOR__);
#else
    printf("compilador: outro\n");
#endif

#if defined(__x86_64__)
    printf("arquitetura: x86-64\n");
#elif defined(__aarch64__)
    printf("arquitetura: ARM 64 bits\n");
#else
    printf("arquitetura: outra\n");
#endif

#if defined(__linux__)
    printf("sistema: Linux\n");
#elif defined(__APPLE__)
    printf("sistema: macOS\n");
#elif defined(_WIN32)
    printf("sistema: Windows\n");
#endif

    printf("padrao C: %ld\n", __STDC_VERSION__);
    printf("compilado em %s, %s\n", __DATE__, __TIME__);
    return 0;
}
