// Entropía por sectores: cerca de 0, vacío; cerca de 8, cifrado o comprimido
#include <math.h>
#include <stdio.h>

static double entropia(const unsigned char *b, size_t n) {
    int veces[256] = {0};
    double h = 0;
    for (size_t i = 0; i < n; i++) veces[b[i]]++;
    for (int i = 0; i < 256; i++)
        if (veces[i]) {
            double p = (double)veces[i] / (double)n;
            h -= p * log2(p);
        }
    return h;
}

int main(void) {
    unsigned char b[2048];  // cuatro sectores: con pocos datos la entropía engaña
    size_t n;
    FILE *f = fopen("evidencia.img", "rb");
    if (!f) {
        fprintf(stderr, "Ejecuta antes crear_evidencia\n");
        return 1;
    }
    for (int s = 0; (n = fread(b, 1, sizeof b, f)) == sizeof b; s += 4) {
        double h = entropia(b, n);
        printf("sector %2d  %.2f ", s, h);
        for (int i = 0; i < (int)(h * 4); i++) putchar('#');
        printf("\n");
    }
    fclose(f);
    return 0;
}
