// Lectores y escritores con rwlock: muchos leen a la vez, pero se escribe en solitario
#include <pthread.h>
#include <stdio.h>

static pthread_rwlock_t rw = PTHREAD_RWLOCK_INITIALIZER;
static int a = 0, b = 0;  // siempre deben ser iguales
static int incoherencias[3];

static void *lector(void *arg) {
    int id = *(int *)arg;
    for (int i = 0; i < 200; i++) {
        pthread_rwlock_rdlock(&rw);
        if (a != b) incoherencias[id]++;
        pthread_rwlock_unlock(&rw);
    }
    return NULL;
}

static void *escritor(void *arg) {
    (void)arg;
    for (int i = 0; i < 100; i++) {
        pthread_rwlock_wrlock(&rw);
        a++;
        b++;
        pthread_rwlock_unlock(&rw);
    }
    return NULL;
}

int main(void) {
    pthread_t l[3], e;
    int id[3] = {0, 1, 2};
    pthread_create(&e, NULL, escritor, NULL);
    for (int i = 0; i < 3; i++) pthread_create(&l[i], NULL, lector, &id[i]);
    pthread_join(e, NULL);
    for (int i = 0; i < 3; i++) pthread_join(l[i], NULL);
    printf("a = %d, b = %d, incoherencias vistas: %d\n", a, b, incoherencias[0] + incoherencias[1] + incoherencias[2]);
    return 0;
}
