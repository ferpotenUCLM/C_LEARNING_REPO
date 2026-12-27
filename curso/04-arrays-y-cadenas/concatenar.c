// strcat(destino, fuente): añade fuente al final de destino
// Corregido: el destino estaba sin inicializar y strcat busca su \0 para saber dónde seguir.
#include <stdio.h>
#include <string.h>

int main(void) {
    char cadena1[] = "Jorge", cadena2[] = "Ricardo";
    char final[50] = "";  // cadena vacía: empieza en \0

    strcat(final, cadena1);
    strcat(final, "-");
    strcat(final, cadena2);
    printf("%s\n", final);  // Jorge-Ricardo
    return 0;
}
