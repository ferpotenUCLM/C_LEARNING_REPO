// Grupo de hilos (thread pool): hilos fijos que van cogiendo tareas de una cola
// Crear un hilo cuesta. Reutilizarlos es lo que hacen los servidores.
#include <pthread.h>
#include <stdio.h>
#include <stdlib.h>

typedef struct tarea { void (*fn)(void *); void *arg; struct tarea *sig; } tarea;

typedef struct {
    pthread_mutex_t m;
    pthread_cond_t hay;
    tarea *primera, *ultima;
    int cerrar, n;
    pthread_t h[8];
} grupo;

static void *obrero(void *p) {
    grupo *g = p;
    for (;;) {
        pthread_mutex_lock(&g->m);
        while (!g->primera && !g->cerrar) pthread_cond_wait(&g->hay, &g->m);
        tarea *t = g->primera;
        if (!t) {  // cerrado y sin tareas pendientes
            pthread_mutex_unlock(&g->m);
            return NULL;
        }
        g->primera = t->sig;
        if (!g->primera) g->ultima = NULL;
        pthread_mutex_unlock(&g->m);
        t->fn(t->arg);  // el trabajo se hace sin el mutex
        free(t);
    }
}

static void grupo_iniciar(grupo *g, int n) {
    pthread_mutex_init(&g->m, NULL);
    pthread_cond_init(&g->hay, NULL);
    g->primera = g->ultima = NULL;
    g->cerrar = 0;
    g->n = n;
    for (int i = 0; i < n; i++) pthread_create(&g->h[i], NULL, obrero, g);
}

static void grupo_encargar(grupo *g, void (*fn)(void *), void *arg) {
    tarea *t = malloc(sizeof *t);
    if (!t) exit(1);
    t->fn = fn;
    t->arg = arg;
    t->sig = NULL;
    pthread_mutex_lock(&g->m);
    if (g->ultima) g->ultima->sig = t;
    else g->primera = t;
    g->ultima = t;
    pthread_cond_signal(&g->hay);
    pthread_mutex_unlock(&g->m);
}

static void grupo_terminar(grupo *g) {
    pthread_mutex_lock(&g->m);
    g->cerrar = 1;
    pthread_cond_broadcast(&g->hay);  // despierta a todos
    pthread_mutex_unlock(&g->m);
    for (int i = 0; i < g->n; i++) pthread_join(g->h[i], NULL);
}

static void cuadrado(void *arg) {
    int *x = arg;
    *x = *x * *x;
}

int main(void) {
    grupo g;
    int v[10];
    grupo_iniciar(&g, 3);
    for (int i = 0; i < 10; i++) {
        v[i] = i;
        grupo_encargar(&g, cuadrado, &v[i]);
    }
    grupo_terminar(&g);
    for (int i = 0; i < 10; i++) printf("%d ", v[i]);
    printf("\n");
    return 0;
}
