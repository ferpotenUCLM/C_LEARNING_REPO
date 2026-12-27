// Condición de carrera (el fallo está a propósito)
// contador++ son tres pasos: leer, sumar y escribir. Si otro hilo entra en medio, se pierde una suma.
// salida: variable
// carrera: a propósito
#include <pthread.h>
#include <stdio.h>

static int contador = 0;

static void *sumar(void *arg) {
    (void)arg;
    for (int i = 0; i < 1000; i++) contador++;
    return NULL;
}

int main(void) {
    pthread_t a, b;
    pthread_create(&a, NULL, sumar, NULL);
    pthread_create(&b, NULL, sumar, NULL);
    pthread_join(a, NULL);
    pthread_join(b, NULL);
    printf("Esperaba 2000 y tengo %d\n", contador);
    return 0;
}
