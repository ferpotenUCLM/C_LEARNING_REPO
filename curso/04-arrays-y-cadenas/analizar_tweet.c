// Contar vocales en un tweet
// Corregido: recorría los 280 bytes, incluida la basura que hay detrás del \0. Se para en el \0.
// entrada: El murcielago volaba en la madrugada\n
#include <ctype.h>
#include <stdio.h>
#include <string.h>

int contar(const char *tweet, char letra) {
    int n = 0;
    for (int i = 0; tweet[i] != '\0'; i++) {
        if (tolower((unsigned char)tweet[i]) == letra) n++;
    }
    return n;
}

int main(void) {
    char tweet[281];

    printf("Introduce el tweet (máximo 280 caracteres)\n");
    if (fgets(tweet, sizeof tweet, stdin) == NULL) return 1;
    tweet[strcspn(tweet, "\n")] = '\0';

    for (const char *v = "aeiou"; *v; v++) printf("%c: %d\n", *v, contar(tweet, *v));
    return 0;
}
