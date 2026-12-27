// Una copia por hilo: _Thread_local. Y una inicialización única: pthread_once
#include <pthread.h>
#include <stdio.h>

static _Thread_local int mio = 0;
static pthread_once_t una = PTHREAD_ONCE_INIT;
static int preparado = 0;

static void preparar(void) { preparado++; }

static void *f(void *arg) {
    int *r = arg;
    pthread_once(&una, preparar);
    for (int i = 0; i < 100; i++) mio++;  // sin carrera: cada hilo tiene el suyo
    *r = mio;
    return NULL;
}

int main(void) {
    pthread_t h[3];
    int r[3];
    for (int i = 0; i < 3; i++) pthread_create(&h[i], NULL, f, &r[i]);
    for (int i = 0; i < 3; i++) pthread_join(h[i], NULL);
    printf("%d %d %d. Preparado %d vez. El de main: %d\n", r[0], r[1], r[2], preparado, mio);
    return 0;
}
