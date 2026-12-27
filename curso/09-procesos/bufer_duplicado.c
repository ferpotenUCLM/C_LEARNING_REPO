// El misterio de la línea repetida
// printf sin \n deja el texto en el búfer, y fork copia el búfer. Solución: fflush antes del fork.
#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    printf("[se repite] ");
    if (fork() == 0) {
        printf("hijo\n");
        return 0;
    }
    wait(NULL);
    printf("padre\n");

    printf("[una sola vez] ");
    fflush(stdout);
    if (fork() == 0) {
        printf("hijo\n");
        return 0;
    }
    wait(NULL);
    printf("padre\n");
    return 0;
}
