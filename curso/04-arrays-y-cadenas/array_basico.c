// Un array de 10 enteros
// Los índices van de 0 a 9. n[10] ya no es tuyo.
#include <stdio.h>

int main(void) {
    int n[10];

    for (int i = 0; i < 10; i++) n[i] = i + 100;
    for (int j = 0; j < 10; j++) printf("Elemento[%d] = %d\n", j, n[j]);
    printf("Ocupa %zu bytes y tiene %zu elementos\n", sizeof n, sizeof n / sizeof n[0]);
    return 0;
}
