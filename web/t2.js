// ───────── lecciones 4 a 8: arrays, punteros, structs, ficheros y estructuras de datos ─────────
{const R=String.raw,IO='#include <stdio.h>\n\n',SL='#include <stdio.h>\n#include <stdlib.h>\n\n',ST='#include <stdio.h>\n#include <string.h>\n\n';
lesson('arrays','A','Arrays','Muchas cajas iguales, pegadas una a la otra.',b=>{
b.easy('Dicho fácil','Un array es una fila de taquillas numeradas desde 0. El número dice **cuántas taquillas hay que saltarse** desde la primera: por eso la primera es la 0 y en una fila de 5 la última es la 4.');
b.c('Recorrer','Paso a paso: la celda que cambia se ilumina',IO+R`int main(void) {
    int v[5] = {4, 8, 15};       // el resto se rellena con 0
    int n = sizeof v / sizeof v[0];
    v[3] = 16;
    v[4] = v[3] + 7;
    int mayor = v[0];
    for (int i = 1; i < n; i++) {
        if (v[i] > mayor) mayor = v[i];
    }
    printf("Hay %d y el mayor es %d\n", n, mayor);
    return 0;
}`);
b.err('C no vigila el índice','`v[5]` compila y a veces hasta «funciona»: lee o pisa lo que haya al lado. Es el origen de miles de fallos de seguridad. Aquí el laboratorio te detiene; en tu ordenador hazlo tú compilando con `-fsanitize=address,undefined`.');
b.c('Un paso de más','Encuentra el índice culpable',IO+R`int main(void) {
    int v[4] = {1, 2, 3, 4}, suma = 0;
    for (int i = 0; i <= 4; i++) suma += v[i];
    printf("%d\n", suma);
    return 0;
}`);
b.p('Un array no se puede asignar (`a = b` no compila) ni comparar con `==` (compara direcciones). Se copia y se compara elemento a elemento, o con `memcpy` y `memcmp`.');
b.ex('04-arrays-y-cadenas/array_basico');b.ex('04-arrays-y-cadenas/ordenar_y_buscar');b.practice('indices','insercion');b.reto('invertir')});
bank('arrays',['En `int v[10];`, ¿qué índices son válidos?',['De 0 a 9','De 1 a 10','De 0 a 10','Cualquiera: C los ajusta'],'10 elementos contando desde 0.'],['¿Cuánto vale `v[2]` con `int v[5] = {7};`?',['0','7','Basura','No compila'],'Si das algún valor, los que faltan se ponen a 0.'],['¿Qué complejidad tiene la búsqueda binaria y qué exige?',['O(log n), con el array ordenado','O(n), con el array ordenado','O(1), siempre','O(log n), en cualquier orden'],'Sin orden, descartar la mitad no tiene sentido.']);

lesson('matrices','A','Matrices y caché','Dos dimensiones en una memoria que solo tiene una.',b=>{
b.p('`int m[3][4]` son 12 enteros seguidos: la fila 0, la fila 1 y la fila 2. `m[f][c]` está en la posición $f · 4 + c$. Por eso una función que recibe una matriz necesita el número de columnas: `void f(int m[][4], int filas)`.');
b.c('La matriz por dentro','Mira el orden en que se llena',IO+R`int main(void) {
    int m[3][4];
    for (int f = 0; f < 3; f++)
        for (int c = 0; c < 4; c++)
            m[f][c] = 10 * f + c;
    int *p = &m[0][0];
    printf("%d y %d son el mismo\n", m[2][1], p[2 * 4 + 1]);
    return 0;
}`);
b.h('El orden importa, y mucho');b.easy('Dicho fácil','El procesador no trae un dato suelto de la memoria: trae una bandeja con 64 bytes seguidos (la línea de caché). Si recorres por filas, aprovechas la bandeja entera. Por columnas, pides una bandeja nueva para cada dato.');
b.sim('Aciertos y fallos de caché','Compara los dos recorridos',J.cache());b.p('El mismo cálculo, con los dos bucles cambiados de sitio, puede ir de 5 a 20 veces más lento con matrices grandes.');
b.ex('04-arrays-y-cadenas/matriz');b.practice('matpos');b.reto('matmul')});
bank('matrices',['En `int m[5][8]`, ¿cuántos enteros hay entre `m[0][0]` y `m[2][3]`?',['19','13','23','10'],'2 filas completas de 8 y 3 más: 2 · 8 + 3 = 19.'],['¿Qué recorrido es más rápido en C?',['Por filas: el bucle de columnas dentro','Por columnas: el de filas dentro','Da igual','En diagonal'],'Las filas están seguidas en memoria.'],['¿Cómo se declara una función que recibe `int m[3][4]`?',['`void f(int m[][4], int filas)`','`void f(int m[][])`','`void f(int **m)`','`void f(int m[3][])`'],'Hace falta el número de columnas para calcular la posición. `int **` es otra cosa: un array de punteros.']);

lesson('cadenas','A','Cadenas de texto','En C no existe el tipo texto: hay arrays de char que acaban en cero.',b=>{
b.easy('Dicho fácil','C no guarda cuánto mide un texto. Escribe las letras y pone al final una señal de stop: el byte 0, `\\0`. Quien lee sigue hasta encontrarla. Si falta, sigue leyendo memoria ajena.');
b.c('Mira el \\0','Cada letra es una celda',ST+R`int main(void) {
    char a[] = "hola";        // 5 bytes: 4 letras y el \0
    char b[10] = "sol";
    const char *c = "mar";    // apunta a un texto de solo lectura
    printf("%zu letras, %zu bytes\n", strlen(a), sizeof a);
    a[0] = 'c';
    b[1] = '\0';              // corta el texto aquí
    printf("%s %s %s\n", a, b, c);
    return 0;
}`);
b.table(['Función de `string.h`','Qué hace','Cuidado'],[['`strlen(s)`','Cuenta hasta el `\\0`','Recorre todo: no la pongas en la condición de un bucle'],['`strcmp(a, b)`','0 si son iguales','`if (strcmp(a, b))` significa «si son distintos»'],['`strcpy(d, s)`','Copia con el `\\0`','No sabe cuánto cabe en d'],['`strcat(d, s)`','Añade al final','d debe tener ya un texto válido'],['`strchr`, `strstr`','Buscan una letra o un texto','Devuelven NULL si no está'],['`snprintf(d, tam, …)`','Escribe con formato y sin pasarse','La mejor opción para copiar y unir']]);
b.err('Comparar con ==','`if (clave == "hola")` compara dos direcciones de memoria, no los textos. Usa `strcmp(clave, "hola") == 0`.');
b.ex('04-arrays-y-cadenas/comparar_textos');b.ex('04-arrays-y-cadenas/longitud');b.ex('04-arrays-y-cadenas/concatenar');b.ex('04-arrays-y-cadenas/concatenar_varias');b.practice('strlenof');b.reto('mistrlen','palindromo')});
bank('cadenas',['¿Cuántos bytes ocupa `char s[] = "gato";`?',['5','4','8','Depende'],'4 letras y el `\\0`.'],['¿Qué devuelve `strcmp("ana", "ana")`?',['0','1','-1','true'],'0 quiere decir «ninguna diferencia».'],['¿Qué pasa con `char *s = "hola"; s[0] = \'H\';`?',['El programa cae: es memoria de solo lectura','Queda "Hola"','No compila nunca','Cambia solo la copia'],'Usa `char s[] = "hola";` para tener una copia tuya.'],['`char d[4]; strcpy(d, "hola");`',['Escribe un byte fuera del array','Cabe justo','Copia solo "hol"','No compila'],'Necesita 5 bytes.']);

lesson('desbordar','A','Desbordamiento de búfer','El fallo de seguridad más famoso de C, visto por dentro.',b=>{
b.p('Si copias un texto más largo que el array, los bytes de más caen encima de lo que haya al lado: otra variable, o la dirección a la que la función debe volver. El gusano Morris (1988) y muchos posteriores entraron así.');
b.sim('Escribe un nombre demasiado largo','Mira qué bytes se pisan con cada función',J.desborda());
b.c('Una clave que se salta sola','Escribe un texto de 9 a 11 letras: los bytes de más caen en admin. Después cambia scanf para que no pueda pasar',ST+R`int main(void) {
    struct {
        char clave[8];
        int admin;
    } u = {"", 0};
    printf("Clave: ");
    scanf("%s", u.clave);
    if (strcmp(u.clave, "s3creta") == 0) u.admin = 1;
    puts(u.admin ? "Eres administrador" : "Acceso normal");
    return 0;
}`,{stdin:''});
b.key('Defensas, en orden','- Limita siempre: `scanf("%7s", …)`, `fgets`, `snprintf`.\n- Compila con `-Wall -Wextra -fsanitize=address` mientras desarrollas.\n- El sistema pone más barreras (canarios, memoria no ejecutable, direcciones al azar), pero son el cinturón, no los frenos.');
b.err('No uses strncpy como solución','`strncpy(d, s, n)` **no pone el `\\0`** si el texto no cabe. `snprintf(d, sizeof d, "%s", s)` sí lo pone siempre.');
b.ex('04-arrays-y-cadenas/copiar');b.ex('04-arrays-y-cadenas/copiar_a_medida');b.ex('04-arrays-y-cadenas/comprobar_clave')});
bank('desbordar',['¿Cuál de estas nunca se pasa del destino y siempre pone el `\\0`?',['`snprintf(d, sizeof d, "%s", s)`','`strncpy(d, s, sizeof d)`','`strcpy(d, s)`','`strcat(d, s)`'],'`strncpy` no termina el texto cuando llena el destino.'],['¿Por qué pisar la dirección de retorno es tan grave?',['Quien ataca puede decidir a dónde salta el programa','Porque el programa va más lento','Porque se pierde un dato','Porque cambia el tipo de la función'],'La función «vuelve» a donde diga ese número.'],['`printf(texto_del_usuario)` es peligroso porque…',['El usuario puede meter `%x` o `%n` y leer o escribir memoria','Solo imprime una línea','No admite tildes','Es más lento que puts'],'Escribe siempre `printf("%s", texto)`.']);

lesson('textos','A','Trabajar con texto','Trocear, transformar y el asunto de las tildes.',b=>{
b.p('Un `char` es un número, así que se puede operar con él: `c - \'0\'` convierte el dígito en su valor y `c >= \'a\' && c <= \'z\'` pregunta si es minúscula. `ctype.h` trae `isalpha`, `isdigit`, `isspace`, `toupper` y `tolower`.');
b.ex('04-arrays-y-cadenas/mayusculas_y_reves');b.ex('04-arrays-y-cadenas/analizar_tweet');b.ex('04-arrays-y-cadenas/trocear');
b.h('Letras y bytes');b.easy('Dicho fácil','En UTF-8 las letras inglesas ocupan un byte, la ñ y las vocales con tilde dos, y un emoji cuatro. `strlen("año")` es 4. Para contar letras hay que saltarse los bytes de continuación, que empiezan por los bits 10.');
b.ex('04-arrays-y-cadenas/utf8');
b.h('De texto a número');b.p('`atoi("12x")` da 12 y `atoi("hola")` da 0, sin avisar. `strtol(s, &fin, 10)` te dice en `fin` dónde paró, y así puedes detectar errores. En base 16 lee hexadecimal.');
b.c('strtol bien usado','Prueba con otros textos',SL+R`int main(void) {
    const char *t[] = {"42", "12x", "hola", "-7"};
    for (int i = 0; i < 4; i++) {
        char *fin;
        long n = strtol(t[i], &fin, 10);
        if (fin == t[i] || *fin != '\0') printf("«%s» no es un número entero\n", t[i]);
        else printf("%ld\n", n);
    }
    printf("%ld\n", strtol("ff", NULL, 16));
    return 0;
}`);b.practice('chars');b.reto('cesar')});
bank('textos',['`\'7\' - \'0\'` vale…',['7','70','55','0'],'Los dígitos van seguidos en la tabla: 55 − 48.'],['¿Qué le hace `strtok` al texto original?',['Escribe `\\0` sobre los separadores','Nada','Lo copia','Lo libera'],'Si lo necesitas intacto, trabaja sobre una copia.'],['`strlen("ñu")` en UTF-8 es…',['3','2','4','1'],'La ñ ocupa dos bytes.']);

// ── punteros
lesson('punteros','P','Punteros','Una variable que guarda dónde está otra. Ya está: es eso.',b=>{
b.easy('Dicho fácil','La memoria es una calle larguísima y cada byte tiene su número de portal. Un puntero es un papel con un número de portal escrito. `&x` pregunta «¿en qué portal vive x?». `*p` significa «ve al portal que pone en el papel y abre la puerta».');
b.c('Sigue la flecha','Paso a paso: mira a qué caja apunta p en cada momento',IO+R`int main(void) {
    int a = 10, b = 20;
    int *p = &a;     // p guarda la dirección de a
    *p = 11;         // cambia a
    p = &b;          // ahora apunta a b
    *p = *p + 5;     // cambia b
    int *q = p;      // dos punteros a la misma caja
    *q = 0;
    printf("a = %d, b = %d, *p = %d\n", a, b, *p);
    return 0;
}`);
b.table(['Escribes','Se lee'],[['`int *p;`','p es un puntero a int'],['`p = &x;`','p apunta a x (cambias el papel)'],['`*p = 5;`','donde apunta p, pon un 5 (cambias la caja)'],['`p == q`','¿apuntan al mismo sitio?'],['`*p == *q`','¿vale lo mismo lo que hay en los dos sitios?'],['`p = NULL;`','p no apunta a nada, a propósito']]);
b.err('Los tres punteros malos','- **Sin inicializar**: apunta a cualquier parte.\n- **NULL**: seguirlo hace caer el programa. Compruébalo antes: `if (p)`.\n- **Colgante**: apuntaba a algo que ya no existe.');
b.c('Sigue un NULL','Así se ve un segmentation fault, con explicación',IO+R`int main(void) {
    int *p = NULL;
    printf("Voy a mirar dónde apunta p\n");
    printf("%d\n", *p);
    return 0;
}`);
b.ex('05-punteros-y-memoria/primer_puntero');b.practice('punteros')});
bank('punteros',['¿Qué imprime?',['`7 7`','`5 7`','`7 5`','Dos direcciones'],'`q` y `p` apuntan a la misma caja, que es x.',R`int x = 5, *p = &x, *q = p;
*q = 7;
printf("%d %d", x, *p);`],['En `int *a, b;`, ¿de qué tipo es b?',['int','int *','int **','No compila'],'El asterisco se pega a cada nombre, no al tipo.'],['`int *p; *p = 3;`',['Escribe en un lugar cualquiera: comportamiento indefinido','Crea un int y le pone 3','Pone p a 3','No hace nada'],'p no apunta a ningún sitio válido todavía.']);

lesson('aritmetica','P','Punteros y arrays','Por qué `v[i]` y `*(v + i)` son exactamente lo mismo.',b=>{
b.p('Sumar 1 a un puntero avanza **un elemento**, no un byte. Con `int *p`, `p + 1` está 4 bytes más allá. Restar dos punteros del mismo array da cuántos elementos los separan.');
b.c('Recorrer con un puntero','Mira cómo la flecha avanza',IO+R`int main(void) {
    int v[] = {5, 10, 15, 20};
    int *fin = v + 4;            // justo detrás del último: se puede calcular, no leer
    int suma = 0;
    for (int *p = v; p < fin; p++) suma += *p;
    int *q = &v[3];
    printf("suma %d, separación %td, q[-1] = %d\n", suma, q - v, q[-1]);
    return 0;
}`);
b.key('Array y puntero no son lo mismo','`int v[4]` son 16 bytes de datos. `int *p` son 8 bytes que guardan una dirección. En casi todas las expresiones `v` se convierte en `&v[0]`, pero `sizeof v` es 16 y `v = otro` no compila.');
b.h('Textos con punteros');b.p('El bucle más famoso de C copia un texto entero. Copia, avanza los dos punteros y para cuando lo copiado es `\\0`:');b.code('while ((*d++ = *s++)) { }');
b.ex('05-punteros-y-memoria/aritmetica');b.practice('aritpunt')});
bank('aritmetica',['`double v[4]; double *p = v + 2;` ¿A cuántos bytes de v está p?',['16','2','8','24'],'2 elementos de 8 bytes.'],['¿Qué imprime?',['`30`','`20`','`11`','`40`'],'`*(p + 1)` es el siguiente a donde apunta p.',R`int v[] = {10, 20, 30, 40};
int *p = v + 1;
printf("%d", *(p + 1));`],['`*p++` hace…',['Entrega *p y después avanza p','Suma 1 a *p','Avanza p y entrega el nuevo','No compila'],'Para sumar 1 a lo apuntado: `(*p)++`.']);

lesson('malloc','P','Memoria dinámica','Pedir memoria cuando ya está el programa en marcha, y devolverla.',b=>{
b.easy('Dicho fácil','La **pila** es tu mesa: rápida, pequeña y se recoge sola. El **montón** es un almacén: pides una caja del tamaño que quieras con `malloc`, te dan el número de la caja y es tuya hasta que la devuelvas con `free`. Si pierdes el número sin devolverla, la caja queda ocupada para siempre: es una **fuga**.');
b.c('Pedir, usar, devolver','Mira el bloque aparecer en el montón. Después borra el free y ejecuta',SL+R`int main(void) {
    int n = 5;
    int *v = malloc(n * sizeof *v);
    if (v == NULL) return 1;
    for (int i = 0; i < n; i++) v[i] = i * i;

    int *mas = realloc(v, 8 * sizeof *v);   // puede moverlo de sitio
    if (mas == NULL) {
        free(v);
        return 1;
    }
    v = mas;
    for (int i = n; i < 8; i++) v[i] = -1;
    printf("%d %d\n", v[4], v[7]);
    free(v);
    v = NULL;
    return 0;
}`);
b.table(['Función','Qué da'],[['`malloc(bytes)`','Memoria sin inicializar, o NULL'],['`calloc(n, tam)`','Memoria a cero, y comprueba que n · tam no se desborde'],['`realloc(p, bytes)`','Cambia el tamaño conservando el contenido; puede mover el bloque'],['`free(p)`','Devuelve el bloque. `free(NULL)` no hace nada']]);
b.key('La costumbre buena','`int *v = malloc(n * sizeof *v);` Con `sizeof *v` en vez de `sizeof(int)`, si cambias el tipo no tienes que tocar nada más.');
b.ex('05-punteros-y-memoria/malloc_basico');b.ex('05-punteros-y-memoria/vector_dinamico');b.reto('duplica','filtrar')});
bank('malloc',['¿Qué hay dentro de lo que devuelve `malloc`?',['Lo que hubiera antes: hay que inicializarlo','Ceros','Unos','NULL en cada posición'],'Para tener ceros, `calloc`.'],['¿Por qué no se escribe `v = realloc(v, n)` directamente?',['Si falla devuelve NULL y pierdes el bloque original','Porque no compila','Porque realloc libera v siempre','Porque va más lento'],'Guárdalo en otra variable, compruébalo y luego asigna.'],['¿Cuándo es mejor el montón que la pila?',['Cuando el tamaño se sabe al ejecutar o el dato debe sobrevivir a la función','Siempre','Para un int suelto','Cuando quieres más velocidad'],'La pila es más rápida, pero pequeña y temporal.']);

lesson('errores','P','Errores de memoria','Los cinco clásicos, provocados a propósito para que los reconozcas.',b=>{
b.p('Son la causa de la mayoría de caídas y de fallos de seguridad en programas escritos en C. En tu ordenador se cazan con `gcc -g -fsanitize=address,undefined` o con `valgrind ./programa`.');
b.c('1. Usar después de liberar','',SL+R`int main(void) {
    int *p = malloc(sizeof *p);
    *p = 7;
    free(p);
    printf("%d\n", *p);
    return 0;
}`);
b.c('2. Liberar dos veces','',SL+R`int main(void) {
    int *a = malloc(8), *b = a;
    free(a);
    free(b);
    return 0;
}`);
b.c('3. Salirse del bloque','Reserva 5 bytes. ¿Cuántos hacen falta?',R`#include <stdlib.h>
#include <string.h>

int main(void) {
    char *s = malloc(5);
    strcpy(s, "adiós");
    free(s);
    return 0;
}`);
b.c('4. Fuga','El programa funciona, pero nunca devuelve la memoria',SL+R`int main(void) {
    for (int i = 0; i < 4; i++) {
        char *linea = malloc(100);
        linea[0] = 'a' + i;
        putchar(linea[0]);
    }
    putchar('\n');
    return 0;
}`);
b.c('5. free de algo que no es de malloc','',SL+R`int main(void) {
    int v[3] = {1, 2, 3};
    free(v);
    printf("%d\n", v[0]);
    return 0;
}`);
b.key('Tres reglas que los evitan casi todos','- Cada `malloc` tiene **un dueño**, que hace **un** `free`.\n- Tras liberar, pon el puntero a `NULL`.\n- Libera en orden inverso: primero lo de dentro, al final el contenedor.');b.practice('memoria');b.reto('fugas')});
bank('errores',['¿Qué error hay?',['Fuga: se pierde el primer bloque','Doble free','Uso tras liberar','Ninguno'],'Al reasignar p nadie conserva la dirección del primer bloque.',R`int *p = malloc(40);
p = malloc(80);
free(p);`],['¿Qué herramienta te dice la línea exacta de un desbordamiento en el montón?',['AddressSanitizer (`-fsanitize=address`)','`-O2`','`make`','`strip`'],'También valgrind, sin recompilar pero más lento.'],['`free(p); if (p) *p = 1;`',['Sigue siendo un error: free no pone p a NULL','Es seguro','No compila','Libera dos veces'],'free recibe una copia del puntero y no puede cambiarlo.']);

lesson('monton','P','Cómo funciona malloc por dentro','Un juego de encajar piezas, y dos maneras de hacerlo mejor.',b=>{
b.p('`malloc` lleva una lista de huecos. Cuando pides, busca uno donde quepas y lo parte. Cuando liberas, junta los huecos vecinos. El problema es la **fragmentación**: puede haber sitio de sobra en total, pero repartido en trocitos.');
b.sim('Haz tú de malloc','Atiende peticiones con distintas políticas y mira cuándo falla',J.monton());
b.h('Arena');b.p('Si miles de objetos nacen y mueren a la vez (un nivel de un juego, una petición web, un compilador), pide un bloque grande y reparte avanzando un índice. Liberar todo es poner el índice a 0.');b.ex('05-punteros-y-memoria/arena')});
bank('monton',['Hay 100 bytes libres en total y `malloc(60)` falla. ¿Por qué?',['Fragmentación: ningún hueco seguido llega a 60','malloc está roto','Hace falta calloc','60 no es múltiplo de 8'],'Los huecos tienen que ser contiguos.'],['¿Cuánto cuesta reservar en una arena?',['Sumar un número a un índice','Recorrer la lista de huecos','Una llamada al sistema','Ordenar los bloques'],'Por eso es tan rápida.'],['`free(p)` sabe cuántos bytes liberar porque…',['malloc guarda el tamaño junto al bloque','Se lo pasa el compilador','Mira sizeof *p','Busca el \\0'],'Suele estar en una cabecera justo antes de p. Si la pisas, corrompes el montón.']);

lesson('dobles','P','Punteros a punteros, const y void','Leer cualquier declaración y escribir código que vale para todo.',b=>{
b.h('Doble puntero');b.p('Para que una función cambie tu `int`, le pasas `int *`. Para que cambie tu `int *`, le pasas `int **`. Es la misma regla, un piso más arriba.');
b.c('Quién apunta a quién','Dos flechas encadenadas',SL+R`void crear(int **donde, int valor) {
    *donde = malloc(sizeof **donde);
    if (*donde) **donde = valor;
}

int main(void) {
    int *p = NULL;
    crear(&p, 42);
    printf("%d\n", *p);
    free(p);
    return 0;
}`);
b.ex('05-punteros-y-memoria/doble_puntero');b.ex('05-punteros-y-memoria/matriz_dinamica');
b.h('const, leído de derecha a izquierda');b.table(['Declaración','Se lee','Qué no puedes'],[['`const int *p`','p es un puntero a un int constante','`*p = 1`'],['`int *const p`','p es un puntero constante a int','`p = otro`'],['`const int *const p`','las dos cosas','ninguna de las dos']]);
b.p('Pon `const` en todo parámetro puntero que no vayas a modificar. Es una promesa que el compilador vigila y que ahorra leer la función entera.');b.ex('05-punteros-y-memoria/const_y_punteros');
b.h('void *: cualquier cosa');b.p('Un `void *` guarda una dirección sin decir de qué. Es lo que devuelve `malloc` y lo que usa `qsort`. No se puede seguir ni avanzar sin convertirlo antes.');b.ex('05-punteros-y-memoria/generico_void');b.practice('declara')});
bank('dobles',['¿Qué compila?',['`const int *p = &x; p = &y;`','`const int *p = &x; *p = 3;`','`int *const p = &x; p = &y;`','`const int c = 1; c = 2;`'],'Con `const int *` lo constante es lo apuntado; el puntero puede cambiar.'],['¿Para qué necesita `lista_insertar(nodo **l, int v)` un doble puntero?',['Para poder cambiar el puntero a la cabeza de quien llama','Para ir más rápido','Para liberar la lista','Porque hay dos listas'],'Si insertas al principio, la cabeza cambia.'],['¿Qué declara `char *argv[]` como parámetro?',['Un puntero a punteros a char: `char **argv`','Un puntero a un array de char','Un array de char','Un char'],'Cada elemento es un texto.']);

lesson('punteroafuncion','P','Punteros a función','Guardar en una variable qué función hay que llamar.',b=>{
b.easy('Dicho fácil','Las funciones también viven en una dirección. Guardarla en una variable es como apuntar el teléfono de alguien: `qsort` sabe ordenar, pero no sabe qué significa «menor» en tu caso, así que te pide un teléfono al que llamar para preguntarlo.');
b.c('Cambia de función en marcha','`op` cambia de valor y con él el resultado',IO+R`int sumar(int a, int b) { return a + b; }
int multiplicar(int a, int b) { return a * b; }

int plegar(const int *v, int n, int inicial, int (*f)(int, int)) {
    int r = inicial;
    for (int i = 0; i < n; i++) r = f(r, v[i]);
    return r;
}

int main(void) {
    int v[] = {1, 2, 3, 4};
    printf("%d\n", plegar(v, 4, 0, sumar));
    printf("%d\n", plegar(v, 4, 1, multiplicar));
    return 0;
}`);
b.p('`int (*f)(int, int)` es un puntero a función. Los paréntesis son imprescindibles: `int *f(int, int)` es una función que devuelve un puntero. Con `typedef int (*operacion)(int, int);` se lee mucho mejor.');
b.p('- **Tablas de funciones** en lugar de un `switch` enorme.','- **Callbacks**: `qsort`, `pthread_create`, `signal`, `atexit`.','- **Polimorfismo a mano**: un struct con punteros a función. Es lo que C++ hará por ti con `virtual`.');
b.ex('03-funciones/punteros_a_funcion');b.reto('ranking')});
bank('punteroafuncion',['¿Qué declara `void (*f)(int)`?',['Un puntero a una función que recibe int y no devuelve nada','Una función que devuelve void *','Un array de funciones','Un puntero a int'],'El asterisco va entre paréntesis con el nombre.'],['La función de comparación de qsort devuelve…',['Negativo, 0 o positivo','true o false','El menor de los dos','La posición'],'Negativo si el primero va antes.'],['¿Por qué `return a - b;` es mala comparación?',['La resta puede desbordar','Es más lenta','qsort necesita char','Ordena al revés'],'Con INT_MIN y 1 el resultado cambia de signo. Usa `(a > b) - (a < b)`.']);

// ── structs
lesson('structs','S','Structs','Agrupar datos que van juntos y darles nombre.',b=>{
b.easy('Dicho fácil','Un struct es una ficha: nombre, edad y nota en la misma cartulina. En lugar de llevar tres variables sueltas, llevas una ficha.');
b.c('Fichas','Fíjate en que b es una copia completa',IO+R`typedef struct {
    char nombre[8];
    int edad;
    double nota;
} alumno;

void cumplir(alumno *a) {
    a->edad++;               // lo mismo que (*a).edad++
}

int main(void) {
    alumno a = {"Ana", 20, 8.5};
    alumno b = a;            // copia todos los campos
    b.nombre[0] = 'E';
    cumplir(&b);
    printf("%s %d, %s %d\n", a.nombre, a.edad, b.nombre, b.edad);
    alumno c = {.nota = 5.0, .edad = 30};   // campos por su nombre
    printf("[%s] %.1f\n", c.nombre, c.nota);
    return 0;
}`);
b.p('- `.` si tienes el struct, `->` si tienes un puntero a él.','- Pasar un struct grande por valor copia todo. Pasa `const alumno *`.','- No se comparan con `==`: compara campo a campo.');
b.err('Copia superficial','Si un campo es un puntero, `b = a` copia la dirección, no lo apuntado. Los dos comparten el mismo bloque: si uno lo libera, el otro queda colgando.');
b.ex('06-structs-y-tipos/struct_basico');b.ex('06-structs-y-tipos/agenda');b.reto('fechas')});
bank('structs',['`p` es `alumno *`. ¿Cómo accedes a la edad?',['`p->edad`','`p.edad`','`*p.edad`','`&p.edad`'],'`*p.edad` se lee como `*(p.edad)`, que no vale.'],['Tras `b = a` con dos structs del mismo tipo…',['b es una copia independiente de los campos','b y a son la misma variable','Solo se copia el primer campo','No compila'],'Los campos puntero siguen apuntando a lo mismo.'],['¿Por qué un nodo se declara `struct nodo { int v; struct nodo *sig; };` y no con `struct nodo sig`?',['Un struct que se contiene a sí mismo tendría tamaño infinito','Es por velocidad','Por costumbre','Porque sig es NULL'],'Un puntero ocupa siempre 8 bytes.']);

lesson('relleno','S','Alineación y relleno','Por qué un struct ocupa más que la suma de sus campos.',b=>{
b.p('El procesador lee mejor un `int` en una dirección múltiplo de 4 y un `double` en múltiplo de 8. El compilador mete bytes vacíos para conseguirlo, y también al final para que en un array todos queden alineados.');
b.sim('Ordena los campos','Consigue el tamaño mínimo',J.relleno());
b.key('Regla','Pon los campos de mayor a menor tamaño. Con millones de elementos, se nota en memoria y en caché.');
b.err('Escribir un struct directo a disco o a la red','El relleno y el orden de bytes cambian entre máquinas y compiladores. Para un formato de archivo, escribe campo a campo con tamaños fijos. Y no compares structs con `memcmp`: el relleno tiene basura.');
b.ex('06-structs-y-tipos/relleno');b.practice('padding')});
bank('relleno',['¿Cuánto ocupa `struct { char a; int b; char c; }`?',['12','6','8','9'],'1 + 3 de relleno + 4 + 1 + 3 al final.'],['¿Y `struct { int b; char a; char c; }`?',['8','6','12','5'],'4 + 1 + 1 + 2 al final.'],['¿Por qué hay relleno al final?',['Para que en un array el siguiente elemento quede alineado','Por si añades campos','Para el \\0','Por seguridad'],'El tamaño es siempre múltiplo de la alineación más exigente.']);

lesson('uniones','S','union y orden de los bytes','Mirar los mismos bytes con otros ojos. Básico para forense.',b=>{
b.p('En una `union` todos los campos ocupan **el mismo sitio**. Escribes uno y puedes leer los bytes con otro.');
b.c('El orden de los bytes','La memoria guarda primero el byte de menos peso',R`#include <stdint.h>
#include <stdio.h>

typedef union {
    uint32_t n;
    uint8_t b[4];
    float f;
} vista;

int main(void) {
    vista v;
    v.n = 0x11223344;
    printf("%02x %02x %02x %02x\n", v.b[0], v.b[1], v.b[2], v.b[3]);
    v.f = 1.0f;
    printf("1.0 en bits: %08x\n", v.n);
    return 0;
}`);
b.easy('Little endian y big endian','El número mil doscientos treinta y cuatro se escribe 1234: primero lo importante. Eso es **big endian**, y es lo que usan los protocolos de red. Los procesadores de PC y móvil guardan primero lo pequeño: **little endian**. En un volcado, el tamaño 700 (`0x02BC`) aparece como `BC 02`.');
b.ex('06-structs-y-tipos/union_y_bytes');b.ex('06-structs-y-tipos/campos_de_bits');b.practice('endian');b.reto('le32')});
bank('uniones',['En un volcado little endian ves `10 27 00 00`. ¿Qué número es?',['10000','270 millones','4135','1027'],'Se leen al revés: 0x00002710 = 10000.'],['¿Cuánto ocupa `union { char c[5]; int i; }`?',['8','5','9','4'],'Lo del mayor (5), redondeado a múltiplo de 4.'],['¿Por qué montar un entero con desplazamientos en vez de `*(uint32_t *)p`?',['Funciona en cualquier máquina y con datos sin alinear','Es más corto','El otro no compila nunca','Evita usar memoria'],'La conversión directa rompe las reglas de alineación y de alias.']);

lesson('enumeraciones','S','enum y máquinas de estados','Darles nombre a los números y ordenar programas complicados.',b=>{
b.p('`enum { ROJO, VERDE, AMBAR }` crea las constantes 0, 1 y 2. Con `-Wall`, el compilador avisa si a un `switch` le falta uno.');
b.easy('Máquina de estados','Un torno del metro está cerrado o abierto. Si está cerrado y pasas el billete, se abre. Si está abierto y empujas, se cierra. Estado, suceso, estado siguiente. Así se programan semáforos, protocolos de red y analizadores de texto.');
b.c('Contar palabras con dos estados','Estamos dentro o fuera de una palabra',R`#include <ctype.h>
#include <stdio.h>

typedef enum { FUERA, DENTRO } estado;

int main(void) {
    const char *t = "  la vida   es sueño ";
    estado e = FUERA;
    int palabras = 0;
    for (; *t; t++) {
        switch (e) {
            case FUERA:
                if (!isspace((unsigned char)*t)) {
                    palabras++;
                    e = DENTRO;
                }
                break;
            case DENTRO:
                if (isspace((unsigned char)*t)) e = FUERA;
                break;
        }
    }
    printf("%d palabras\n", palabras);
    return 0;
}`);b.ex('06-structs-y-tipos/enum_estados')});
bank('enumeraciones',['`enum { A, B = 5, C };` ¿Cuánto vale C?',['6','2','1','5'],'Sigue contando desde el último.'],['¿Qué ventaja da un enum frente a `#define`?',['El depurador muestra nombres y -Wall avisa de casos olvidados','Es más rápido','Ocupa menos','Permite decimales'],'Y los valores se numeran solos.'],['Necesitas combinar permisos con `|`. ¿Qué valores les das?',['1, 2, 4, 8…','1, 2, 3, 4…','0, 1, 2, 3…','10, 20, 30…'],'Cada uno, un bit distinto.']);

// ── ficheros
lesson('ficheros','I','Archivos de texto','Abrir, comprobar, leer y cerrar. Siempre en ese orden.',b=>{
b.table(['Modo','Qué hace','Si no existe','Si existe'],[['`"r"`','Leer','Falla: NULL','Lee desde el principio'],['`"w"`','Escribir','Lo crea','**Lo vacía**'],['`"a"`','Añadir al final','Lo crea','Conserva y añade'],['`"r+"`','Leer y escribir','Falla','Conserva'],['`"rb"`, `"wb"`','Binario','','En Windows evita que cambie los `\\n`']]);
b.c('Escribir y volver a leer','El archivo vive en un disco simulado',IO+R`int main(void) {
    FILE *f = fopen("notas.txt", "w");
    if (!f) {
        perror("notas.txt");
        return 1;
    }
    fprintf(f, "Ana 8.5\nLuis 6.0\nEva 9.2\n");
    fclose(f);

    f = fopen("notas.txt", "r");
    if (!f) return 1;
    char nombre[20];
    double nota, suma = 0;
    int n = 0;
    while (fscanf(f, "%19s %lf", nombre, &nota) == 2) {
        printf("%-5s %.1f\n", nombre, nota);
        suma += nota;
        n++;
    }
    fclose(f);
    printf("Media: %.2f\n", suma / n);
    return 0;
}`);
b.err('while (!feof(f))','`feof` solo se entera **después** de que una lectura falle, así que ese bucle procesa la última línea dos veces. Usa el resultado de la lectura como condición: `while (fgets(l, sizeof l, f))`.');
b.err('fgetc devuelve int','`int c`, no `char c`. EOF es −1 y tiene que distinguirse del byte 255.');
b.ex('07-ficheros-y-terminal/leer_archivo');b.ex('07-ficheros-y-terminal/existe_archivo');b.ex('07-ficheros-y-terminal/anadir_texto');b.ex('07-ficheros-y-terminal/escribir_por_caracter');b.ex('07-ficheros-y-terminal/contar_as');b.practice('modos','fichcod');b.reto('contarlineas')});
bank('ficheros',['Abres con `"w"` un archivo que ya tenía datos. ¿Qué pasa?',['Se borra su contenido','Se añade al final','fopen devuelve NULL','Pregunta antes'],'Para conservarlo, `"a"` o `"r+"`.'],['¿Por qué puede faltar texto en el archivo si el programa cae?',['Estaba en el búfer: no se llegó a hacer fflush ni fclose','fprintf es asíncrono','El disco es lento','Falta el \\0'],'Los datos se guardan en memoria y se escriben en bloques.'],['¿Qué comprobación nunca debe faltar?',['Que fopen no haya devuelto NULL','Que el archivo tenga nombre','Que sizeof(FILE) sea 8','Que el disco esté lleno'],'Con `perror` sabrás el motivo.']);

lesson('binarios','I','Archivos binarios y CSV','Guardar los bytes tal cual y saltar directo a lo que buscas.',b=>{
b.p('`fwrite(dir, tam, cuántos, f)` copia memoria a disco, y `fread` al revés. Los dos devuelven cuántos elementos completos han movido: compruébalo.');b.p('`fseek(f, desplazamiento, desde)` mueve la posición (`SEEK_SET` principio, `SEEK_CUR` aquí, `SEEK_END` final) y `ftell` dice dónde estás. Si todos los registros miden igual, el número i está en i · tamaño: acceso directo, sin leer lo anterior.');
b.ex('07-ficheros-y-terminal/binario');b.ex('07-ficheros-y-terminal/csv');b.reto('registros')});
bank('binarios',['¿Cómo averiguas el tamaño de un archivo abierto en binario?',['`fseek` a SEEK_END y `ftell`','`sizeof f`','`strlen(f)`','`fread(f)`'],'Y luego `rewind` para volver al principio.'],['Registros de 40 bytes: ¿dónde empieza el sexto?',['En el 200','En el 240','En el 6','En el 199'],'Es el índice 5: 5 · 40.'],['¿Por qué un binario escrito con `fwrite` de un struct puede no leerse en otra máquina?',['Cambian el relleno, los tamaños y el orden de bytes','Los binarios caducan','fread no existe allí','Falta el \\n'],'Escribe campo a campo con tamaños fijos.']);

lesson('terminal','I','Argumentos y terminal','Que tu programa se comporte como los de toda la vida.',b=>{
b.p('`int main(int argc, char *argv[])` recibe lo que se escribe tras el nombre. `argv[0]` es el programa, `argv[1]` el primer argumento y `argv[argc]` es NULL.');
b.c('argc y argv','Ejecutado como ./programa 3 4 cinco',SL+R`int main(int argc, char *argv[]) {
    int suma = 0;
    for (int i = 1; i < argc; i++) {
        char *fin;
        long n = strtol(argv[i], &fin, 10);
        if (*fin != '\0') {
            fprintf(stderr, "%s: «%s» no es un número\n", argv[0], argv[i]);
            continue;
        }
        suma += n;
    }
    printf("%d\n", suma);
    return 0;
}`,{args:['./programa','3','4','cinco']});
b.key('Un buen ciudadano de Unix','- Resultados por `stdout`, errores por `stderr`: así `./programa > datos.txt` no mezcla.\n- Devuelve 0 si todo fue bien.\n- Lee de la entrada estándar: podrás encadenarlo con `|`.');
b.ex('07-ficheros-y-terminal/argumentos');b.ex('07-ficheros-y-terminal/terminal_colores','Colores y barras','Secuencias que empiezan por el carácter 27');b.practice('argumentos')});
bank('terminal',['Con `./copiar a.txt b.txt`, ¿cuánto vale argc?',['3','2','1','4'],'El nombre del programa también cuenta.'],['¿A dónde se escriben los errores?',['`fprintf(stderr, …)`','`printf`','A un archivo','A argv'],'Se ven en pantalla aunque se redirija la salida.'],['`argv[1]` contiene "25". ¿Cómo obtienes el número?',['`strtol(argv[1], NULL, 10)`','`(int)argv[1]`','`*argv[1]`','`argv[1] + 0`'],'Es un texto: hay que convertirlo. `(int)` convertiría la dirección.']);

// ── estructuras
lesson('listas','E','Listas enlazadas','Cajas sueltas en el almacén, cada una con la dirección de la siguiente.',b=>{
b.easy('Dicho fácil','Una búsqueda del tesoro: cada pista te lleva a la siguiente. Insertar en medio es cambiar dos papeles. Pero para llegar a la pista 50 hay que pasar por las 49 anteriores.');
b.c('Constrúyela','Avanza y mira cómo se enganchan los nodos en el montón',SL+R`typedef struct nodo {
    int v;
    struct nodo *sig;
} nodo;

int main(void) {
    nodo *lista = NULL;
    for (int i = 3; i >= 1; i--) {
        nodo *n = malloc(sizeof *n);
        n->v = i * 10;
        n->sig = lista;     // el nuevo apunta al que era primero
        lista = n;          // y ahora el primero es el nuevo
    }
    for (nodo *p = lista; p != NULL; p = p->sig) printf("%d -> ", p->v);
    printf("NULL\n");
    while (lista) {
        nodo *s = lista->sig;   // guárdalo antes de liberar
        free(lista);
        lista = s;
    }
    return 0;
}`);
b.table(['Operación','Array','Lista'],[['Leer el elemento i','O(1)','O(n)'],['Insertar al principio','O(n)','O(1)'],['Insertar teniendo el nodo anterior','O(n)','O(1)'],['Recorrer entero','Rápido: caché','Lento: un salto por nodo']]);
b.key('El truco del doble puntero','Para borrar sin tratar aparte el primer nodo, recorre con un `nodo **p` que apunta **al enlace** y no al nodo. Lo verás en la solución del reto.');
b.ex('08-estructuras-de-datos/lista_enlazada');b.reto('listainv','listaborra')});
bank('listas',['¿Qué hay mal en `while (l) { free(l); l = l->sig; }`?',['Lee `l->sig` después de liberar l','Nunca termina','Libera dos veces','Nada'],'Guarda el siguiente antes del free.'],['¿Cuándo gana una lista a un array?',['Al insertar o quitar en sitios que ya tienes localizados','Al leer por posición','Siempre','Al ordenar'],'En lo demás, casi siempre gana el array por la caché.'],['Insertar al final de una lista sin guardar el último cuesta…',['O(n)','O(1)','O(log n)','O(n²)'],'Hay que recorrerla. Con un puntero al último, O(1).']);

lesson('pilas','E','Pilas y colas','El último en llegar sale primero, o el primero.',b=>{
b.p('**Pila** (LIFO): un montón de platos. La usan las llamadas a función, el botón deshacer y los analizadores de paréntesis. **Cola** (FIFO): la del supermercado. La usan las impresoras, los servidores y los hilos que se reparten trabajo.');
b.ex('08-estructuras-de-datos/pila_parentesis');
b.h('Cola circular');b.p('En un array, sacar por delante obligaría a mover todo. En lugar de eso se mueve el índice del principio, y al llegar al final se vuelve al 0 con `% CAP`. La volverás a ver en productor y consumidor.');b.ex('08-estructuras-de-datos/cola_circular');b.practice('pilacola')});
bank('pilas',['Metes 1, 2, 3 en una pila y sacas dos. ¿Qué queda?',['1','3','2','Nada'],'Salen el 3 y el 2.'],['En una cola circular de capacidad 5, con ini = 3 y n = 4, ¿dónde va el siguiente?',['En la posición 2','En la 7','En la 0','En la 4'],'(3 + 4) % 5 = 2.'],['¿Qué estructura usa un recorrido en anchura?',['Una cola','Una pila','Un montículo','Una tabla hash'],'En profundidad, una pila (o recursión, que es lo mismo).']);

lesson('arboles','E','Árboles binarios de búsqueda','Cada decisión descarta media estructura.',b=>{
b.easy('Dicho fácil','En cada cruce hay un cartel con un número. Si buscas uno menor, izquierda; si es mayor, derecha. Con un millón de datos bien repartidos, llegas en unos 20 cruces.');
b.sim('Inserta y busca','Prueba a meter 1, 2, 3, 4, 5 en orden y mira la forma',J.arbol());
b.table(['Recorrido','Orden','Sirve para'],[['Inorden','izquierda, raíz, derecha','Sacar los datos ordenados'],['Preorden','raíz, izquierda, derecha','Copiar el árbol'],['Postorden','izquierda, derecha, raíz','**Liberar**: los hijos antes que el padre'],['Por niveles','con una cola','Dibujarlo, buscar lo más cercano']]);
b.p('Borrar tiene tres casos: hoja (se quita), un hijo (se sube el hijo) y dos hijos (se copia el menor de la derecha y se borra ese).');
b.ex('08-estructuras-de-datos/arbol_binario');b.practice('recorridos','altura');b.reto('arbolmedir','arbolbst')});
bank('arboles',['¿Qué recorrido de un árbol de búsqueda sale ordenado?',['Inorden','Preorden','Postorden','Por niveles'],'Izquierda (menores), raíz, derecha (mayores).'],['Insertas 1, 2, 3, …, 1000 en orden. ¿Qué altura tiene?',['1000','10','500','100'],'Todos van a la derecha: es una lista con peor memoria.'],['¿En qué orden se libera un árbol?',['Postorden','Preorden','Inorden','Da igual'],'Si liberas el padre primero, pierdes las direcciones de los hijos.']);

lesson('avl','E','Árboles equilibrados: AVL','Que se coloque solo, metas lo que metas.',b=>{
b.p('Un AVL cumple que en cada nodo las alturas de sus dos lados difieren como mucho en 1. Si una inserción lo rompe, se arregla con una o dos **rotaciones**, que solo cambian unos punteros.');
b.sim('Rotaciones','Mete 1, 2, 3, 4, 5, 6, 7 y mira cómo se recoloca',J.arbol({avl:true}));
b.table(['Desequilibrio','Arreglo'],[['Izquierda, izquierda','Rotar a la derecha'],['Derecha, derecha','Rotar a la izquierda'],['Izquierda, derecha','Rotar el hijo a la izquierda y luego el nodo a la derecha'],['Derecha, izquierda','Al revés']]);
b.p('El árbol rojinegro es primo suyo: menos estricto y con menos rotaciones. Es lo que hay dentro de `std::map` en C++ y en muchos sitios del núcleo de Linux.');b.ex('08-estructuras-de-datos/arbol_avl')});
bank('avl',['¿Cuál es el factor de equilibrio máximo permitido en un AVL?',['1','0','2','log n'],'En valor absoluto.'],['Insertas 10, 20, 30. ¿Quién acaba de raíz?',['20','10','30','Ninguno'],'Caso derecha, derecha: una rotación a la izquierda.'],['Buscar en un AVL con n nodos cuesta…',['O(log n) siempre','O(n) en el peor caso','O(1)','O(n log n)'],'La altura nunca pasa de 1,44 · log₂ n.']);

lesson('hash','E','Tablas hash','Buscar sin buscar: calcular dónde está.',b=>{
b.easy('Dicho fácil','En un guardarropa, en lugar de mirar percha por percha, una fórmula convierte tu nombre en un número de percha. Si a dos personas les toca la misma, se cuelgan juntas en una lista corta: eso es una **colisión**.');
b.sim('Llena la tabla','Añade palabras y mira las colisiones y cuándo conviene ampliar',J.hash());
b.p('- Una buena función hash reparte de forma pareja y es rápida. FNV-1a son dos líneas: XOR con el byte y multiplicar por un primo.','- **Factor de carga** = elementos / casillas. Al pasar de 0,75 se duplica la tabla y se recoloca todo.','- Búsqueda media O(1). Peor caso O(n), si todo cae en la misma casilla.');
b.ex('08-estructuras-de-datos/tabla_hash');b.h('Prefijos: el trie');b.p('Si lo que quieres es «todas las palabras que empiezan por…», un árbol de letras responde en tantos pasos como letras tenga el prefijo.');b.ex('08-estructuras-de-datos/trie');b.practice('hashpos')});
bank('hash',['¿Qué es una colisión?',['Dos claves distintas que caen en la misma casilla','Dos claves iguales','Una tabla llena','Un error de memoria'],'Son inevitables; lo importante es tratarlas.'],['¿Qué NO puedes hacer bien con una tabla hash?',['Recorrer las claves en orden','Buscar una clave','Contar repeticiones','Borrar una clave'],'Para eso, un árbol.'],['Una tabla de 8 casillas con 12 elementos tiene un factor de carga de…',['1,5','0,66','12','0,75'],'Con listas funciona, pero toca ampliar.']);

lesson('montones','E','Montículos y grafos','Saber siempre cuál es el siguiente, y encontrar caminos.',b=>{
b.p('Un **montículo** es un árbol completo guardado en un array, sin punteros: los hijos de i están en 2i + 1 y 2i + 2, y el padre en (i − 1) / 2. El menor está siempre en la posición 0. Meter y sacar cuestan O(log n). Con él se hacen las colas de prioridad.');
b.ex('08-estructuras-de-datos/monticulo');
b.h('Grafos');b.p('Nodos y conexiones: calles, redes sociales, páginas web. Se guardan en una matriz (rápida de consultar, grande) o en listas de vecinos (compactas). Dos formas de recorrerlos:');b.table(['Recorrido','Estructura','Encuentra'],[['Anchura (BFS)','Cola','El camino con menos pasos'],['Profundidad (DFS)','Pila o recursión','Si se puede llegar, ciclos, laberintos']]);
b.ex('08-estructuras-de-datos/grafo_bfs');b.practice('monticulo','bfs')});
bank('montones',['En un montículo en array, ¿dónde están los hijos del elemento 4?',['En 9 y 10','En 5 y 6','En 8 y 9','En 2 y 3'],'2 · 4 + 1 y 2 · 4 + 2.'],['¿Qué recorrido da el camino con menos saltos?',['Anchura','Profundidad','Inorden','Aleatorio'],'Visita primero todo lo que está a distancia 1, luego a 2…'],['Un grafo con 10 000 nodos y 30 000 aristas se guarda mejor…',['Con listas de vecinos','Con una matriz','En un montículo','En un árbol AVL'],'La matriz tendría 100 millones de casillas, casi todas vacías.']);
}
