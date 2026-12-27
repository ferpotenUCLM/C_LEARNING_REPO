// Recuperar un archivo borrado de un directorio FAT
// Borrar solo cambia la primera letra por 0xE5. El contenido sigue en su sitio hasta que se reutiliza.
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#define SECTOR 512
#define DIRECTORIO (8 * SECTOR)
#define DATOS (10 * SECTOR)  // clúster 2, de un sector

static unsigned leer16(const uint8_t *p) { return p[0] | (unsigned)p[1] << 8; }

int main(void) {
    static uint8_t d[64 * SECTOR];
    FILE *f = fopen("evidencia.img", "rb");
    if (!f || fread(d, 1, sizeof d, f) != sizeof d) {
        fprintf(stderr, "Ejecuta antes crear_evidencia\n");
        return 1;
    }
    fclose(f);

    for (int i = 0; i < 16; i++) {
        const uint8_t *e = d + DIRECTORIO + 32 * i;
        if (e[0] == 0) break;  // fin del directorio
        int borrado = e[0] == 0xE5;
        unsigned hora = leer16(e + 22), fecha = leer16(e + 24), cluster = leer16(e + 26);
        unsigned tam = leer16(e + 28) | leer16(e + 30) << 16;
        printf("%c%.7s.%.3s  %02u/%02u/%u %02u:%02u  %4u bytes%s\n", borrado ? '?' : e[0], e + 1, e + 8, fecha & 31, fecha >> 5 & 15, (fecha >> 9) + 1980, hora >> 11, hora >> 5 & 63, tam, borrado ? "  BORRADO" : "");
        size_t pos = DATOS + (size_t)(cluster - 2) * SECTOR;
        if (borrado && pos + tam <= sizeof d) {
            printf("  contenido recuperado: ");
            fwrite(d + pos, 1, tam, stdout);
        }
    }
    return 0;
}
