// Mayúsculas, minúsculas, buscar y dar la vuelta
// Corregido: strlwr, strupr y strrev solo existen en Windows. Aquí están hechas a mano.
#include <ctype.h>
#include <stdio.h>
#include <string.h>

static void a_mayusculas(char *s) {
    for (; *s; s++) *s = (char)toupper((unsigned char)*s);
}
static void a_minusculas(char *s) {
    for (; *s; s++) *s = (char)tolower((unsigned char)*s);
}
static void dar_la_vuelta(char *s) {
    for (size_t i = 0, j = strlen(s); i + 1 < j; i++) {
        char t = s[i];
        s[i] = s[--j];
        s[j] = t;
    }
}

int main(void) {
    char tweet[] = "La seleccion de Qatar no vale, le va a meter muchos goles Ecuador";
    char destino[280];

    strcpy(destino, tweet);
    a_minusculas(destino);
    printf("%s\n", destino);
    a_mayusculas(destino);
    printf("%s\n", destino);
    strcat(destino, " Gracias a Elon Musk");
    printf("%s\n", destino);
    printf("Desde la última G: %s\n", strrchr(destino, 'G'));
    dar_la_vuelta(destino);
    printf("%s\n", destino);
    return 0;
}
