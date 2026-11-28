/* soma3.S: long soma3(long a, long b, long c), x86-64 */
#ifdef __APPLE__
#define NOME(f) _##f
#else
#define NOME(f) f
#endif

        .text
        .globl  NOME(soma3)
NOME(soma3):
        movq    %rdi, %rax      /* rax = a         */
        addq    %rsi, %rax      /* rax = a + b     */
        addq    %rdx, %rax      /* rax = a + b + c */
        ret

#ifdef __linux__
        .section .note.GNU-stack,"",@progbits
#endif
