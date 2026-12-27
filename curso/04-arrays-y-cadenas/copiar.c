// strcpy(destino, fuente) copia también el \0
// Corregido: "Programacion" tiene 12 letras, así que necesita 13 bytes y el array tenía 12.
#include <stdio.h>
#include <string.h>

int main(void) {
    char origen[] = "Programacion";
    char destino[13];  // 12 letras + \0

    strcpy(destino, origen);
    printf("%s: %zu letras, %zu bytes\n", destino, strlen(destino), sizeof origen);
    return 0;
}
