// Comparar textos: con strcmp, nunca con ==
// == compara direcciones de memoria: dos arrays distintos nunca son «iguales».
#include <stdio.h>
#include <string.h>

int main(void) {
    char cad1[] = "AAAAAAAAAAAAAAA BBBBBBBBBBB CCCCCCCCCCCCC";
    char cad2[] = "AAAAAAAAAAAAAAA BBBBBBBBBBB CCCCCCCCCCCCC";
    char *p1 = cad1, *p2 = cad2;

    printf("strcmp: %s\n", strcmp(cad1, cad2) == 0 ? "iguales" : "distintas");
    printf("==    : %s\n", p1 == p2 ? "la misma memoria" : "memorias distintas");
    printf("\"casa\" va %s de \"perro\"\n", strcmp("casa", "perro") < 0 ? "antes" : "después");
    return 0;
}
