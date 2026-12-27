// Un cerrojo hecho con una bandera atómica (spinlock)
// Espera dando vueltas. Solo compensa en secciones cortísimas.
#include <pthread.h>
#include <sched.h>
#include <stdatomic.h>
#include <stdio.h>

static atomic_flag ocupado = ATOMIC_FLAG_INIT;
static int contador = 0;

static void bloquear(void) {
    while (atomic_flag_test_and_set(&ocupado)) sched_yield();
}
static void liberar(void) { atomic_flag_clear(&ocupado); }

static void *sumar(void *arg) {
    (void)arg;
    for (int i = 0; i < 500; i++) {
        bloquear();
        contador++;
        liberar();
    }
    return NULL;
}

int main(void) {
    pthread_t h[3];
    for (int i = 0; i < 3; i++) pthread_create(&h[i], NULL, sumar, NULL);
    for (int i = 0; i < 3; i++) pthread_join(h[i], NULL);
    printf("Contador: %d\n", contador);
    return 0;
}
