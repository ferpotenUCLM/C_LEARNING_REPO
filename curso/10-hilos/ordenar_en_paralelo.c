// Mergesort paralelo: cada mitad en un hilo, hasta cierta profundidad
#include <pthread.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int *v, *aux, n, prof; } trabajo;

static void *ordenar(void *arg) {
    trabajo *t = arg;
    if (t->n < 2) return NULL;
    int m = t->n / 2;
    trabajo izq = {t->v, t->aux, m, t->prof - 1}, der = {t->v + m, t->aux + m, t->n - m, t->prof - 1};
    pthread_t h;
    if (t->prof > 0 && pthread_create(&h, NULL, ordenar, &izq) == 0) {
        ordenar(&der);
        pthread_join(h, NULL);  // esperar antes de mezclar
    } else {
        ordenar(&izq);
        ordenar(&der);
    }
    int i = 0, j = m, k = 0;
    while (i < m && j < t->n) t->aux[k++] = t->v[i] <= t->v[j] ? t->v[i++] : t->v[j++];
    while (i < m) t->aux[k++] = t->v[i++];
    while (j < t->n) t->aux[k++] = t->v[j++];
    memcpy(t->v, t->aux, t->n * sizeof *t->v);
    return NULL;
}

int main(void) {
    enum { N = 200 };
    int v[N], aux[N];
    srand(7);
    for (int i = 0; i < N; i++) v[i] = rand() % 1000;
    trabajo t = {v, aux, N, 2};  // profundidad 2: hasta 4 hilos
    ordenar(&t);
    int bien = 1;
    for (int i = 1; i < N; i++) bien &= v[i - 1] <= v[i];
    printf("%s. Menor %d, mayor %d\n", bien ? "Ordenado" : "Mal", v[0], v[N - 1]);
    return 0;
}
