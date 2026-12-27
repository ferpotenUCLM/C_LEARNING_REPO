// Barrera: nadie pasa de fase hasta que llegan todos
#include <pthread.h>
#include <stdio.h>
#define N 3

static pthread_barrier_t b;
static int parcial[N], total;

static void *trabajador(void *arg) {
    int id = *(int *)arg;
    parcial[id] = (id + 1) * 100;  // fase 1: cada uno lo suyo
    int r = pthread_barrier_wait(&b);
    if (r == PTHREAD_BARRIER_SERIAL_THREAD) {  // solo uno recibe este valor
        for (int i = 0; i < N; i++) total += parcial[i];
    }
    pthread_barrier_wait(&b);
    if (total != 600) printf("El hilo %d ve un total incompleto\n", id);  // fase 2
    return NULL;
}

int main(void) {
    pthread_t h[N];
    int id[N];
    pthread_barrier_init(&b, NULL, N);
    for (int i = 0; i < N; i++) {
        id[i] = i;
        pthread_create(&h[i], NULL, trabajador, &id[i]);
    }
    for (int i = 0; i < N; i++) pthread_join(h[i], NULL);
    pthread_barrier_destroy(&b);
    printf("Total: %d\n", total);
    return 0;
}
