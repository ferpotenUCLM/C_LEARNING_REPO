// Letras y bytes no son lo mismo: UTF-8
// La ñ ocupa 2 bytes. Los bytes de continuación empiezan por los bits 10.
#include <stdio.h>
#include <string.h>

static int letras(const char *s) {
    int n = 0;
    for (; *s; s++)
        if ((*s & 0xC0) != 0x80) n++;
    return n;
}

int main(void) {
    const char *s = "Ñandú";
    printf("%s: %zu bytes, %d letras\n", s, strlen(s), letras(s));
    for (const char *p = s; *p; p++) printf("%02X ", (unsigned char)*p);
    printf("\n");
    return 0;
}
