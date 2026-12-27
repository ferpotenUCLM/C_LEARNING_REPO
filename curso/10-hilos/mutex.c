// Mutex: solo un hilo a la vez en la sección crítica
#include <pthread.h>
#include <stdio.h>

static int contador = 0;
static pthread_mutex_t m = PTHREAD_MUTEX_INITIALIZER;

static void *sumar(void *arg) {
    (void)arg;
    for (int i = 0; i < 1000; i++) {
        pthread_mutex_lock(&m);
        contador++;  // sección crítica: lo más corta posible
        pthread_mutex_unlock(&m);
    }
    return NULL;
}

int main(void) {
    pthread_t h[4];
    for (int i = 0; i < 4; i++) pthread_create(&h[i], NULL, sumar, NULL);
    for (int i = 0; i < 4; i++) pthread_join(h[i], NULL);
    printf("Contador: %d\n", contador);
    return 0;
}
