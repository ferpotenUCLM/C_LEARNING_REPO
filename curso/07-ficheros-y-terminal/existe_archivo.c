// ¿Existe el archivo?
// Corregido: la ruta era fija de un ordenador (C:\Users\...). "r" basta para comprobar; "r+" exige poder escribir.
#include <stdio.h>

static int existe(const char *ruta) {
    FILE *fp = fopen(ruta, "r");
    if (fp == NULL) return 0;
    fclose(fp);
    return 1;
}

int main(void) {
    const char *ruta = "existe_demo.txt";
    printf("Antes: %s\n", existe(ruta) ? "existe" : "no existe");
    FILE *fp = fopen(ruta, "w");  // "w" lo crea, y si ya estaba lo vacía
    if (fp) fclose(fp);
    printf("Después: %s\n", existe(ruta) ? "existe" : "no existe");
    remove(ruta);
    return 0;
}
