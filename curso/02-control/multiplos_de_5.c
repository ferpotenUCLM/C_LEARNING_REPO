// Múltiplos de 5 hasta n
// entrada: 23\n
#include <stdio.h>

int main(void) {
    int n;

    printf("Dame un número para llegar:\n");
    if (scanf("%d", &n) != 1) return 1;
    for (int i = 5; i <= n; i += 5) {
        printf("El número %d es múltiplo de 5\n", i);
    }
    return 0;
}
