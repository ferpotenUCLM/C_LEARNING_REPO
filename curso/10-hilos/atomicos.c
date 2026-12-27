// Variables atómicas: sumar sin mutex
// atomic_fetch_add hace leer, sumar y escribir como un único paso.
#include <pthread.h>
#include <stdatomic.h>
#include <stdio.h>

static atomic_int contador = 0;
static atomic_int maximo = 0;

static void *trabajar(void *arg) {
    int id = *(int *)arg;
    for (int i = 0; i < 500; i++) atomic_fetch_add(&contador, 1);

    int visto = atomic_load(&maximo);  // actualizar un máximo: comparar e intercambiar
    while (id > visto && !atomic_compare_exchange_weak(&maximo, &visto, id)) {
        // si otro lo cambió, visto ya trae el valor nuevo y se reintenta
    }
    return NULL;
}

int main(void) {
    pthread_t h[4];
    int id[4] = {7, 42, 13, 28};
    for (int i = 0; i < 4; i++) pthread_create(&h[i], NULL, trabajar, &id[i]);
    for (int i = 0; i < 4; i++) pthread_join(h[i], NULL);
    printf("Contador: %d, máximo: %d\n", atomic_load(&contador), atomic_load(&maximo));
    return 0;
}
