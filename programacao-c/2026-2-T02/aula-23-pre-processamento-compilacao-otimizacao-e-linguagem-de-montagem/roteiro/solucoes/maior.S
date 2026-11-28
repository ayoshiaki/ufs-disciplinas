/* maior.S (solução): long maior(const long *v, long n), n >= 1 */
#ifdef __APPLE__
#define NOME(f) _##f
#else
#define NOME(f) f
#endif

        .text
        .globl  NOME(maior)
NOME(maior):
        movq    (%rdi), %rax        /* rax = v[0]           */
        movq    $1, %rcx            /* i = 1                */
laco:
        cmpq    %rsi, %rcx          /* i < n ?              */
        jge     fim
        movq    (%rdi,%rcx,8), %rdx /* rdx = v[i]           */
        cmpq    %rax, %rdx
        jle     prox                /* v[i] <= maior: pula  */
        movq    %rdx, %rax          /* maior = v[i]         */
prox:
        incq    %rcx                /* i++                  */
        jmp     laco
fim:
        ret

#ifdef __linux__
        .section .note.GNU-stack,"",@progbits
#endif
