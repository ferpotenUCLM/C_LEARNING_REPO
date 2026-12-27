// Suma de 1 a n: con bucle y con la fórmula de Gauss
// entrada: 100\n
#include <stdio.h>

int main(void) {
    int n, suma = 0;

    printf("Dame un número para sumar:\n");
    if (scanf("%d", &n) != 1) return 1;
    for (int i = 1; i <= n; i++) suma += i;
    printf("Con bucle: %d. Con n(n+1)/2: %d\n", suma, n * (n + 1) / 2);
    return 0;
}
