// Buscar una firma en una imagen con varios hilos
// Los trozos se solapan: si no, se perdería una firma partida entre dos hilos.
#include <pthread.h>
#include <stdint.h>
#include <stdio.h>
#include <string.h>
#define HILOS 4
#define LARGO 3

static uint8_t d[64 * 512];
static const uint8_t firma[LARGO] = {0xFF, 0xD8, 0xFF};

typedef struct { size_t desde, hasta; int n; size_t pos[8]; } trozo;

static void *buscar(void *arg) {
    trozo *t = arg;
    for (size_t i = t->desde; i < t->hasta && i + LARGO <= sizeof d; i++)  // puede leer LARGO-1 bytes más allá
        if (memcmp(d + i, firma, LARGO) == 0 && t->n < 8) t->pos[t->n++] = i;
    return NULL;
}

int main(void) {
    FILE *f = fopen("evidencia.img", "rb");
    if (!f || fread(d, 1, sizeof d, f) != sizeof d) {
        fprintf(stderr, "Ejecuta antes crear_evidencia\n");
        return 1;
    }
    fclose(f);

    pthread_t h[HILOS];
    trozo t[HILOS] = {{0}};
    for (int i = 0; i < HILOS; i++) {
        t[i].desde = i * sizeof d / HILOS;
        t[i].hasta = (i + 1) * sizeof d / HILOS;
        pthread_create(&h[i], NULL, buscar, &t[i]);
    }
    for (int i = 0; i < HILOS; i++) {
        pthread_join(h[i], NULL);  // en orden: la salida es siempre la misma
        for (int k = 0; k < t[i].n; k++) printf("Hilo %d: firma JPEG en %zu\n", i, t[i].pos[k]);
    }
    return 0;
}
