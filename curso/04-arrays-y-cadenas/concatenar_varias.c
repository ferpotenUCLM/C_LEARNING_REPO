// Concatenar varias veces calculando antes el espacio
// sizeof de cada texto incluye su \0, así que el destino sobra.
#include <stdio.h>
#include <string.h>

int main(void) {
    char origen[] = "Hola mi viejo, hoy toca arreglar el auto. ";
    char origen1[] = "AAAAAAAAAAAAAAA BBBBBBBBBBB CCCCCCCCCCCCC";
    char destino[3 * sizeof(origen) + sizeof(origen1)];

    strcpy(destino, origen);
    strcat(destino, origen);
    strcat(destino, origen);
    strcat(destino, origen1);
    printf("%s\n", destino);
    printf("Usa %zu de %zu bytes\n", strlen(destino) + 1, sizeof destino);
    return 0;
}
