// Dar datos a un hilo y recoger su resultado con una estructura
#include <pthread.h>
#include <stdio.h>

typedef struct { int desde, hasta; long suma; } tarea;

static void *sumar(void *arg) {
    tarea *t = arg;
    long s = 0;  // acumula en local y escribe una sola vez
    for (int i = t->desde; i <= t->hasta; i++) s += i;
    t->suma = s;
    return NULL;
}

int main(void) {
    tarea t[2] = {{1, 500, 0}, {501, 1000, 0}};
    pthread_t h[2];
    for (int i = 0; i < 2; i++) pthread_create(&h[i], NULL, sumar, &t[i]);
    long total = 0;
    for (int i = 0; i < 2; i++) {
        pthread_join(h[i], NULL);
        total += t[i].suma;
    }
    printf("%ld + %ld = %ld\n", t[0].suma, t[1].suma, total);
    return 0;
}
