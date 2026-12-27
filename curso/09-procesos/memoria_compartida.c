// Memoria compartida entre procesos con mmap y un semáforo
#include <semaphore.h>
#include <stdio.h>
#include <sys/mman.h>
#include <sys/wait.h>
#include <unistd.h>

typedef struct { sem_t s; int contador; } zona;

int main(void) {
    zona *z = mmap(NULL, sizeof *z, PROT_READ | PROT_WRITE, MAP_SHARED | MAP_ANONYMOUS, -1, 0);
    if (z == MAP_FAILED) return 1;
    sem_init(&z->s, 1, 1);  // el 1 del medio: compartido entre procesos

    for (int h = 0; h < 4; h++) {
        if (fork() == 0) {
            for (int i = 0; i < 10000; i++) {
                sem_wait(&z->s);
                z->contador++;
                sem_post(&z->s);
            }
            _exit(0);
        }
    }
    while (wait(NULL) > 0) {
    }
    printf("Contador compartido: %d\n", z->contador);
    munmap(z, sizeof *z);
    return 0;
}
