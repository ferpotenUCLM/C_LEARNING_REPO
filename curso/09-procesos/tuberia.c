// Tubería: el hijo calcula y el padre recibe
// Cada proceso cierra el extremo que no usa. Si no, read nunca ve el final.
#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    int p[2];
    if (pipe(p) < 0) return 1;

    if (fork() == 0) {
        close(p[0]);
        for (int i = 1; i <= 5; i++) {
            int cuadrado = i * i;
            if (write(p[1], &cuadrado, sizeof cuadrado) < 0) return 1;
        }
        close(p[1]);
        return 0;
    }
    close(p[1]);
    int v, suma = 0;
    while (read(p[0], &v, sizeof v) == sizeof v) {
        printf("Recibo %d\n", v);
        suma += v;
    }
    close(p[0]);
    wait(NULL);
    printf("Suma: %d\n", suma);
    return 0;
}
