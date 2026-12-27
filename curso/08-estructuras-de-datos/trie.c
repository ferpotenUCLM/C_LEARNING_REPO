// Trie: árbol de letras para autocompletar
#include <stdio.h>
#include <stdlib.h>

typedef struct trie { struct trie *hijo[26]; int fin; } trie;

static trie *nuevo(void) {
    trie *t = calloc(1, sizeof *t);
    if (!t) exit(1);
    return t;
}
static void meter(trie *t, const char *s) {
    for (; *s; s++) {
        if (!t->hijo[*s - 'a']) t->hijo[*s - 'a'] = nuevo();
        t = t->hijo[*s - 'a'];
    }
    t->fin = 1;
}
static void listar(const trie *t, char *buf, int n) {
    if (t->fin) printf("  %.*s\n", n, buf);
    for (int i = 0; i < 26; i++)
        if (t->hijo[i]) {
            buf[n] = (char)('a' + i);
            listar(t->hijo[i], buf, n + 1);
        }
}
static void liberar(trie *t) {
    if (!t) return;
    for (int i = 0; i < 26; i++) liberar(t->hijo[i]);
    free(t);
}

int main(void) {
    const char *p[] = {"malloc", "main", "macro", "mutex", "memoria", "puntero"};
    trie *raiz = nuevo();
    for (int i = 0; i < 6; i++) meter(raiz, p[i]);
    char buf[32] = "ma";
    const trie *t = raiz->hijo['m' - 'a']->hijo['a' - 'a'];
    printf("Palabras que empiezan por «ma»:\n");
    listar(t, buf, 2);
    liberar(raiz);
    return 0;
}
