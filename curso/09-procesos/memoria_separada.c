// Tras el fork, cada proceso tiene su propia copia de las variables
#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    int x = 1;
    if (fork() == 0) {
        x += 100;
        printf("Hijo:  x = %d\n", x);
        return 0;
    }
    wait(NULL);
    printf("Padre: x = %d (no ha cambiado)\n", x);
    return 0;
}
