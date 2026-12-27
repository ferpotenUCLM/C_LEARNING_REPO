// fork: un proceso se convierte en dos
// Devuelve 0 en el hijo, el pid del hijo en el padre y -1 si falla.
// Corregido: el hijo se buscaba con case 1, y fork devuelve 0. Además, los dos se quedaban en while(1).
// salida: variable
#include <stdio.h>
#include <stdlib.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    pid_t pid = fork();

    switch (pid) {
        case -1:
            perror("fork");
            exit(1);
        case 0:
            printf("Proceso hijo %d de padre %d\n", getpid(), getppid());
            exit(0);
        default:
            wait(NULL);  // recoge al hijo: si no, queda como zombi
            printf("Proceso padre %d, cuyo padre es la terminal %d\n", getpid(), getppid());
    }
    return 0;
}
