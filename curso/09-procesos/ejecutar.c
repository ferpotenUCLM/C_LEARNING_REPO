// exec: sustituir el programa del proceso por otro
// Si execlp funciona, no vuelve: lo que haya después solo se ejecuta si falla.
#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    if (fork() == 0) {
        execlp("echo", "echo", "Hola desde otro programa", (char *)NULL);
        perror("execlp");
        _exit(127);
    }
    int estado;
    wait(&estado);
    printf("echo terminó con código %d\n", WEXITSTATUS(estado));
    return 0;
}
