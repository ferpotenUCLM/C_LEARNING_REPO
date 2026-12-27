// Recuperar imágenes sin sistema de archivos (carving)
// Se busca la cabecera FF D8 FF y después el final FF D9, byte a byte.
#include <stdint.h>
#include <stdio.h>

int main(void) {
    static uint8_t d[64 * 512];
    FILE *f = fopen("evidencia.img", "rb");
    if (!f) {
        fprintf(stderr, "Ejecuta antes crear_evidencia\n");
        return 1;
    }
    size_t n = fread(d, 1, sizeof d, f);
    fclose(f);

    int hallados = 0;
    for (size_t i = 0; i + 2 < n; i++) {
        if (d[i] != 0xFF || d[i + 1] != 0xD8 || d[i + 2] != 0xFF) continue;
        for (size_t j = i + 3; j + 1 < n; j++) {
            if (d[j] == 0xFF && d[j + 1] == 0xD9) {
                size_t largo = j + 2 - i;
                char nombre[40];
                snprintf(nombre, sizeof nombre, "recuperado_%d.jpg", ++hallados);
                FILE *o = fopen(nombre, "wb");
                if (!o) return 1;
                fwrite(d + i, 1, largo, o);
                fclose(o);
                printf("%s: desplazamiento %zu (sector %zu), %zu bytes\n", nombre, i, i / 512, largo);
                remove(nombre);  // es una demostración: quita esta línea para conservarlo
                i = j + 1;
                break;
            }
        }
    }
    printf("Imágenes encontradas: %d\n", hallados);
    return 0;
}
