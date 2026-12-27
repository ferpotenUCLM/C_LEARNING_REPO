// Copiar sin desbordar: destino a medida, o snprintf si el tamaño es fijo
#include <stdio.h>
#include <string.h>

int main(void) {
    char origen[] = "Hola mi viejo, hoy toca arreglar el auto";
    char destino[sizeof(origen)];
    strcpy(destino, origen);
    printf("%s\n", destino);

    char corto[10];
    int pedidos = snprintf(corto, sizeof corto, "%s", origen);  // recorta y siempre pone \0
    printf("«%s» (hacían falta %d y cabían %zu)\n", corto, pedidos, sizeof corto - 1);
    return 0;
}
