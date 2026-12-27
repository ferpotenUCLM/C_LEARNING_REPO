// Pila: comprobar que los paréntesis están equilibrados
#include <stdbool.h>
#include <stdio.h>
#include <string.h>

static bool equilibrado(const char *s) {
    char pila[100];
    int n = 0;
    for (; *s; s++) {
        if (strchr("([{", *s)) {
            if (n == 100) return false;
            pila[n++] = *s;
        } else if (strchr(")]}", *s)) {
            char abre = *s == ')' ? '(' : *s == ']' ? '[' : '{';
            if (n == 0 || pila[--n] != abre) return false;
        }
    }
    return n == 0;
}

int main(void) {
    const char *t[] = {"{a[(b)]}", "(]", "((", "v[f(x)]"};
    for (int i = 0; i < 4; i++) printf("%-10s %s\n", t[i], equilibrado(t[i]) ? "bien" : "mal");
    return 0;
}
