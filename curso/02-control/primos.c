// Primos hasta 50 con bucles anidados
// Basta probar divisores hasta la raíz: si n = a * b, uno de los dos no la supera.
#include <stdbool.h>
#include <stdio.h>

int main(void) {
    for (int n = 2; n <= 50; n++) {
        bool primo = true;
        for (int d = 2; d * d <= n; d++) {
            if (n % d == 0) {
                primo = false;
                break;
            }
        }
        if (primo) printf("%d ", n);
    }
    printf("\n");
    return 0;
}
