// Falsa compartición: dos variables distintas en la misma línea de caché se estorban
// alignas(64) da a cada contador su propia línea. Los tiempos dependen de tu máquina.
// salida: variable
#include <pthread.h>
#include <stdalign.h>
#include <stdatomic.h>
#include <stdio.h>
#include <time.h>
#define VUELTAS 5000000

static struct { atomic_long a, b; } juntos;
static struct { alignas(64) atomic_long a; alignas(64) atomic_long b; } separados;

static void *girar(void *p) {
    atomic_long *x = p;
    for (int i = 0; i < VUELTAS; i++) atomic_fetch_add_explicit(x, 1, memory_order_relaxed);
    return NULL;
}

static double medir(atomic_long *a, atomic_long *b) {
    struct timespec t0, t1;
    pthread_t h1, h2;
    clock_gettime(CLOCK_MONOTONIC, &t0);
    pthread_create(&h1, NULL, girar, a);
    pthread_create(&h2, NULL, girar, b);
    pthread_join(h1, NULL);
    pthread_join(h2, NULL);
    clock_gettime(CLOCK_MONOTONIC, &t1);
    return (double)(t1.tv_sec - t0.tv_sec) * 1e3 + (double)(t1.tv_nsec - t0.tv_nsec) / 1e6;
}

int main(void) {
    printf("Misma línea de caché: %.1f ms\n", medir(&juntos.a, &juntos.b));
    printf("Líneas separadas:     %.1f ms\n", medir(&separados.a, &separados.b));
    return 0;
}
