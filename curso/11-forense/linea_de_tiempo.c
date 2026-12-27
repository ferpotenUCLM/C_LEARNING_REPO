// Línea de tiempo: juntar pistas de varias fuentes y ordenarlas por fecha
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { char cuando[17]; const char *fuente, *que; } suceso;

static int por_fecha(const void *a, const void *b) {
    // el formato AAAA-MM-DD HH:MM se ordena bien como texto
    return strcmp(((const suceso *)a)->cuando, ((const suceso *)b)->cuando);
}

int main(void) {
    suceso s[] = {
        {"2024-10-17 08:30", "FAT", "creado FOTO.DAT"},
        {"2024-10-16 23:30", "FAT", "modificado ?LAN.TXT (borrado)"},
        {"2024-10-16 23:41", "registro", "USB desconectado"},
        {"2024-10-14 09:30", "FAT", "modificado LISTA.TXT"},
        {"2024-10-16 23:12", "registro", "USB conectado, serie 0x9F31"},
    };
    size_t n = sizeof s / sizeof s[0];
    qsort(s, n, sizeof s[0], por_fecha);
    for (size_t i = 0; i < n; i++) printf("%s  %-9s %s\n", s[i].cuando, s[i].fuente, s[i].que);
    return 0;
}
