// strlen cuenta letras sin incluir el \0. sizeof da el tamaño del array entero.
// entrada: murcielago\n
#include <stdio.h>
#include <string.h>

int main(void) {
    char texto[200];

    printf("Escribe cualquier palabra\n");
    if (scanf("%199s", texto) != 1) return 1;
    printf("strlen: %zu, sizeof: %zu\n", strlen(texto), sizeof texto);
    return 0;
}
