/* soma_vetor.S (solução): long soma_vetor(const long *v, long n) */
#ifdef __APPLE__
#define NOME(f) _##f
#else
#define NOME(f) f
#endif

        .text
        .globl  NOME(soma_vetor)
NOME(soma_vetor):
        xorl    %eax, %eax          /* s = 0       */
        xorl    %ecx, %ecx          /* i = 0       */
1:
        cmpq    %rsi, %rcx
        jge     2f
        addq    (%rdi,%rcx,8), %rax /* s += v[i]   */
        incq    %rcx
        jmp     1b
2:
        ret

#ifdef __linux__
        .section .note.GNU-stack,"",@progbits
#endif
