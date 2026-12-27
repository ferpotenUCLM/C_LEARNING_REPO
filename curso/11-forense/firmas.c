// Reconocer un archivo por sus primeros bytes, no por su extensión
#include <stdio.h>
#include <string.h>

typedef struct { const char *tipo; unsigned char firma[8]; int n; } magia;

static const magia tabla[] = {
    {"JPEG", {0xFF, 0xD8, 0xFF}, 3}, {"PNG", {0x89, 'P', 'N', 'G', 0x0D, 0x0A, 0x1A, 0x0A}, 8},
    {"PDF", {'%', 'P', 'D', 'F'}, 4}, {"ZIP, DOCX o APK", {'P', 'K', 3, 4}, 4},
    {"ELF (programa de Linux)", {0x7F, 'E', 'L', 'F'}, 4}, {"EXE de Windows", {'M', 'Z'}, 2}, {"GIF", {'G', 'I', 'F', '8'}, 4},
};

static const char *identificar(const unsigned char *b, size_t n) {
    for (size_t i = 0; i < sizeof tabla / sizeof tabla[0]; i++)
        if (n >= (size_t)tabla[i].n && memcmp(b, tabla[i].firma, (size_t)tabla[i].n) == 0) return tabla[i].tipo;
    return "desconocido";
}

int main(void) {
    struct { const char *nombre; unsigned char b[8]; } prueba[] = {
        {"vacaciones.jpg", {0xFF, 0xD8, 0xFF, 0xE1}},
        {"factura.pdf", {'M', 'Z', 0x90, 0}},  // sospechoso: dice PDF y es un ejecutable
        {"notas.txt", {'P', 'K', 3, 4}},
        {"logo.png", {0x89, 'P', 'N', 'G', 0x0D, 0x0A, 0x1A, 0x0A}},
    };
    for (int i = 0; i < 4; i++) printf("%-16s -> %s\n", prueba[i].nombre, identificar(prueba[i].b, 8));
    return 0;
}
