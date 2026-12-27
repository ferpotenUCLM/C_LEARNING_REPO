// Productor y consumidor con mutex y variables de condición
// Se espera siempre con while y no con if: al despertar, la condición puede haber cambiado.
#include <pthread.h>
#include <stdio.h>
#define CAP 3
#define TOTAL 10

static int bufer[CAP], n = 0, ini = 0;
static pthread_mutex_t m = PTHREAD_MUTEX_INITIALIZER;
static pthread_cond_t no_lleno = PTHREAD_COND_INITIALIZER, no_vacio = PTHREAD_COND_INITIALIZER;

static void *productor(void *arg) {
    (void)arg;
    for (int i = 1; i <= TOTAL; i++) {
        pthread_mutex_lock(&m);
        while (n == CAP) pthread_cond_wait(&no_lleno, &m);  // suelta el mutex y duerme
        bufer[(ini + n) % CAP] = i;
        n++;
        pthread_cond_signal(&no_vacio);
        pthread_mutex_unlock(&m);
    }
    return NULL;
}

static void *consumidor(void *arg) {
    long *suma = arg;
    for (int i = 0; i < TOTAL; i++) {
        pthread_mutex_lock(&m);
        while (n == 0) pthread_cond_wait(&no_vacio, &m);
        int x = bufer[ini];
        ini = (ini + 1) % CAP;
        n--;
        pthread_cond_signal(&no_lleno);
        pthread_mutex_unlock(&m);
        *suma += x;  // fuera del mutex: solo lo usa este hilo
    }
    return NULL;
}

int main(void) {
    pthread_t p, c;
    long suma = 0;
    pthread_create(&p, NULL, productor, NULL);
    pthread_create(&c, NULL, consumidor, &suma);
    pthread_join(p, NULL);
    pthread_join(c, NULL);
    printf("Suma de lo consumido: %ld\n", suma);
    return 0;
}
