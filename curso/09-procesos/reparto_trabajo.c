// Repartir una suma entre procesos y juntar los resultados con una tubería
#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>
#define HIJOS 4
#define N 1000

int main(void) {
    int p[2];
    if (pipe(p) < 0) return 1;

    for (int h = 0; h < HIJOS; h++) {
        if (fork() == 0) {
            close(p[0]);
            long parcial = 0;
            for (int i = h * N / HIJOS + 1; i <= (h + 1) * N / HIJOS; i++) parcial += i;
            // un write de menos de PIPE_BUF bytes es atómico: no se mezcla con los demás
            if (write(p[1], &parcial, sizeof parcial) < 0) return 1;
            return 0;
        }
    }
    close(p[1]);
    long total = 0, x;
    while (read(p[0], &x, sizeof x) == sizeof x) total += x;
    while (wait(NULL) > 0) {
    }
    printf("Suma de 1 a %d: %ld\n", N, total);
    return 0;
}
