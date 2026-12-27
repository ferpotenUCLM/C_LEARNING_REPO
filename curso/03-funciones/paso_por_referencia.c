// Paso por referencia con un puntero
// La función recibe la dirección, así que modifica la variable original.
// Corregido: el comentario final decía que el valor no cambiaba, y sí cambia.
// entrada: 5\n
#include <stdio.h>

void agregar(int *a) {
    *a += 10;  // *a es la variable a la que apunta a
}

int main(void) {
    int numero;

    printf("Escribe el número\n");
    if (scanf("%d", &numero) != 1) return 1;
    printf("Valor antes de la función: %d\n", numero);
    agregar(&numero);
    printf("Valor después de la función: %d\n", numero);
    return 0;
}
