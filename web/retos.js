// ───────── retos: se corrigen ejecutando el código del alumno y la solución con las mismas pruebas ─────────
{const B=String.raw,IO='#include <stdio.h>\n',SL='#include <stdlib.h>\n',ST='#include <string.h>\n',PT='#include <pthread.h>\n';
const M=(b)=>({main:'int main(void) {\n'+b.trim().split('\n').map(l=>'    '+l.trim()).join('\n')+'\n    return 0;\n}'});
// fundamentos
reto('segundos','F',1,'De segundos a h:mm:ss','Lee un número de segundos y escribe horas, minutos y segundos. Minutos y segundos llevan siempre dos cifras: 3661 da `1:01:01`.',
IO+B`
int main(void) {
    int s;
    if (scanf("%d", &s) != 1) return 1;
    // tu código
    return 0;
}`,IO+B`
int main(void) {
    int s;
    if (scanf("%d", &s) != 1) return 1;
    printf("%d:%02d:%02d\n", s / 3600, s / 60 % 60, s % 60);
    return 0;
}`,[{in:'3661\n'},{in:'59\n'},{in:'100000\n'}]);
reto('media','F',1,'Media con decimales','Lee tres notas enteras y escribe su media con dos decimales. Cuidado con la división entera.',
IO+B`
int main(void) {
    int a, b, c;
    if (scanf("%d %d %d", &a, &b, &c) != 3) return 1;
    printf("%.2f\n", (a + b + c) / 3);
    return 0;
}`,IO+B`
int main(void) {
    int a, b, c;
    if (scanf("%d %d %d", &a, &b, &c) != 3) return 1;
    printf("%.2f\n", (a + b + c) / 3.0);
    return 0;
}`,[{in:'7 8 8\n'},{in:'5 5 6\n'},{in:'10 10 10\n'}]);
reto('bits1','F',2,'Contar los bits a 1','Completa `contar`: devuelve cuántos bits valen 1. El 13 es 1101 en binario, así que devuelve 3.',
IO+B`
int contar(unsigned x) {
    // tu código
    return 0;
}`,IO+B`
int contar(unsigned x) {
    int n = 0;
    while (x) {
        x &= x - 1;  // apaga el 1 más bajo
        n++;
    }
    return n;
}`,[M(B`printf("%d %d %d %d\n", contar(13), contar(0), contar(255), contar(4294967295u));`)]);
reto('rgb','F',2,'Separar un color','Un color es `0xRRGGBB`. Lee uno con `%x` y escribe sus tres componentes en decimal. `ff8000` da `255 128 0`.',
IO+B`
int main(void) {
    unsigned c;
    if (scanf("%x", &c) != 1) return 1;
    // tu código
    return 0;
}`,IO+B`
int main(void) {
    unsigned c;
    if (scanf("%x", &c) != 1) return 1;
    printf("%u %u %u\n", c >> 16 & 0xFF, c >> 8 & 0xFF, c & 0xFF);
    return 0;
}`,[{in:'ff8000\n'},{in:'0a0b0c\n'},{in:'0\n'}]);
// control
reto('fizz','C',1,'FizzBuzz','Lee n. De 1 a n, escribe `Fizz` si el número es múltiplo de 3, `Buzz` si lo es de 5, `FizzBuzz` si de ambos y, si no, el número. Uno por línea.',
IO+B`
int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    for (int i = 1; i <= n; i++) {
        // tu código
    }
    return 0;
}`,IO+B`
int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    for (int i = 1; i <= n; i++) {
        if (i % 15 == 0) printf("FizzBuzz\n");
        else if (i % 3 == 0) printf("Fizz\n");
        else if (i % 5 == 0) printf("Buzz\n");
        else printf("%d\n", i);
    }
    return 0;
}`,[{in:'16\n'},{in:'1\n'}],{mem:false});
reto('piramide','C',2,'Pirámide de asteriscos','Lee la altura y dibuja una pirámide centrada. No dejes espacios al final de la línea.',
IO+B`
int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    // fila i: n - i espacios y 2 * i - 1 asteriscos
    return 0;
}`,IO+B`
int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    for (int i = 1; i <= n; i++) {
        for (int j = 0; j < n - i; j++) putchar(' ');
        for (int j = 0; j < 2 * i - 1; j++) putchar('*');
        putchar('\n');
    }
    return 0;
}`,[{in:'4\n'},{in:'1\n'},{in:'7\n'}],{mem:false});
reto('collatz','C',2,'La conjetura de Collatz','Si n es par, pasa a n/2; si es impar, a 3n+1. Lee n y escribe cuántos pasos tarda en llegar a 1. Usa `long`: los valores intermedios crecen mucho.',
IO+B`
int main(void) {
    long n;
    int pasos = 0;
    if (scanf("%ld", &n) != 1) return 1;
    // tu código
    printf("%d\n", pasos);
    return 0;
}`,IO+B`
int main(void) {
    long n;
    int pasos = 0;
    if (scanf("%ld", &n) != 1) return 1;
    while (n != 1) {
        n = n % 2 == 0 ? n / 2 : 3 * n + 1;
        pasos++;
    }
    printf("%d\n", pasos);
    return 0;
}`,[{in:'6\n'},{in:'1\n'},{in:'113383\n'}],{mem:false});
reto('sumaeof','C',2,'Sumar hasta que se acabe','Lee enteros hasta el final de la entrada. Escribe cuántos había y su suma, separados por un espacio.',
IO+B`
int main(void) {
    int x, n = 0, suma = 0;
    // scanf devuelve cuántos datos ha leído
    printf("%d %d\n", n, suma);
    return 0;
}`,IO+B`
int main(void) {
    int x, n = 0, suma = 0;
    while (scanf("%d", &x) == 1) {
        n++;
        suma += x;
    }
    printf("%d %d\n", n, suma);
    return 0;
}`,[{in:'4 8 15 16 23 42\n'},{in:''},{in:'-5\n5\n'}]);
// funciones
reto('primo','N',1,'¿Es primo?','Escribe `es_primo`. Devuelve 1 o 0. El 1 y los negativos no son primos.',
IO+B`
int es_primo(int n) {
    // tu código
    return 0;
}`,IO+B`
int es_primo(int n) {
    if (n < 2) return 0;
    for (int d = 2; d * d <= n; d++)
        if (n % d == 0) return 0;
    return 1;
}`,[M(B`int p[] = {-7, 0, 1, 2, 3, 4, 9, 25, 97, 7919, 7917};
for (int i = 0; i < 11; i++) printf("%d:%d ", p[i], es_primo(p[i]));`)]);
reto('minmax','N',2,'Devolver dos resultados','Escribe `min_max`: recorre el array y deja el menor en `*min` y el mayor en `*max`.',
IO+B`
void min_max(const int v[], int n, int *min, int *max) {
    // tu código
}`,IO+B`
void min_max(const int v[], int n, int *min, int *max) {
    *min = *max = v[0];
    for (int i = 1; i < n; i++) {
        if (v[i] < *min) *min = v[i];
        if (v[i] > *max) *max = v[i];
    }
}`,[M(B`int a, b, v[] = {5, -2, 9, 0}, w[] = {-3};
min_max(v, 4, &a, &b);
printf("%d %d\n", a, b);
min_max(w, 1, &a, &b);
printf("%d %d\n", a, b);`)]);
reto('potencia','N',3,'Potencia rápida, recursiva','Calcula base elevado a exp con recursión y pocas multiplicaciones: si exp es par, x^n = (x^(n/2))². Sin bucles.',
IO+B`
long potencia(long base, int exp) {
    // caso base y llamada recursiva
    return 0;
}`,IO+B`
long potencia(long base, int exp) {
    if (exp == 0) return 1;
    long mitad = potencia(base, exp / 2);
    return exp % 2 ? mitad * mitad * base : mitad * mitad;
}`,[M(B`printf("%ld %ld %ld %ld\n", potencia(2, 10), potencia(3, 0), potencia(-2, 13), potencia(7, 21));`)],{ban:[[/\b(for|while|pow)\b/,'Sin bucles ni pow: tiene que ser recursiva.']]});
reto('macrosegura','N',2,'Una macro bien hecha','`ABS` y `MEDIO` fallan con expresiones. Arréglalas poniendo los paréntesis que faltan, sin convertirlas en funciones.',
IO+B`
#define ABS(x) x < 0 ? -x : x
#define MEDIO(a, b) a + b / 2`,IO+B`
#define ABS(x) ((x) < 0 ? -(x) : (x))
#define MEDIO(a, b) (((a) + (b)) / 2)`,[M(B`int z = 3;
printf("%d %d\n", ABS(2 - 5), 10 + ABS(-4));
printf("%d %d\n", MEDIO(4, 8), 2 * MEDIO(z + 1, z + 3));`)],{must:[[/#define\s+ABS\(/,'Mantén ABS como macro.'],[/#define\s+MEDIO\(/,'Mantén MEDIO como macro.']]});
// arrays y cadenas
reto('invertir','A',1,'Dar la vuelta a un array','Invierte `v` en el sitio, sin crear otro array.',
IO+B`
void invertir(int v[], int n) {
    // tu código
}`,IO+B`
void invertir(int v[], int n) {
    for (int i = 0, j = n - 1; i < j; i++, j--) {
        int t = v[i];
        v[i] = v[j];
        v[j] = t;
    }
}`,[M(B`int a[] = {1, 2, 3, 4, 5}, b[] = {7, 8}, c[] = {9};
invertir(a, 5);
invertir(b, 2);
invertir(c, 1);
for (int i = 0; i < 5; i++) printf("%d ", a[i]);
printf("%d %d %d\n", b[0], b[1], c[0]);`)]);
reto('mistrlen','A',2,'Tu propio strlen y strcpy','Escribe `longitud` y `copiar` sin usar `string.h`. `copiar` recibe el tamaño del destino: recorta si no cabe y pone siempre el `\\0`.',
IO+B`
int longitud(const char *s) {
    return 0;
}

void copiar(char *destino, const char *origen, int tam) {
}`,IO+B`
int longitud(const char *s) {
    int n = 0;
    while (s[n] != '\0') n++;
    return n;
}

void copiar(char *destino, const char *origen, int tam) {
    int i = 0;
    while (i < tam - 1 && origen[i] != '\0') {
        destino[i] = origen[i];
        i++;
    }
    destino[i] = '\0';
}`,[M(B`char d[6];
copiar(d, "hola", 6);
printf("[%s] %d\n", d, longitud(d));
copiar(d, "demasiado largo", 6);
printf("[%s] %d %d\n", d, longitud(d), longitud(""));`)],{ban:[[/string\.h/,'Sin string.h: se trata de escribirlas tú.']]});
reto('palindromo','A',2,'Palíndromos','Devuelve 1 si el texto se lee igual al revés, sin contar espacios ni mayúsculas. Solo letras sin tilde.',
IO+'#include <ctype.h>\n'+ST+B`
int palindromo(const char *s) {
    // dos índices: uno desde cada extremo
    return 0;
}`,IO+'#include <ctype.h>\n'+ST+B`
int palindromo(const char *s) {
    int i = 0, j = (int)strlen(s) - 1;
    while (i < j) {
        if (s[i] == ' ') i++;
        else if (s[j] == ' ') j--;
        else if (tolower(s[i]) != tolower(s[j])) return 0;
        else { i++; j--; }
    }
    return 1;
}`,[M(B`printf("%d%d%d%d%d\n", palindromo("Dabale arroz a la zorra el abad"), palindromo("hola"), palindromo("Ana"), palindromo(""), palindromo("ab"));`)]);
reto('matmul','A',3,'Multiplicar matrices','Calcula c = a · b para matrices de 3×3.',
IO+B`
void multiplicar(int a[3][3], int b[3][3], int c[3][3]) {
    // c[i][j] = suma de a[i][k] * b[k][j]
}`,IO+B`
void multiplicar(int a[3][3], int b[3][3], int c[3][3]) {
    for (int i = 0; i < 3; i++)
        for (int j = 0; j < 3; j++) {
            c[i][j] = 0;
            for (int k = 0; k < 3; k++) c[i][j] += a[i][k] * b[k][j];
        }
}`,[M(B`int a[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}}, b[3][3] = {{2, 0, 1}, {0, 1, 0}, {1, 0, 3}}, c[3][3];
multiplicar(a, b, c);
for (int i = 0; i < 9; i++) printf("%d ", c[i / 3][i % 3]);`)]);
reto('cesar','A',2,'Cifrado César','Desplaza cada letra `k` puestos en el alfabeto, dando la vuelta tras la z. Conserva mayúsculas y deja igual lo que no sea letra. `k` puede ser negativo.',
IO+B`
void cesar(char *s, int k) {
    // tu código
}`,IO+B`
void cesar(char *s, int k) {
    k = (k % 26 + 26) % 26;
    for (; *s; s++) {
        if (*s >= 'a' && *s <= 'z') *s = 'a' + (*s - 'a' + k) % 26;
        else if (*s >= 'A' && *s <= 'Z') *s = 'A' + (*s - 'A' + k) % 26;
    }
}`,[M(B`char t[] = "Zorro y Lobo 7";
cesar(t, 3);
puts(t);
cesar(t, -3);
puts(t);
cesar(t, -29);
puts(t);`)]);
// punteros
reto('swap','P',1,'Intercambiar','La función recibe copias y no cambia nada. Arréglala con punteros.',
IO+B`
void intercambiar(int *a, int *b) {
    int *t = a;
    a = b;
    b = t;
}`,IO+B`
void intercambiar(int *a, int *b) {
    int t = *a;
    *a = *b;
    *b = t;
}`,[M(B`int x = 3, y = 8;
intercambiar(&x, &y);
printf("%d %d\n", x, y);`)]);
reto('duplica','P',2,'Copia en memoria nueva','Escribe `duplicar`: reserva lo justo, copia el texto y devuelve la copia. Quien llama la libera. No uses strdup.',
IO+SL+ST+B`
char *duplicar(const char *s) {
    char *c = malloc(strlen(s));
    strcpy(c, s);
    return c;
}`,IO+SL+ST+B`
char *duplicar(const char *s) {
    char *c = malloc(strlen(s) + 1);
    if (c) strcpy(c, s);
    return c;
}`,[M(B`char *a = duplicar("memoria"), *b = duplicar("");
a[0] = 'M';
printf("%s [%s]\n", a, b);
free(a);
free(b);`)],{ban:[[/strdup/,'Sin strdup.']]});
reto('fugas','P',2,'Caza las fugas','El programa da la salida correcta, pero pierde memoria. Añade los `free` que faltan, en el orden adecuado.',
IO+SL+B`
int main(void) {
    int **filas = malloc(3 * sizeof *filas);
    for (int i = 0; i < 3; i++) {
        filas[i] = malloc(4 * sizeof **filas);
        for (int j = 0; j < 4; j++) filas[i][j] = i * j;
    }
    printf("%d\n", filas[2][3]);
    free(filas);
    return 0;
}`,IO+SL+B`
int main(void) {
    int **filas = malloc(3 * sizeof *filas);
    for (int i = 0; i < 3; i++) {
        filas[i] = malloc(4 * sizeof **filas);
        for (int j = 0; j < 4; j++) filas[i][j] = i * j;
    }
    printf("%d\n", filas[2][3]);
    for (int i = 0; i < 3; i++) free(filas[i]);  // primero lo de dentro
    free(filas);
    return 0;
}`,[{}]);
reto('filtrar','P',3,'Filtrar a un array nuevo','Devuelve un array nuevo con los pares de `v` y deja cuántos son en `*m`. Si no hay ninguno, devuelve NULL y `*m = 0`.',
IO+SL+B`
int *pares(const int *v, int n, int *m) {
    // tu código
    return NULL;
}`,IO+SL+B`
int *pares(const int *v, int n, int *m) {
    *m = 0;
    for (int i = 0; i < n; i++) *m += v[i] % 2 == 0;
    if (*m == 0) return NULL;
    int *r = malloc(*m * sizeof *r);
    if (!r) return NULL;
    for (int i = 0, k = 0; i < n; i++)
        if (v[i] % 2 == 0) r[k++] = v[i];
    return r;
}`,[M(B`int v[] = {3, 8, -2, 7, 0, 5}, w[] = {1, 3}, n;
int *p = pares(v, 6, &n);
printf("%d:", n);
for (int i = 0; i < n; i++) printf(" %d", p[i]);
free(p);
p = pares(w, 2, &n);
printf(" | %d %d\n", n, p == NULL);`)]);
// structs
reto('fechas','S',2,'Comparar fechas','Escribe `comparar`: negativo si `a` es anterior a `b`, 0 si son iguales y positivo si es posterior.',
IO+B`
typedef struct { int dia, mes, ano; } fecha;

int comparar(fecha a, fecha b) {
    // tu código
    return 0;
}`,IO+B`
typedef struct { int dia, mes, ano; } fecha;

int comparar(fecha a, fecha b) {
    if (a.ano != b.ano) return a.ano < b.ano ? -1 : 1;
    if (a.mes != b.mes) return a.mes < b.mes ? -1 : 1;
    return (a.dia > b.dia) - (a.dia < b.dia);
}`,[M(B`fecha f[] = {{17, 10, 2024}, {18, 2, 2023}, {17, 10, 2024}, {1, 11, 2024}};
for (int i = 0; i < 4; i++)
for (int j = 0; j < 4; j++) { int r = comparar(f[i], f[j]); printf("%d ", (r > 0) - (r < 0)); }`)]);
reto('ranking','S',3,'Ordenar un ranking con qsort','Ordena por puntos de mayor a menor. Con los mismos puntos, por nombre de la a a la z. Solo falta la función de comparación.',
IO+SL+ST+B`
typedef struct { char nombre[12]; int puntos; } jugador;

int por_puntos(const void *a, const void *b) {
    // convierte a y b en const jugador *
    return 0;
}`,IO+SL+ST+B`
typedef struct { char nombre[12]; int puntos; } jugador;

int por_puntos(const void *a, const void *b) {
    const jugador *x = a, *y = b;
    if (x->puntos != y->puntos) return x->puntos > y->puntos ? -1 : 1;
    return strcmp(x->nombre, y->nombre);
}`,[M(B`jugador j[] = {{"Zoe", 50}, {"Ana", 70}, {"Luis", 50}, {"Eva", 90}, {"Bea", 50}};
qsort(j, 5, sizeof j[0], por_puntos);
for (int i = 0; i < 5; i++) printf("%s %d\n", j[i].nombre, j[i].puntos);`)]);
// ficheros
reto('contarlineas','I',2,'Líneas, palabras y bytes','Como la orden `wc`: lee `texto.txt` y escribe cuántas líneas, palabras y bytes tiene.',
IO+'#include <ctype.h>\n'+B`
int main(void) {
    int lineas = 0, palabras = 0, bytes = 0;
    // abre texto.txt, recórrelo con fgetc y ciérralo
    printf("%d %d %d\n", lineas, palabras, bytes);
    return 0;
}`,IO+'#include <ctype.h>\n'+B`
int main(void) {
    int lineas = 0, palabras = 0, bytes = 0;
    FILE *f = fopen("texto.txt", "r");
    if (!f) return 1;
    int c, dentro = 0;
    while ((c = fgetc(f)) != EOF) {
        bytes++;
        if (c == '\n') lineas++;
        if (isspace(c)) dentro = 0;
        else if (!dentro) { dentro = 1; palabras++; }
    }
    fclose(f);
    printf("%d %d %d\n", lineas, palabras, bytes);
    return 0;
}`,[{}],{files:{'texto.txt':'Primera linea del texto\n\n  dos   espacios\tun tabulador\nfin'}});
reto('registros','I',3,'Buscar en un archivo binario','`socios.bin` guarda registros `{int id; int cuota;}` ordenados por `id`, de 1 en 1. Lee un `id` y escribe su cuota saltando directo con `fseek`. Si no existe, escribe `no existe`.',
IO+B`
typedef struct { int id, cuota; } socio;

int main(void) {
    int id;
    if (scanf("%d", &id) != 1) return 1;
    // tu código
    return 0;
}`,IO+B`
typedef struct { int id, cuota; } socio;

int main(void) {
    int id;
    if (scanf("%d", &id) != 1) return 1;
    FILE *f = fopen("socios.bin", "rb");
    if (!f) return 1;
    socio s;
    if (id >= 1 && fseek(f, (id - 1) * (long)sizeof s, SEEK_SET) == 0 && fread(&s, sizeof s, 1, f) == 1)
        printf("%d\n", s.cuota);
    else
        printf("no existe\n");
    fclose(f);
    return 0;
}`,[{in:'3\n'},{in:'1\n'},{in:'9\n'},{in:'0\n'}],{files:()=>({'socios.bin':new Uint8Array(new Int32Array([1,30,2,45,3,12,4,60]).buffer)})});
// estructuras
const NOD=IO+SL+B`
typedef struct nodo { int v; struct nodo *sig; } nodo;

nodo *poner(nodo *l, int v) {
    nodo *n = malloc(sizeof *n);
    n->v = v;
    n->sig = l;
    return n;
}
`,LM=B`
nodo *l = NULL;
for (int i = 5; i > 0; i--) l = poner(l, i);`,LF=B`
while (l) {
    printf("%d ", l->v);
    nodo *s = l->sig;
    free(l);
    l = s;
}`;
reto('listainv','E',3,'Invertir una lista','Da la vuelta a la lista cambiando solo los enlaces: sin reservar nodos ni copiar valores.',NOD+B`
nodo *invertir(nodo *l) {
    // necesitas recordar el anterior y el siguiente
    return l;
}`,NOD+B`
nodo *invertir(nodo *l) {
    nodo *ant = NULL;
    while (l) {
        nodo *sig = l->sig;
        l->sig = ant;
        ant = l;
        l = sig;
    }
    return ant;
}`,[M(LM+'\nl = invertir(l);'+LF+'\nprintf("%d", invertir(NULL) == NULL);')]);
reto('listaborra','E',3,'Borrar todos los que cumplan','Elimina de la lista todos los nodos con valor par y libera su memoria. Puede tocarle al primero.',NOD+B`
nodo *borrar_pares(nodo *l) {
    // tu código
    return l;
}`,NOD+B`
nodo *borrar_pares(nodo *l) {
    nodo **p = &l;
    while (*p) {
        if ((*p)->v % 2 == 0) {
            nodo *fuera = *p;
            *p = fuera->sig;
            free(fuera);
        } else {
            p = &(*p)->sig;
        }
    }
    return l;
}`,[M(LM+'\nl = poner(poner(l, 8), 6);\nl = borrar_pares(l);'+LF)]);
const ARB=IO+SL+B`
typedef struct nodo { int v; struct nodo *izq, *der; } nodo;

nodo *meter(nodo *a, int v) {
    if (!a) {
        a = calloc(1, sizeof *a);
        a->v = v;
    } else if (v < a->v) a->izq = meter(a->izq, v);
    else a->der = meter(a->der, v);
    return a;
}
`;
reto('arbolmedir','E',2,'Altura y hojas de un árbol','Escribe `altura` (un árbol vacío tiene 0) y `hojas` (nodos sin hijos). Y `liberar`, que libera todo.',ARB+B`
int altura(const nodo *a) {
    return 0;
}
int hojas(const nodo *a) {
    return 0;
}
void liberar(nodo *a) {
}`,ARB+B`
int altura(const nodo *a) {
    if (!a) return 0;
    int i = altura(a->izq), d = altura(a->der);
    return 1 + (i > d ? i : d);
}
int hojas(const nodo *a) {
    if (!a) return 0;
    if (!a->izq && !a->der) return 1;
    return hojas(a->izq) + hojas(a->der);
}
void liberar(nodo *a) {
    if (!a) return;
    liberar(a->izq);
    liberar(a->der);
    free(a);
}`,[M(B`int v[] = {50, 30, 70, 20, 40, 60, 80, 85};
nodo *a = NULL;
printf("%d %d\n", altura(a), hojas(a));
for (int i = 0; i < 8; i++) a = meter(a, v[i]);
printf("%d %d\n", altura(a), hojas(a));
liberar(a);`)]);
reto('arbolbst','E',4,'¿Es de verdad un árbol de búsqueda?','Devuelve 1 si el árbol está bien ordenado. No basta comparar cada nodo con sus hijos: un nieto puede romper el orden.',ARB+'#include <limits.h>\n'+B`
int es_bst(const nodo *a) {
    if (!a) return 1;
    if (a->izq && a->izq->v >= a->v) return 0;
    if (a->der && a->der->v < a->v) return 0;
    return es_bst(a->izq) && es_bst(a->der);
}`,ARB+'#include <limits.h>\n'+B`
static int entre(const nodo *a, long min, long max) {
    if (!a) return 1;
    if (a->v < min || a->v > max) return 0;
    return entre(a->izq, min, (long)a->v - 1) && entre(a->der, a->v, max);
}
int es_bst(const nodo *a) {
    return entre(a, INT_MIN, INT_MAX);
}`,[M(B`nodo n[5] = {{50, &n[1], &n[2]}, {30, &n[3], &n[4]}, {70, NULL, NULL}, {20, NULL, NULL}, {40, NULL, NULL}};
printf("%d", es_bst(&n[0]));
n[4].v = 60;
printf("%d", es_bst(&n[0]));
n[4].v = 25;
printf("%d%d\n", es_bst(&n[0]), es_bst(NULL));`)]);
// procesos
const PR=IO+'#include <unistd.h>\n#include <sys/wait.h>\n';
reto('hijoscod','U',2,'Tres hijos, tres códigos','Crea 3 hijos. El hijo i termina con código i + 1. El padre los espera a todos y escribe la suma de los códigos: 6.',PR+B`
int main(void) {
    int suma = 0;
    // tu código
    printf("%d\n", suma);
    return 0;
}`,PR+B`
int main(void) {
    int suma = 0;
    for (int i = 0; i < 3; i++)
        if (fork() == 0) return i + 1;
    int e;
    while (wait(&e) > 0) suma += WEXITSTATUS(e);
    printf("%d\n", suma);
    return 0;
}`,[{}],{runs:4,must:[[/fork\s*\(/,'Tienes que crear procesos con fork.']]});
reto('pipeida','U',3,'Preguntar al hijo por una tubería','El padre envía un entero al hijo por una tubería, el hijo lo eleva al cuadrado y lo devuelve por otra. Lee el número por teclado y escribe el resultado desde el padre.',PR+B`
int main(void) {
    int ida[2], vuelta[2], x;
    if (scanf("%d", &x) != 1) return 1;
    if (pipe(ida) < 0 || pipe(vuelta) < 0) return 1;
    // tu código
    return 0;
}`,PR+B`
int main(void) {
    int ida[2], vuelta[2], x;
    if (scanf("%d", &x) != 1) return 1;
    if (pipe(ida) < 0 || pipe(vuelta) < 0) return 1;
    if (fork() == 0) {
        close(ida[1]);
        close(vuelta[0]);
        int n;
        read(ida[0], &n, sizeof n);
        n *= n;
        write(vuelta[1], &n, sizeof n);
        return 0;
    }
    close(ida[0]);
    close(vuelta[1]);
    write(ida[1], &x, sizeof x);
    read(vuelta[0], &x, sizeof x);
    wait(NULL);
    printf("%d\n", x);
    return 0;
}`,[{in:'12\n'},{in:'-5\n'}],{runs:4,must:[[/fork\s*\(/,'Tienes que crear un proceso con fork.']]});
// hilos
reto('carrerafix','H',2,'Arregla la carrera','Dos hilos suman en el mismo contador y se pierden sumas. Protégelo con un mutex. Se prueba con 12 planificaciones distintas.',PT+IO+B`
int contador = 0;

void *sumar(void *arg) {
    for (int i = 0; i < 50; i++) contador++;
    return NULL;
}

int main(void) {
    pthread_t a, b;
    pthread_create(&a, NULL, sumar, NULL);
    pthread_create(&b, NULL, sumar, NULL);
    pthread_join(a, NULL);
    pthread_join(b, NULL);
    printf("%d\n", contador);
    return 0;
}`,PT+IO+B`
int contador = 0;
pthread_mutex_t m = PTHREAD_MUTEX_INITIALIZER;

void *sumar(void *arg) {
    for (int i = 0; i < 50; i++) {
        pthread_mutex_lock(&m);
        contador++;
        pthread_mutex_unlock(&m);
    }
    return NULL;
}

int main(void) {
    pthread_t a, b;
    pthread_create(&a, NULL, sumar, NULL);
    pthread_create(&b, NULL, sumar, NULL);
    pthread_join(a, NULL);
    pthread_join(b, NULL);
    printf("%d\n", contador);
    return 0;
}`,[{}],{runs:12,must:[[/pthread_create/,'Los dos hilos tienen que seguir existiendo.']]});
reto('sumapar','H',2,'Sumar un array con dos hilos','Cada hilo suma una mitad y deja el resultado en su estructura. Sin variables globales: así no hace falta mutex.',PT+IO+B`
typedef struct { const int *v; int n; long suma; } parte;

void *sumar(void *arg) {
    // convierte arg en parte * y rellena suma
    return NULL;
}

long suma_paralela(const int *v, int n) {
    // crea dos hilos, espéralos y junta los resultados
    return 0;
}`,PT+IO+B`
typedef struct { const int *v; int n; long suma; } parte;

void *sumar(void *arg) {
    parte *p = arg;
    p->suma = 0;
    for (int i = 0; i < p->n; i++) p->suma += p->v[i];
    return NULL;
}

long suma_paralela(const int *v, int n) {
    parte p[2] = {{v, n / 2, 0}, {v + n / 2, n - n / 2, 0}};
    pthread_t h[2];
    for (int i = 0; i < 2; i++) pthread_create(&h[i], NULL, sumar, &p[i]);
    for (int i = 0; i < 2; i++) pthread_join(h[i], NULL);
    return p[0].suma + p[1].suma;
}`,[M(B`int v[25];
for (int i = 0; i < 25; i++) v[i] = i * 3;
printf("%ld %ld\n", suma_paralela(v, 25), suma_paralela(v, 1));`)],{runs:8,must:[[/pthread_create/,'Usa pthread_create.']]});
reto('pingpong','H',3,'Ping, pong, por turnos','Dos hilos escriben alternándose: `ping pong ping pong…`, tres veces cada uno. Usa un mutex y una variable de condición, sin esperas activas.',PT+IO+B`
pthread_mutex_t m = PTHREAD_MUTEX_INITIALIZER;
pthread_cond_t cambio = PTHREAD_COND_INITIALIZER;
int turno = 0;  // 0: ping, 1: pong

void *jugar(void *arg) {
    int yo = *(int *)arg;
    for (int i = 0; i < 3; i++) {
        // espera tu turno
        printf("%s ", yo == 0 ? "ping" : "pong");
        // pasa el turno y avisa
    }
    return NULL;
}

int main(void) {
    pthread_t h[2];
    int id[2] = {0, 1};
    for (int i = 0; i < 2; i++) pthread_create(&h[i], NULL, jugar, &id[i]);
    for (int i = 0; i < 2; i++) pthread_join(h[i], NULL);
    return 0;
}`,PT+IO+B`
pthread_mutex_t m = PTHREAD_MUTEX_INITIALIZER;
pthread_cond_t cambio = PTHREAD_COND_INITIALIZER;
int turno = 0;  // 0: ping, 1: pong

void *jugar(void *arg) {
    int yo = *(int *)arg;
    for (int i = 0; i < 3; i++) {
        pthread_mutex_lock(&m);
        while (turno != yo) pthread_cond_wait(&cambio, &m);
        printf("%s ", yo == 0 ? "ping" : "pong");
        turno = 1 - yo;
        pthread_cond_signal(&cambio);
        pthread_mutex_unlock(&m);
    }
    return NULL;
}

int main(void) {
    pthread_t h[2];
    int id[2] = {0, 1};
    for (int i = 0; i < 2; i++) pthread_create(&h[i], NULL, jugar, &id[i]);
    for (int i = 0; i < 2; i++) pthread_join(h[i], NULL);
    return 0;
}`,[{}],{runs:15,must:[[/pthread_create/,'Usa los dos hilos.'],[/pthread_cond_wait/,'Usa pthread_cond_wait para esperar.']]});
reto('abrazo','H',3,'Rompe el interbloqueo','Con mala suerte, los dos hilos se bloquean para siempre. Corrígelo cambiando el orden de los cerrojos.',PT+IO+B`
pthread_mutex_t a = PTHREAD_MUTEX_INITIALIZER, b = PTHREAD_MUTEX_INITIALIZER;
int x = 10, y = 20;

void *uno(void *arg) {
    pthread_mutex_lock(&a);
    pthread_mutex_lock(&b);
    x--; y++;
    pthread_mutex_unlock(&b);
    pthread_mutex_unlock(&a);
    return NULL;
}

void *dos(void *arg) {
    pthread_mutex_lock(&b);
    pthread_mutex_lock(&a);
    y--; x++;
    pthread_mutex_unlock(&a);
    pthread_mutex_unlock(&b);
    return NULL;
}

int main(void) {
    pthread_t h1, h2;
    pthread_create(&h1, NULL, uno, NULL);
    pthread_create(&h2, NULL, dos, NULL);
    pthread_join(h1, NULL);
    pthread_join(h2, NULL);
    printf("%d %d\n", x, y);
    return 0;
}`,PT+IO+B`
pthread_mutex_t a = PTHREAD_MUTEX_INITIALIZER, b = PTHREAD_MUTEX_INITIALIZER;
int x = 10, y = 20;

void *uno(void *arg) {
    pthread_mutex_lock(&a);
    pthread_mutex_lock(&b);
    x--; y++;
    pthread_mutex_unlock(&b);
    pthread_mutex_unlock(&a);
    return NULL;
}

void *dos(void *arg) {
    pthread_mutex_lock(&a);  // mismo orden que en uno
    pthread_mutex_lock(&b);
    y--; x++;
    pthread_mutex_unlock(&b);
    pthread_mutex_unlock(&a);
    return NULL;
}

int main(void) {
    pthread_t h1, h2;
    pthread_create(&h1, NULL, uno, NULL);
    pthread_create(&h2, NULL, dos, NULL);
    pthread_join(h1, NULL);
    pthread_join(h2, NULL);
    printf("%d %d\n", x, y);
    return 0;
}`,[{}],{runs:25});
reto('colablo','H',4,'Cola bloqueante','Completa `meter` y `sacar`: si está llena, `meter` espera; si está vacía, espera `sacar`. Dos productores y dos consumidores la usarán a la vez.',PT+IO+B`
#define CAP 3
typedef struct {
    int d[CAP], ini, n;
    pthread_mutex_t m;
    pthread_cond_t hay, sitio;
} cola;

void iniciar(cola *c) {
    c->ini = c->n = 0;
    pthread_mutex_init(&c->m, NULL);
    pthread_cond_init(&c->hay, NULL);
    pthread_cond_init(&c->sitio, NULL);
}

void meter(cola *c, int x) {
    c->d[(c->ini + c->n++) % CAP] = x;
}

int sacar(cola *c) {
    int x = c->d[c->ini];
    c->ini = (c->ini + 1) % CAP;
    c->n--;
    return x;
}`,PT+IO+B`
#define CAP 3
typedef struct {
    int d[CAP], ini, n;
    pthread_mutex_t m;
    pthread_cond_t hay, sitio;
} cola;

void iniciar(cola *c) {
    c->ini = c->n = 0;
    pthread_mutex_init(&c->m, NULL);
    pthread_cond_init(&c->hay, NULL);
    pthread_cond_init(&c->sitio, NULL);
}

void meter(cola *c, int x) {
    pthread_mutex_lock(&c->m);
    while (c->n == CAP) pthread_cond_wait(&c->sitio, &c->m);
    c->d[(c->ini + c->n++) % CAP] = x;
    pthread_cond_signal(&c->hay);
    pthread_mutex_unlock(&c->m);
}

int sacar(cola *c) {
    pthread_mutex_lock(&c->m);
    while (c->n == 0) pthread_cond_wait(&c->hay, &c->m);
    int x = c->d[c->ini];
    c->ini = (c->ini + 1) % CAP;
    c->n--;
    pthread_cond_signal(&c->sitio);
    pthread_mutex_unlock(&c->m);
    return x;
}`,[{main:B`cola q;
long parcial[2];

void *produce(void *arg) {
    for (int i = 1; i <= 8; i++) meter(&q, i * *(int *)arg);
    return NULL;
}
void *consume(void *arg) {
    int id = *(int *)arg - 1;
    for (int i = 0; i < 8; i++) parcial[id] += sacar(&q);
    return NULL;
}
int main(void) {
    pthread_t h[4];
    int id[2] = {1, 2};
    iniciar(&q);
    for (int i = 0; i < 2; i++) {
        pthread_create(&h[i], NULL, produce, &id[i]);
        pthread_create(&h[i + 2], NULL, consume, &id[i]);
    }
    for (int i = 0; i < 4; i++) pthread_join(h[i], NULL);
    printf("%ld %d\n", parcial[0] + parcial[1], q.n);
    return 0;
}`}],{runs:12});
// forense
reto('le32','X',2,'Leer un número little endian','Devuelve el entero de 32 bits guardado en 4 bytes, con el menos significativo primero. Sin conversiones de puntero: así vale en cualquier máquina y con datos sin alinear.',
IO+'#include <stdint.h>\n'+B`
uint32_t leer32(const uint8_t *p) {
    // p[0] es el byte de menos peso
    return 0;
}`,IO+'#include <stdint.h>\n'+B`
uint32_t leer32(const uint8_t *p) {
    return (uint32_t)p[0] | (uint32_t)p[1] << 8 | (uint32_t)p[2] << 16 | (uint32_t)p[3] << 24;
}`,[M(B`uint8_t a[] = {0x44, 0x33, 0x22, 0x11, 0xFF, 0xFF, 0xFF};
printf("%x %x\n", leer32(a), leer32(a + 3));`)]);
reto('hallarborrados','X',3,'Contar archivos borrados','En `evidencia.img`, el directorio FAT empieza en el byte 4096. Cada entrada ocupa 32 bytes y la primera con byte 0 marca el final. Escribe cuántas entradas hay y cuántas están borradas (primer byte `0xE5`).',
IO+B`
int main(void) {
    unsigned char e[32];
    int total = 0, borrados = 0;
    // tu código
    printf("%d %d\n", total, borrados);
    return 0;
}`,IO+B`
int main(void) {
    unsigned char e[32];
    int total = 0, borrados = 0;
    FILE *f = fopen("evidencia.img", "rb");
    if (!f) return 1;
    fseek(f, 4096, SEEK_SET);
    while (fread(e, 1, 32, f) == 32 && e[0] != 0) {
        total++;
        if (e[0] == 0xE5) borrados++;
    }
    fclose(f);
    printf("%d %d\n", total, borrados);
    return 0;
}`,[{}],{files:()=>({'evidencia.img':evidencia()})});
reto('crc','X',4,'CRC-32','Calcula el CRC-32 que usan ZIP y PNG. Empieza en `0xFFFFFFFF`; para cada byte: haz XOR y repite 8 veces: desplaza a la derecha y, si el bit que sale era 1, haz XOR con `0xEDB88320`. Al final, invierte todos los bits.',
IO+'#include <stdint.h>\n'+B`
uint32_t crc32(const unsigned char *p, int n) {
    uint32_t c = 0xFFFFFFFFu;
    // tu código
    return c;
}`,IO+'#include <stdint.h>\n'+B`
uint32_t crc32(const unsigned char *p, int n) {
    uint32_t c = 0xFFFFFFFFu;
    for (int i = 0; i < n; i++) {
        c ^= p[i];
        for (int k = 0; k < 8; k++) c = c & 1 ? c >> 1 ^ 0xEDB88320u : c >> 1;
    }
    return ~c;
}`,[M(B`printf("%08x %08x\n", crc32((const unsigned char *)"123456789", 9), crc32((const unsigned char *)"", 0));`)]);
reto('fuerza','X',3,'Alertar de fuerza bruta','Lee líneas `resultado ip` hasta el final (resultado es OK o FALLO). Escribe cada IP que llegue a 3 fallos **seguidos**, en el momento en que ocurra y una sola vez. Un OK de esa IP reinicia su cuenta.',
IO+ST+B`
int main(void) {
    char res[8], ip[16];
    while (scanf("%7s %15s", res, ip) == 2) {
        // tu código
    }
    return 0;
}`,IO+ST+B`
int main(void) {
    char res[8], ip[16];
    struct { char ip[16]; int fallos, avisado; } t[50];
    int n = 0;
    while (scanf("%7s %15s", res, ip) == 2) {
        int i = 0;
        while (i < n && strcmp(t[i].ip, ip) != 0) i++;
        if (i == n) {
            if (n == 50) break;
            strcpy(t[n].ip, ip);
            t[n].fallos = t[n].avisado = 0;
            n++;
        }
        if (strcmp(res, "OK") == 0) t[i].fallos = 0;
        else if (++t[i].fallos == 3 && !t[i].avisado) {
            printf("%s\n", ip);
            t[i].avisado = 1;
        }
    }
    return 0;
}`,[{in:'FALLO 10.0.0.1\nFALLO 10.0.0.2\nFALLO 10.0.0.1\nOK 10.0.0.2\nFALLO 10.0.0.1\nFALLO 10.0.0.1\nFALLO 10.0.0.2\nFALLO 10.0.0.2\n'},{in:'FALLO 1.1.1.1\nFALLO 1.1.1.1\nOK 1.1.1.1\nFALLO 1.1.1.1\nFALLO 2.2.2.2\nFALLO 2.2.2.2\nFALLO 2.2.2.2\n'}]);
}
