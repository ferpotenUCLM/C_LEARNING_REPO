// Operadores de bits: encender, apagar, invertir y consultar
#include <stdio.h>

static void binario(unsigned v) {
    for (int i = 7; i >= 0; i--) putchar((v >> i & 1) ? '1' : '0');
    printf("  (%u)\n", v);
}

int main(void) {
    unsigned permisos = 0;
    const unsigned LEER = 1u << 2, ESCRIBIR = 1u << 1, EJECUTAR = 1u << 0;

    permisos |= LEER | ESCRIBIR;  // encender
    binario(permisos);
    permisos &= ~ESCRIBIR;  // apagar
    binario(permisos);
    permisos ^= EJECUTAR;  // invertir
    binario(permisos);
    printf("¿Puede leer? %s\n", (permisos & LEER) ? "sí" : "no");
    printf("5 << 3 = %d (por 8), 40 >> 2 = %d (entre 4)\n", 5 << 3, 40 >> 2);
    return 0;
}
