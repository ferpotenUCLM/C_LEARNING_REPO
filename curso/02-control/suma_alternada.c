// 1 - 2 + 3 - 4 + 5 - ...
// entrada: 7\n
#include <stdio.h>

int main(void) {
    int n, acumulado = 0;

    printf("Dame un número para llegar:\n");
    if (scanf("%d", &n) != 1) return 1;
    for (int i = 1; i <= n; i++) {
        if (i % 2 == 0)
            acumulado -= i;
        else
            acumulado += i;
    }
    printf("El resultado acumulado es %d\n", acumulado);
    return 0;
}
