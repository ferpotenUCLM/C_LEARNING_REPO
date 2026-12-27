// Paso por valor
// La función recibe una copia. Cambiar la copia no toca la variable original.
// entrada: 5\n
#include <stdio.h>

void agregar(int a) {
    a += 10;
    printf("Dentro de la función: %d\n", a);
}

int main(void) {
    int numero;

    printf("Escribe el número\n");
    if (scanf("%d", &numero) != 1) return 1;
    printf("Valor antes de la función: %d\n", numero);
    agregar(numero);
    printf("Valor después de la función: %d\n", numero);
    return 0;
}
