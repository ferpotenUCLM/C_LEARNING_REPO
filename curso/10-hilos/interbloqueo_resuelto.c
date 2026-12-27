// Transferencias entre cuentas sin interbloqueo
// Si uno bloquea A y luego B, y otro B y luego A, pueden quedarse esperando para siempre.
// Solución: todos bloquean en el mismo orden, aquí por número de cuenta.
#include <pthread.h>
#include <stdio.h>

typedef struct { int id; long saldo; pthread_mutex_t m; } cuenta;

static cuenta c[2] = {{0, 1000, PTHREAD_MUTEX_INITIALIZER}, {1, 1000, PTHREAD_MUTEX_INITIALIZER}};

static void transferir(cuenta *de, cuenta *a, long x) {
    cuenta *primera = de->id < a->id ? de : a;
    cuenta *segunda = primera == de ? a : de;
    pthread_mutex_lock(&primera->m);
    pthread_mutex_lock(&segunda->m);
    de->saldo -= x;
    a->saldo += x;
    pthread_mutex_unlock(&segunda->m);
    pthread_mutex_unlock(&primera->m);
}

static void *ida(void *arg) {
    (void)arg;
    for (int i = 0; i < 300; i++) transferir(&c[0], &c[1], 1);
    return NULL;
}
static void *vuelta(void *arg) {
    (void)arg;
    for (int i = 0; i < 200; i++) transferir(&c[1], &c[0], 1);
    return NULL;
}

int main(void) {
    pthread_t a, b;
    pthread_create(&a, NULL, ida, NULL);
    pthread_create(&b, NULL, vuelta, NULL);
    pthread_join(a, NULL);
    pthread_join(b, NULL);
    printf("Saldos: %ld y %ld. Total: %ld\n", c[0].saldo, c[1].saldo, c[0].saldo + c[1].saldo);
    return 0;
}
