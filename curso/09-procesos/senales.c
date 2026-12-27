// Señales: avisos que interrumpen al proceso
// En el manejador solo se tocan variables volatile sig_atomic_t: casi ninguna función es segura ahí.
#include <signal.h>
#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

static volatile sig_atomic_t recibidas = 0;

static void manejador(int s) {
    (void)s;
    recibidas++;
}

int main(void) {
    struct sigaction a = {0};
    a.sa_handler = manejador;
    sigaction(SIGUSR1, &a, NULL);

    sigset_t bloqueo, antes;
    sigemptyset(&bloqueo);
    sigaddset(&bloqueo, SIGUSR1);
    sigprocmask(SIG_BLOCK, &bloqueo, &antes);  // evita perder la señal antes de esperar

    if (fork() == 0) {
        kill(getppid(), SIGUSR1);
        _exit(0);
    }
    while (recibidas == 0) sigsuspend(&antes);  // desbloquea y espera, todo a la vez
    wait(NULL);
    printf("Señales recibidas: %d\n", (int)recibidas);
    return 0;
}
