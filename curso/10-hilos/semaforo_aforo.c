// Semáforo contador: aforo máximo de 2 hilos a la vez
#include <pthread.h>
#include <semaphore.h>
#include <stdio.h>
#include <unistd.h>

static sem_t aforo;
static pthread_mutex_t m = PTHREAD_MUTEX_INITIALIZER;
static int dentro = 0, maximo = 0;

static void *cliente(void *arg) {
    (void)arg;
    sem_wait(&aforo);  // baja en 1, o espera si está a 0
    pthread_mutex_lock(&m);
    if (++dentro > maximo) maximo = dentro;
    pthread_mutex_unlock(&m);

    usleep(1000);

    pthread_mutex_lock(&m);
    dentro--;
    pthread_mutex_unlock(&m);
    sem_post(&aforo);
    return NULL;
}

int main(void) {
    pthread_t h[6];
    sem_init(&aforo, 0, 2);
    for (int i = 0; i < 6; i++) pthread_create(&h[i], NULL, cliente, NULL);
    for (int i = 0; i < 6; i++) pthread_join(h[i], NULL);
    printf("Pasaron 6 clientes y nunca hubo más de 2: %s\n", maximo <= 2 ? "cierto" : "falso");
    sem_destroy(&aforo);
    return 0;
}
