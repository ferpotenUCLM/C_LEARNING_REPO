// Los cinco filósofos
// Si todos cogen primero el tenedor de su izquierda, se bloquean. Basta con que el último lo haga al revés.
#include <pthread.h>
#include <stdio.h>
#define N 5

static pthread_mutex_t tenedor[N];
static int comidas[N];

static void *filosofo(void *arg) {
    int i = *(int *)arg;
    int izq = i, der = (i + 1) % N;
    int primero = izq < der ? izq : der, segundo = izq < der ? der : izq;
    for (int k = 0; k < 20; k++) {
        pthread_mutex_lock(&tenedor[primero]);
        pthread_mutex_lock(&tenedor[segundo]);
        comidas[i]++;
        pthread_mutex_unlock(&tenedor[segundo]);
        pthread_mutex_unlock(&tenedor[primero]);
    }
    return NULL;
}

int main(void) {
    pthread_t h[N];
    int id[N];
    for (int i = 0; i < N; i++) pthread_mutex_init(&tenedor[i], NULL);
    for (int i = 0; i < N; i++) {
        id[i] = i;
        pthread_create(&h[i], NULL, filosofo, &id[i]);
    }
    for (int i = 0; i < N; i++) pthread_join(h[i], NULL);
    for (int i = 0; i < N; i++) printf("Filósofo %d: %d comidas\n", i, comidas[i]);
    return 0;
}
