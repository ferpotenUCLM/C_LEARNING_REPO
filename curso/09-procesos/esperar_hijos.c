// Varios hijos y sus códigos de salida
// waitpid(pid, ...) espera a uno concreto. wait(...) a cualquiera.
#include <stdio.h>
#include <stdlib.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    pid_t hijo[3];
    for (int i = 0; i < 3; i++) {
        hijo[i] = fork();
        if (hijo[i] < 0) return 1;
        if (hijo[i] == 0) exit((i + 1) * 10);  // el hijo termina aquí y no sigue el bucle
    }
    for (int i = 0; i < 3; i++) {
        int estado;
        waitpid(hijo[i], &estado, 0);
        if (WIFEXITED(estado)) printf("El hijo %d terminó con código %d\n", i, WEXITSTATUS(estado));
    }
    return 0;
}
