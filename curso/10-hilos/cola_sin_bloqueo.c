// Cola sin mutex para un productor y un consumidor
// release publica los datos y acquire los recibe: garantizan que el dato está escrito antes de ver el índice.
#include <pthread.h>
#include <sched.h>
#include <stdatomic.h>
#include <stdio.h>
#define CAP 8  // potencia de dos
#define TOTAL 1000

static int dato[CAP];
static _Atomic unsigned cabeza, cola;

static void *productor(void *arg) {
    (void)arg;
    for (int i = 1; i <= TOTAL; i++) {
        unsigned c = atomic_load_explicit(&cola, memory_order_relaxed);
        while (c - atomic_load_explicit(&cabeza, memory_order_acquire) == CAP) sched_yield();
        dato[c % CAP] = i;
        atomic_store_explicit(&cola, c + 1, memory_order_release);
    }
    return NULL;
}

int main(void) {
    pthread_t p;
    long suma = 0;
    pthread_create(&p, NULL, productor, NULL);
    for (int i = 0; i < TOTAL; i++) {
        unsigned c = atomic_load_explicit(&cabeza, memory_order_relaxed);
        while (c == atomic_load_explicit(&cola, memory_order_acquire)) sched_yield();
        suma += dato[c % CAP];
        atomic_store_explicit(&cabeza, c + 1, memory_order_release);
    }
    pthread_join(p, NULL);
    printf("Suma: %ld\n", suma);
    return 0;
}
