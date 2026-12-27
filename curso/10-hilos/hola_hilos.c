// El primer hilo
// pthread_create lanza una función en paralelo. pthread_join espera a que termine y recoge su resultado.
// salida: variable
#include <pthread.h>
#include <stdio.h>

static void *saludar(void *arg) {
    int n = *(int *)arg;
    printf("Hola desde el hilo %d\n", n);
    return NULL;
}

int main(void) {
    pthread_t t[3];
    int id[3];  // cada hilo necesita su propio dato

    for (int i = 0; i < 3; i++) {
        id[i] = i;  // pasar &i sería un error: i cambia mientras el hilo arranca
        pthread_create(&t[i], NULL, saludar, &id[i]);
    }
    for (int i = 0; i < 3; i++) pthread_join(t[i], NULL);
    printf("Todos han terminado\n");
    return 0;
}
