// ───────── lecciones 1 a 3: fundamentos, control, funciones y macros ─────────
{const R=String.raw,IO='#include <stdio.h>\n\n';
lesson('compilar','F','Del texto al programa','Qué pasa entre que escribes `hola.c` y el ordenador lo ejecuta.',b=>{
b.easy('Dicho fácil','Tú escribes una receta en un idioma cómodo para personas. El procesador solo entiende números. **Compilar** es traducir la receta entera de una vez y guardar la traducción en un archivo: el ejecutable. En Python la receta se interpreta línea a línea cada vez; en C se traduce antes, y por eso va tan rápido.');
b.c('Tu primer programa','Pulsa Ejecutar. Después cambia el texto entre comillas y vuelve a probar',IO+R`int main(void) {
    printf("Hola, mundo\n");
    printf("Empiezo a aprender C\n");
    return 0;
}`);
b.p('- `#include <stdio.h>` trae las declaraciones de entrada y salida, como `printf`.','- `int main(void)` es la puerta de entrada: todo programa empieza ahí.','- Cada instrucción acaba en punto y coma. Las llaves `{ }` agrupan.','- `\\n` salta de línea. `return 0` le dice al sistema que todo ha ido bien.');
b.h('Las cuatro etapas');b.sim('De hola.c al ejecutable','Recorre las etapas y mira qué sale de cada una',J.build());
b.table(['Etapa','Qué hace','Error típico'],[['Preprocesador','Ejecuta las líneas con `#`: copia cabeceras y sustituye macros','`No such file or directory`'],['Compilador','Comprueba tu C y lo traduce a ensamblador','`expected ‘;’ before…`'],['Ensamblador','Pasa el ensamblador a código máquina (`.o`)','Casi nunca falla'],['Enlazador','Une tus `.o` con las bibliotecas','`undefined reference to …`']]);
b.key('La orden que usarás siempre','`gcc -std=c17 -Wall -Wextra -g hola.c -o hola` y luego `./hola`. `-Wall -Wextra` activa los avisos: léelos, porque en C un aviso suele ser un error de verdad. Para programas con matemáticas añade `-lm`; con hilos, `-pthread`.');
b.h('Prueba a romperlo');b.c('Rómpelo tú','Quita un punto y coma, una comilla o una llave, y lee el mensaje',IO+R`int main(void) {
    int edad = 20;
    printf("Tengo %d años\n", edad);
    return 0;
}`);
b.note('En tu ordenador','En Linux y macOS basta con `gcc` o `clang`. En Windows usa WSL (Linux dentro de Windows): las lecciones de procesos e hilos usan funciones de Unix que Windows no tiene. Cada ejemplo del curso lleva también un enlace para abrirlo en Compiler Explorer sin instalar nada.');
b.ex('01-fundamentos/hola')});
bank('compilar',['¿Qué etapa da el error `undefined reference to \'sqrt\'`?',['El enlazador: falta la biblioteca (`-lm`)','El preprocesador: falta un `#include`','El compilador: hay un error de sintaxis','El programa, al ejecutarse'],'El código es correcto y está compilado, pero nadie aporta la función `sqrt`. Se arregla con `-lm`.'],['¿Qué hace `#include <stdio.h>`?',['Copia en tu archivo las declaraciones de esa cabecera','Añade el código máquina de printf a tu programa','Descarga la biblioteca de internet','Crea la función main'],'Una cabecera contiene declaraciones. El código de `printf` lo pone el enlazador.'],['Un programa acaba con `return 3;` en main. ¿Qué significa?',['Que avisa al sistema de que algo fue mal, con código 3','Que se ejecuta 3 veces','Que imprime un 3','Nada: solo se puede devolver 0'],'0 es éxito y cualquier otro valor es error. En la terminal se ve con `echo $?`.']);

lesson('variables','F','Variables y tipos','Cajas con nombre, tamaño fijo y una forma concreta de interpretar sus bytes.',b=>{
b.easy('Dicho fácil','Una variable es una caja con una etiqueta. El **tipo** dice dos cosas: cuántos bytes ocupa la caja y cómo hay que leer lo que hay dentro. Los mismos 4 bytes son un número entero si los lees como `int` y otra cosa si los lees como `float`.');
b.c('Mira las cajas','Pulsa Paso y observa cómo aparece y cambia cada variable a la derecha',IO+R`int main(void) {
    int vidas = 3;
    double precio = 9.95;
    char letra = 'F';
    int sin_valor;        // reservada, pero nadie ha escrito en ella
    vidas = vidas - 1;
    letra = letra + 1;    // un char es un número pequeño
    sin_valor = vidas * 10;
    printf("%d %.2f %c %d\n", vidas, precio, letra, sin_valor);
    return 0;
}`);
b.table(['Tipo','Bytes (Linux 64 bits)','Para qué','printf'],[['`char`','1','Un carácter o un byte','`%c` o `%d`'],['`int`','4','Enteros: hasta unos 2 100 millones','`%d`'],['`long`','8','Enteros enormes','`%ld`'],['`unsigned`','4','Solo positivos, el doble de alcance','`%u`'],['`float`','4','Decimales, unas 7 cifras','`%f`'],['`double`','8','Decimales, unas 15 cifras','`%f`'],['`size_t`','8','Tamaños e índices','`%zu`'],['`bool`','1','`true` o `false` (`stdbool.h`)','`%d`']]);
b.err('Leer una variable sin valor','En C una variable local no empieza en 0: contiene lo que hubiera antes en esa memoria. Usarla sin inicializar es comportamiento indefinido. Dale siempre un valor al crearla.');
b.c('Provoca el fallo','Ejecuta: el laboratorio detecta la lectura sin inicializar. Arréglalo dando un valor a total',IO+R`int main(void) {
    int total;
    for (int i = 1; i <= 4; i++) total += i;
    printf("%d\n", total);
    return 0;
}`);
b.key('Tamaños garantizados','El estándar no fija que `int` tenga 4 bytes ni que `long` tenga 8 (en Windows tiene 4). Cuando el tamaño importe, como al leer un disco o un paquete de red, usa `int32_t`, `uint8_t` y compañía, de `stdint.h`.');
b.ex('01-fundamentos/variables_y_tipos');b.ex('01-fundamentos/asignacion');b.practice('sizeofs')});
bank('variables',['¿Qué imprime?',['Un valor imprevisible: x no está inicializada','Siempre 0','Siempre 1','No compila'],'Leer una variable local sin valor es comportamiento indefinido.',R`int x;
printf("%d", x + 1);`],['¿Cuánto vale `letra` después de `char letra = \'A\'; letra += 2;`?',['`\'C\'`','`\'A2\'`','67 letras','Error: no se suman letras'],'Los caracteres son números. `A` es 65, así que queda 67, que es `C`.'],['Necesitas guardar un tamaño de disco de 500 000 000 000 bytes. ¿Qué tipo usas?',['`uint64_t`','`int`','`unsigned`','`float`'],'`int` y `unsigned` se quedan en unos 2 000 y 4 000 millones. `float` cabe, pero solo tiene 7 cifras exactas.'],['¿Con qué formato se imprime `sizeof x`?',['`%zu`','`%d`','`%s`','`%f`'],'`sizeof` da un `size_t`, y su formato es `%zu`.']);

lesson('bits','F','Bits, binario y complemento a dos','Cómo guarda los enteros la máquina y qué ocurre cuando no caben.',b=>{
b.easy('Dicho fácil','Un byte son 8 interruptores. Cada uno vale el doble que el de su derecha: 1, 2, 4, 8… Para los negativos hay un truco: el interruptor de más a la izquierda **resta** en vez de sumar. En 8 bits vale −128. Eso es el complemento a dos.');
b.sim('Los interruptores','Forma números, súmales 1 y mira qué pasa en los extremos',J.bits());
b.p('Pon todos los bits a 1 en 8 bits: sin signo es 255 y con signo es −1 (−128 + 127). Ahora súmale 1: vuelve a 0. Con 01111111 (127) y + 1 saltas a −128.');
b.h('Hexadecimal');b.p('Cada cifra hexadecimal son 4 bits exactos, así que un byte son siempre 2 cifras. Por eso en forense y en sistemas todo se escribe en hexadecimal: `0xFF` es 255 y `0x1F` es 31.');
b.h('Operadores de bits');b.table(['Operador','Para qué','Ejemplo con 8 bits'],[['`a | MASCARA`','Encender bits','`0001 | 0100 = 0101`'],['`a & ~MASCARA`','Apagar bits','`0101 & ~0001 = 0100`'],['`a ^ MASCARA`','Invertir bits','`0101 ^ 0001 = 0100`'],['`a & MASCARA`','Consultar si alguno está encendido','`0101 & 0100 ≠ 0`'],['`a << n`','Desplazar: multiplica por 2ⁿ','`3 << 2 = 12`'],['`a >> n`','Desplazar: divide entre 2ⁿ','`40 >> 3 = 5`']]);
b.ex('01-fundamentos/operadores_de_bits');
b.err('Desbordamiento','Con `unsigned`, pasarse da la vuelta y está definido. Con `int`, pasarse es **comportamiento indefinido**: el compilador puede suponer que nunca ocurre y borrar tus comprobaciones. Comprueba antes de sumar: `if (a > INT_MAX - b)`.');
b.c('Pásate del límite','El laboratorio te avisa en la línea exacta',R`#include <limits.h>
#include <stdio.h>

int main(void) {
    unsigned char c = 250;
    for (int i = 0; i < 8; i++) c++;
    printf("unsigned char: %d\n", c);
    int n = INT_MAX;
    n = n + 1;
    printf("int: %d\n", n);
    return 0;
}`);
b.ex('01-fundamentos/limites_de_tipos');b.practice('a_binario','de_complemento','ops_bits');b.reto('bits1','rgb')});
bank('bits',['¿Qué valor tiene el byte `11111110` leído como `int8_t`?',['−2','254','−126','−1'],'−128 + 64 + 32 + 16 + 8 + 4 + 2 = −2.'],['¿Cómo apagas solo el bit 3 de `x`?',['`x &= ~(1u << 3)`','`x |= 1u << 3`','`x ^= 3`','`x &= 1u << 3`'],'La máscara invertida tiene todo a 1 menos el bit 3. El AND conserva los demás.'],['`uint8_t a = 200, b = 100; uint8_t c = a + b;` ¿Cuánto vale c?',['44','300','255','Comportamiento indefinido'],'300 no cabe en 8 bits: queda 300 − 256 = 44. Con tipos sin signo está definido.'],['¿Cuántos bits a 1 tiene `0xF0`?',['4','8','2','15'],'F es 1111 y 0 es 0000.']);

lesson('decimales','F','Números con decimales','Por qué 0.1 + 0.2 no es 0.3, y qué hacer al respecto.',b=>{
b.easy('Dicho fácil','Con tinta infinita podrías escribir 1/3 = 0,3333… pero en papel tienes que cortar. Al ordenador le pasa lo mismo en binario con números tan inocentes como 0,1. Guarda el más cercano que puede.');
b.c('Compruébalo','Mira los decimales escondidos',R`#include <math.h>
#include <stdio.h>

int main(void) {
    double a = 0.1 + 0.2;
    printf("%.1f\n", a);
    printf("%.20f\n", a);
    printf("¿Es igual a 0.3? %s\n", a == 0.3 ? "sí" : "no");
    printf("¿Casi igual?     %s\n", fabs(a - 0.3) < 1e-9 ? "sí" : "no");
    float f = 16777216.0f;
    f = f + 1;             // float solo tiene 24 bits de precisión
    printf("%.1f\n", f);
    return 0;
}`);
b.p('Un `float` guarda un signo, un exponente (8 bits) y las cifras significativas (23 bits). Un `double`, 11 y 52. Es notación científica en base 2: puede representar números enormes, pero con un número fijo de cifras.');
b.sim('Los bits de un float','Elige 32 bits y cambia interruptores: el primero es el signo, los 8 siguientes el exponente',J.bits());
b.key('Reglas','- Nunca compares decimales con `==`. Mira si la diferencia es pequeña.\n- Para dinero, usa enteros y cuenta céntimos.\n- Usa `double` salvo que tengas millones de datos y te sobre precisión.\n- `7 / 2` es 3 porque son enteros. `7 / 2.0` es 3.5.');
b.ex('01-fundamentos/division_y_conversiones');b.ex('01-fundamentos/conversor_tiempo');b.practice('division');b.reto('media')});
bank('decimales',['¿Cuánto vale `x` tras `double x = 5 / 2;`?',['2.0','2.5','3.0','No compila'],'La división se hace entre enteros y da 2. Después se convierte a 2.0. Llega tarde.'],['¿Cómo guardarías 19,99 € para sumar miles de facturas sin errores?',['`long` con céntimos: 1999','`float`','`double`','`char[]`'],'0,99 no es exacto en binario y los errores se acumulan. Los céntimos enteros son exactos.'],['`(double)(1 / 4)` vale…',['0.0','0.25','0.3','1.4'],'Primero se hace 1 / 4 con enteros, que da 0.']);

lesson('entradasalida','F','Escribir y leer','`printf` y `scanf`, y las trampas que tienen.',b=>{
b.p('`printf` recorre el texto y cambia cada `%` por el siguiente valor. No comprueba que coincidan: si pones `%d` y le das un `double`, imprime basura. Los avisos de `-Wall` te salvan.');
b.table(['Formato','Resultado con 42 o 3.14159'],[['`%5d`','`   42` (ancho 5)'],['`%-5d|`','`42   |` (a la izquierda)'],['`%05d`','`00042`'],['`%x` / `%X`','`2a` / `2A`'],['`%.2f`','`3.14`'],['`%8.3f`','`   3.142`'],['`%%`','`%`']]);
b.h('scanf');b.easy('Dicho fácil','`scanf` necesita saber **dónde** dejar el dato, no cuánto vale tu variable ahora. Por eso le das la dirección con `&`: es como dar la dirección de tu casa al mensajero.');
b.c('Escribe tú los datos','El programa se detiene a esperarte: escribe en la consola y pulsa Intro',IO+R`int main(void) {
    int edad;
    float altura;
    printf("Edad y altura en metros: ");
    int leidos = scanf("%d %f", &edad, &altura);
    if (leidos != 2) {
        printf("Solo he entendido %d datos\n", leidos);
        return 1;
    }
    printf("Dentro de 10 años tendrás %d y mides %.0f cm\n", edad + 10, altura * 100);
    return 0;
}`);
b.err('El Intro que se queda atrás','Tras `scanf("%d", …)`, el `\\n` sigue en la entrada. Si luego lees un carácter con `%c`, recibes ese salto. Pon un espacio delante, `" %c"`, para saltarte los blancos.');
b.err('gets y %s sin límite','`gets` se eliminó de C en 2011 porque no puede saber cuánto cabe. `%s` tiene el mismo problema: escribe siempre el máximo, `%39s` para un array de 40. Para leer una línea entera, `fgets(linea, sizeof linea, stdin)`.');
b.ex('01-fundamentos/entrada_salida');b.ex('02-control/validar_entrada','Pedir hasta que sea válido','El patrón que deberías usar siempre que leas del teclado');b.h('Programas para practicar');for(const e of['operaciones_aritmeticas','areas_figuras','area_trapecio','descuento','aumento_salario','salario_por_horas','nota_final'])b.ex('01-fundamentos/'+e);b.practice('formatos');b.reto('segundos')});
bank('entradasalida',['¿Qué devuelve `scanf`?',['Cuántos datos ha leído bien, o EOF','El dato leído','0 si todo va bien','La dirección de la variable'],'Por eso hay que comprobar `if (scanf(…) != n)`.'],['Tienes `char nombre[20];`. ¿Cuál es correcta?',['`scanf("%19s", nombre)`','`scanf("%s", &nombre)`','`scanf("%20s", nombre)`','`gets(nombre)`'],'Un array ya es una dirección, y hay que dejar sitio para el `\\0`.'],['¿Qué imprime `printf("%04d|%-4d|", 7, 7)`?',['`0007|7   |`','`   7|7   |`','`7000|7|`','`0007|   7|`'],'`0` rellena con ceros y `-` alinea a la izquierda.']);

lesson('operadores','F','Operadores y precedencia','Quién va primero cuando hay varios, y los que muerden.',b=>{
b.sim('¿Qué se calcula primero?','Pulsa los operadores en el orden en que los evalúa C',J.prec());
b.table(['De más a menos prioridad','Ejemplos'],[['Llamada, índice, campo, `++` detrás','`f(x)`, `v[i]`, `p->x`, `i++`'],['Unarios (de derecha a izquierda)','`!x`, `~x`, `-x`, `*p`, `&v`, `(int)x`, `sizeof`'],['Aritméticos','`* / %`, luego `+ -`'],['Desplazamientos','`<< >>`'],['Comparaciones','`< <= > >=`, luego `== !=`'],['Bits','`&`, luego `^`, luego `|`'],['Lógicos','`&&`, luego `||`'],['Condicional y asignación (de derecha a izquierda)','`?:`, `= += …`']]);
b.err('La trampa clásica','`x & 1 == 0` se lee como `x & (1 == 0)`, porque `==` va antes que `&`. Con operadores de bits, pon siempre paréntesis: `(x & 1) == 0`.');
b.h('Cortocircuito');b.p('`&&` y `||` dejan de evaluar en cuanto saben el resultado. No es solo velocidad: es lo que hace segura esta línea, porque si `n` es 0 nunca se divide.');b.code('if (n != 0 && suma / n > 5) …');
b.h('++i, i++ y los efectos');b.ex('01-fundamentos/pre_y_post_incremento');
b.err('No toques dos veces la misma variable','`v[i] = i++;` o `i = i++ + ++i;` son comportamiento indefinido: C no fija el orden. Si una variable cambia, úsala una sola vez en esa expresión.');
b.practice('precedencia','cortocircuito')});
bank('operadores',['¿Cuánto vale `7 & 3 == 3`?',['1','3','0','7'],'Primero `3 == 3` da 1. Después `7 & 1` da 1.'],['Con `int i = 5;`, ¿qué dejan `int a = i++; int b = ++i;`?',['a = 5, b = 7','a = 6, b = 7','a = 5, b = 6','a = 6, b = 6'],'`i++` entrega el 5 y deja 6. `++i` sube a 7 y lo entrega.'],['¿Qué hace `if (x = 0)`?',['Asigna 0 y nunca entra','Compara x con 0','No compila','Entra siempre'],'Es una asignación y vale 0, que es falso. `-Wall` lo avisa.'],['¿Es segura `if (p != NULL && *p > 3)`?',['Sí: si p es NULL no se evalúa lo de la derecha','No: siempre se evalúan las dos partes','Solo si p es int','Solo con &'],'Cortocircuito. Con `&` se evaluarían las dos y fallaría.']);

// ── control
lesson('decidir','C','Decidir: if, switch y ?:','Que el programa tome caminos distintos.',b=>{
b.p('Para C, **0 es falso y todo lo demás es verdadero**. No hace falta un tipo especial: `if (n)` significa «si n no es 0».');
b.c('Sigue el camino','Pulsa Paso y mira qué líneas se saltan. Cambia la nota',IO+R`int main(void) {
    double nota = 6.8;
    if (nota < 0 || nota > 10) {
        printf("Nota imposible\n");
    } else if (nota >= 9) {
        printf("Sobresaliente\n");
    } else if (nota >= 7) {
        printf("Notable\n");
    } else if (nota >= 5) {
        printf("Aprobado\n");
    } else {
        printf("Suspenso\n");
    }
    printf("%s\n", nota >= 5 ? "Pasas" : "Repites");
    return 0;
}`);
b.err('El if que se come una línea','Sin llaves, el `if` solo gobierna **una** instrucción, digan lo que digan los espacios. Y un `;` después de la condición deja el `if` vacío: `if (x > 3); printf("siempre");`.');
b.h('switch');b.p('Compara un entero con varias constantes. Sin `break`, la ejecución **sigue cayendo** al caso de abajo. A veces se quiere; casi siempre es un olvido.');
b.c('La caída','Quita un break y ejecuta',IO+R`int main(void) {
    int mes = 4;
    switch (mes) {
        case 4: case 6: case 9: case 11:
            printf("30 días\n");
            break;
        case 2:
            printf("28 o 29 días\n");
            break;
        default:
            printf("31 días\n");
    }
    return 0;
}`);
b.ex('02-control/par_o_impar');b.ex('02-control/dias_switch');b.ex('02-control/nota_mas_alta');b.ex('02-control/menu_areas');b.practice('ifs')});
bank('decidir',['¿Qué imprime?',['`BC`','`B`','`ABC`','Nada'],'Entra en `case 2` y, al no haber `break`, cae en `case 3`.',R`switch (2) {
    case 1: printf("A");
    case 2: printf("B");
    case 3: printf("C");
}`],['`if (-1) printf("sí");`',['Imprime sí','No imprime nada','No compila','Depende del compilador'],'Cualquier valor distinto de 0 es verdadero, también los negativos.'],['¿Qué NO se puede usar en un `case`?',['Un texto como `"lunes"`','Un carácter como `\'a\'`','Una constante de enum','Un entero negativo'],'`switch` compara enteros. Para textos, `strcmp` y varios `if`.']);

lesson('bucles','C','Repetir: for, while y do','Tres formas del mismo motor, y cómo no quedarte dando vueltas.',b=>{
b.table(['Bucle','Cuándo'],[['`for (inicio; condición; paso)`','Sabes cuántas vueltas'],['`while (condición)`','Repites mientras algo se cumpla, quizá ninguna vez'],['`do { } while (condición);`','Al menos una vuelta: menús, validar datos']]);
b.c('Traza un bucle','Pulsa Animar y mira cómo cambian i y suma',IO+R`int main(void) {
    int suma = 0;
    for (int i = 1; i <= 5; i++) {
        suma += i;
    }
    printf("%d\n", suma);

    int n = 100, vueltas = 0;
    while (n > 1) {
        n /= 2;
        vueltas++;
    }
    printf("%d mitades\n", vueltas);
    return 0;
}`);
b.err('El error de uno','`for (i = 0; i <= n; i++)` da n + 1 vueltas. Para recorrer un array de n elementos es siempre `i < n`. Es el fallo más repetido de la historia de C.');
b.h('break y continue');b.ex('02-control/do_while_break_continue');
b.h('Tus bucles, en el curso');b.ex('02-control/contador_while');b.ex('02-control/suma_alternada');b.ex('02-control/suma_primeros');b.ex('02-control/multiplos_de_5');b.practice('bucle','vueltas');b.reto('fizz','sumaeof')});
bank('bucles',['¿Cuántas vueltas da `for (int i = 3; i < 20; i += 4)`?',['5','4','6','17'],'i vale 3, 7, 11, 15 y 19.'],['¿Qué pasa aquí?',['Bucle infinito: un unsigned nunca es negativo','Imprime 3 2 1 0','No entra','Imprime 3 2 1'],'Al restar 1 a 0 da la vuelta a 4 294 967 295, que sigue siendo ≥ 0.',R`for (unsigned i = 3; i >= 0; i--)
    printf("%u ", i);`],['¿Qué hace `continue`?',['Salta a la siguiente vuelta','Sale del bucle','Sale de la función','Repite la misma vuelta'],'En un `for`, además, ejecuta el paso antes de volver a comprobar.']);

lesson('algoritmos','C','Pensar con bucles','Bucles dentro de bucles, buscar por mitades y trazar a mano sin ordenador.',b=>{
b.p('Trazar es ejecutar el código en papel, con una tabla de variables. Es la habilidad que más se examina y la que más ayuda a encontrar fallos. Hazlo primero tú y comprueba después con Paso.');
b.c('Bucles anidados','¿Qué dibuja? Decídelo antes de ejecutar',IO+R`int main(void) {
    for (int f = 1; f <= 4; f++) {
        for (int c = 1; c <= 4; c++) {
            putchar(c <= f ? '#' : '.');
        }
        putchar('\n');
    }
    return 0;
}`);
b.ex('02-control/primos');
b.h('Buscar por mitades');b.easy('Dicho fácil','Para adivinar un número del 1 al 100, pregunta por el 50: con cada respuesta tiras la mitad. Con 7 preguntas basta. Para un millón, con 20.');
b.ex('02-control/adivina_binario');b.practice('traza','anidado');b.reto('piramide','collatz')});
bank('algoritmos',['¿Cuántas veces se ejecuta el cuerpo interior?',['10','16','6','4'],'1 + 2 + 3 + 4 = 10.',R`for (int i = 1; i <= 4; i++)
    for (int j = 0; j < i; j++)
        /* cuerpo */;`],['¿Por qué basta probar divisores hasta la raíz de n para saber si es primo?',['Si n = a · b, uno de los dos no pasa de la raíz','Porque la raíz siempre es prima','Porque los pares no cuentan','Es una aproximación, a veces falla'],'Si los dos superasen la raíz, su producto superaría n.'],['En `medio = bajo + (alto - bajo) / 2`, ¿por qué no `(bajo + alto) / 2`?',['La suma puede desbordar un int','Da un resultado distinto','Es más lento','No compila con int'],'Con índices de más de mil millones, la suma no cabe. El fallo estuvo años en la biblioteca de Java.']);

// ── funciones
lesson('funciones','N','Funciones y pila de llamadas','Trocear el problema, y ver cómo recuerda C por dónde iba.',b=>{
b.easy('Dicho fácil','Una función es una máquina: entra algo, sale algo. Cuando la llamas, C pone una hoja nueva encima de una pila de papeles con las variables de esa llamada. Al terminar, tira la hoja y sigue por donde estaba en la de debajo.');
b.c('Mira la pila crecer','Pulsa Paso: aparece un marco por cada llamada, y desaparece con return',IO+R`int cuadrado(int x) {
    int r = x * x;
    return r;
}

int suma_cuadrados(int a, int b) {
    int s = cuadrado(a);
    s += cuadrado(b);
    return s;
}

int main(void) {
    int total = suma_cuadrados(3, 4);
    printf("%d\n", total);
    return 0;
}`);
b.p('- **Prototipo**: `int cuadrado(int x);` avisa al compilador de que la función existe, aunque se defina más abajo o en otro archivo.','- `void` significa «nada»: `void saludar(void)` ni recibe ni devuelve.','- Una función que promete un `int` y no hace `return` devuelve basura.');
b.err('Devolver la dirección de una local','La hoja se tira al salir. Un puntero a una variable de esa hoja apunta a memoria que ya no es tuya.');
b.c('Compruébalo','El laboratorio marca la lectura',IO+R`int *mala(void) {
    int local = 42;
    int *p = &local;
    return p;
}

int main(void) {
    int *p = mala();
    printf("%d\n", *p);
    return 0;
}`);
b.ex('03-funciones/credito_banco');b.reto('primo')});
bank('funciones',['¿Qué contiene el marco de una llamada en la pila?',['Sus parámetros, sus variables locales y a dónde volver','El código de la función','Todas las variables del programa','La memoria pedida con malloc'],'El código está aparte y solo hay una copia. malloc usa el montón.'],['Llamas a una función definida más abajo, sin prototipo. En C moderno…',['Error de compilación o aviso serio','Funciona siempre igual','C la busca más abajo','Se ejecuta main otra vez'],'C99 eliminó la declaración implícita. Pon un prototipo antes.'],['¿Qué pasa si la recursión no para nunca?',['Se agota la pila y el programa cae','Se agota el montón','El compilador lo impide','Devuelve 0'],'La pila mide unos 8 MB en Linux. Es el famoso stack overflow.']);

lesson('valorref','N','Por valor y por referencia','La razón de que los punteros existan, en dos programas.',b=>{
b.easy('Dicho fácil','**Por valor**: le das a alguien una fotocopia de tu apunte. Puede tachar lo que quiera; el tuyo sigue igual. **Por referencia**: le das la dirección de tu casa y entra a cambiarlo. En C todo se pasa por valor. Para lo segundo, el valor que pasas es una dirección.');
b.c('La fotocopia y la dirección','Avanza paso a paso y mira a qué caja apunta la flecha',IO+R`void fotocopia(int a) {
    a = 99;
}

void direccion(int *a) {
    *a = 99;
}

int main(void) {
    int nota = 5;
    fotocopia(nota);
    printf("%d\n", nota);
    direccion(&nota);
    printf("%d\n", nota);
    return 0;
}`);
b.p('Los arrays parecen una excepción, pero no lo son: al pasar `v` se pasa la dirección de su primer elemento. Por eso una función sí puede modificar tu array, y por eso no sabe cuánto mide: hay que pasarle también `n`.');
b.ex('03-funciones/paso_por_valor');b.ex('03-funciones/paso_por_referencia');b.practice('valorref');b.reto('minmax','swap')});
bank('valorref',['¿Qué imprime?',['`1`','`2`','Basura','No compila'],'La función recibe una copia y la cambia. `x` no se entera.',R`void f(int x) { x = 2; }
int main(void) {
    int x = 1;
    f(x);
    printf("%d", x);
}`],['¿Por qué dentro de `void f(int v[])` no sirve `sizeof v` para saber cuántos elementos hay?',['Porque v es un puntero: da 8','Porque sizeof solo vale para int','Porque v está vacío','Sí que sirve'],'El array se convierte en puntero al pasarlo. Pasa también el tamaño.'],['¿Cómo devuelve una función dos resultados?',['Con punteros a dónde dejarlos, o con un struct','Con dos `return`','Con `return a, b`','No se puede'],'`return a, b` es legal, pero devuelve solo b.']);

lesson('recursividad','N','Recursión','Una función que se llama a sí misma con un problema más pequeño.',b=>{
b.easy('Dicho fácil','Quieres saber en qué fila del cine estás. Preguntas al de delante: «¿y tú?». Él pregunta al de delante… hasta el de la primera fila, que lo sabe (**caso base**). La respuesta vuelve sumando 1 cada vez.');
b.c('La pila de factoriales','Paso a paso: seis marcos vivos a la vez',IO+R`long factorial(int n) {
    if (n <= 1) return 1;        // caso base
    long menor = factorial(n - 1);
    return n * menor;
}

int main(void) {
    printf("%ld\n", factorial(6));
    return 0;
}`);
b.h('El precio de repetir trabajo');b.sim('Fibonacci ingenuo','Cada nodo es una llamada. Fíjate en cuántas veces se calcula lo mismo',J.fib());
b.p('Con n = 40 son más de 300 millones de llamadas. Guardando los dos últimos valores en un bucle, bastan 40 sumas.');
b.err('Se acaba la pila','Olvida el caso base y ejecútalo.');b.c('Sin freno','',IO+R`int sin_fin(int n) {
    return 1 + sin_fin(n + 1);
}

int main(void) {
    printf("%d\n", sin_fin(0));
    return 0;
}`);
b.ex('03-funciones/recursion');b.practice('recursiva');b.reto('potencia')});
bank('recursividad',['¿Qué dos cosas necesita toda recursión?',['Un caso base y que cada llamada se acerque a él','Un bucle y un contador','Un puntero y malloc','Dos llamadas'],'Sin una de las dos, no termina.'],['¿Cuánto da `f(5)`?',['9','15','5','25'],'5 + f(3) = 5 + 3 + f(1) = 5 + 3 + 1 = 9.',R`int f(int n) {
    return n <= 0 ? 0 : n + f(n - 2);
}`],['Hanoi con 10 discos necesita…',['1023 movimientos','100 movimientos','20 movimientos','512 movimientos'],'Son 2ⁿ − 1: cada disco más duplica el trabajo y suma uno.']);

lesson('ambito','N','Ámbito, vida y static','Desde dónde se ve una variable y cuánto tiempo existe. No es lo mismo.',b=>{
b.table(['Dónde se declara','Se ve desde','Vive','Valor inicial'],[['Dentro de un bloque','Ese bloque','Hasta que acaba el bloque','Basura'],['`static` dentro de una función','Esa función','Todo el programa','0'],['Fuera de toda función','Todo el programa','Todo el programa','0'],['`static` fuera de toda función','Solo ese archivo','Todo el programa','0']]);
b.c('static recuerda','Mira la variable en «globales»: no está en la pila',IO+R`int siguiente(void) {
    static int n = 0;   // se inicializa una sola vez
    int local = 0;      // esta nace y muere en cada llamada
    n++;
    local++;
    printf("n = %d, local = %d\n", n, local);
    return n;
}

int main(void) {
    for (int i = 0; i < 3; i++) siguiente();
    int n = 100;        // otra n distinta: oculta a ninguna
    {
        int n = 7;      // esta sí oculta a la de fuera
        printf("%d ", n);
    }
    printf("%d\n", n);
    return 0;
}`);
b.key('Por qué evitar las globales','Cualquiera puede cambiarlas desde cualquier sitio, y con hilos son la primera fuente de carreras. Si una global es imprescindible, hazla `static` para que solo la vea su archivo.');
b.h('Dónde vive cada cosa');b.sim('Mapa de memoria de un proceso','Gira el modelo y pulsa cada zona',J.mapa3d());b.ex('03-funciones/static_y_ambito')});
bank('ambito',['¿Qué imprime?',['`123`','`111`','`000`','Basura'],'`static` conserva el valor entre llamadas.',R`void f(void) { static int n; n++; printf("%d", n); }
int main(void) { f(); f(); f(); }`],['¿Qué consigue `static` delante de una función?',['Que solo se pueda llamar desde su archivo','Que sea más rápida','Que se ejecute una vez','Que no use la pila'],'Evita choques de nombres entre archivos.'],['¿Dónde está el texto `"hola"` en `char *s = "hola";`?',['En una zona de solo lectura','En la pila','En el montón','En un registro'],'Por eso `s[0] = \'H\'` hace caer el programa. Para poder cambiarlo, `char s[] = "hola";`.']);

lesson('macros','N','Macros','Buscar y reemplazar antes de compilar. Potentes y traicioneras.',b=>{
b.easy('Dicho fácil','El preprocesador es un «buscar y reemplazar» que pasa antes que el compilador. No sabe C: solo sustituye texto. Todos los problemas de las macros salen de ahí.');
b.sim('Mira qué sale','Edita las macros y observa el código que recibe el compilador',J.macro());
b.p('`CUADRADO(N + 1)` se convierte en `4 + 1 * 4 + 1`, que es 9 y no 25. De ahí la regla: **paréntesis en cada parámetro y en el conjunto**.');b.code('#define CUADRADO(x) ((x) * (x))');
b.err('Efectos dobles','Ni los paréntesis salvan a `CUADRADO(i++)`: queda `((i++) * (i++))` e `i` sube dos veces, además de ser indefinido. Si puedes usar una función `static inline`, úsala.');
b.h('Lo que solo hacen las macros');b.p('- `#x` convierte el argumento en texto y `a##b` pega dos nombres.','- `__FILE__`, `__LINE__` y `__func__` dicen dónde estás: perfectas para mensajes de error.','- `#ifdef DEPURAR … #endif` incluye código solo si compilas con `-DDEPURAR`.','- Una macro con varias instrucciones se envuelve en `do { … } while (0)` para que funcione dentro de un `if` sin llaves.');
b.c('Un assert casero','Cambia los datos para que salte',R`#include <stdio.h>
#include <stdlib.h>

#define EXIGE(cond)                                                  \
    do {                                                             \
        if (!(cond)) {                                               \
            printf("Línea %d: no se cumple %s\n", __LINE__, #cond);  \
            exit(1);                                                 \
        }                                                            \
    } while (0)

int dividir(int a, int b) {
    EXIGE(b != 0);
    return a / b;
}

int main(void) {
    printf("%d\n", dividir(10, 2));
    printf("%d\n", dividir(10, 0));
    return 0;
}`);
b.ex('03-funciones/macros');b.ex('03-funciones/macros_x','X-macros','Una lista, y de ella salen el enum y sus nombres');b.practice('macro');b.reto('macrosegura')});
bank('macros',['Con `#define DOBLE(x) x + x`, ¿cuánto da `3 * DOBLE(2)`?',['8','12','10','6'],'Queda `3 * 2 + 2` = 8. Faltan los paréntesis exteriores.'],['¿Cuándo se expanden las macros?',['Antes de compilar','Al ejecutar','Al enlazar','Al llamar a la función'],'El compilador nunca ve el nombre de la macro.'],['¿Para qué se usa `do { … } while (0)` en una macro?',['Para que se comporte como una sola instrucción','Para repetirla','Para que sea más rápida','Para evitar que se expanda'],'Así `if (x) MACRO(); else …` funciona.']);

lesson('modulos','N','Cabeceras y varios archivos','Partir un programa grande sin que se rompa.',b=>{
b.easy('Dicho fácil','La cabecera `.h` es la carta del restaurante: dice qué hay y cómo pedirlo. El `.c` es la cocina. Quien usa tu módulo solo lee la carta.');
b.sim('pila.h','La carta: declaraciones y nada más',codeView(EX['03-funciones/modulo/pila.h'].c));b.sim('pila.c','La cocina: incluye su propia cabecera para que el compilador compruebe que coinciden',codeView(EX['03-funciones/modulo/pila'].c));b.sim('main.c','Quien lo usa',codeView(EX['03-funciones/modulo/main'].c));
b.p('Se compila cada `.c` por separado y se enlaza: `gcc -c pila.c`, `gcc -c main.c`, `gcc pila.o main.o -o programa`. Si solo cambias `main.c`, no hace falta recompilar el otro.');
b.key('La guarda','`#ifndef PILA_H / #define PILA_H / … / #endif` evita que la cabecera se copie dos veces cuando varios archivos la incluyen. `#pragma once` hace lo mismo y lo aceptan todos los compiladores habituales.');
b.err('Qué no va en un .h','Definiciones de variables o de funciones normales. Si dos `.c` incluyen esa cabecera, el enlazador se queja: `multiple definition`. En la cabecera va `extern int total;` y en un solo `.c`, `int total;`.');
b.h('make');b.p('Un `Makefile` guarda las órdenes y recompila solo lo que ha cambiado:');b.code(R`CFLAGS = -std=c17 -Wall -Wextra -g

programa: main.o pila.o
	gcc $^ -o $@

main.o: main.c pila.h
pila.o: pila.c pila.h

clean:
	rm -f *.o programa`)});
bank('modulos',['¿Qué va en el archivo `.h`?',['Prototipos, tipos y macros','El código de todas las funciones','Las variables globales con su valor','La función main'],'Las definiciones van en un único `.c`.'],['`#include "pila.h"` con comillas busca primero…',['En la carpeta de tu proyecto','En las carpetas del sistema','En internet','En el ejecutable'],'Con `< >` va directo a las del sistema.'],['Dos `.c` definen una función `int ayuda(void)`. ¿Qué ocurre al enlazar?',['`multiple definition`: hazlas static o cámbiales el nombre','Se usa la primera','Se usa la última','Se unen las dos'],'Los nombres no static son visibles para todo el programa.']);

lesson('azar','N','Números aleatorios','Que en realidad no lo son, y por qué eso es útil.',b=>{
b.easy('Dicho fácil','`rand()` es una lista larguísima de números ya decidida. `srand(semilla)` elige por dónde empezar a leerla. Misma semilla, misma partida: perfecto para repetir un fallo, pésimo para contraseñas.');
b.sim('¿Se nota el patrón?','Un generador malo dibuja rayas; uno bueno, niebla',J.azar());
b.key('Receta','- `srand((unsigned)time(NULL))` **una vez**, al principio de `main`. Dentro de un bucle repetiría el mismo número durante un segundo.\n- Dado de 1 a 6: `1 + rand() % 6`.\n- Entre a y b: `a + rand() % (b - a + 1)`.\n- El resto favorece un poco a los números bajos. Para repartir igual, descarta la cola, como hace el ejemplo.');
b.ex('03-funciones/aleatorios');
b.h('Calcular con el azar');b.sim('π a base de dardos','La proporción que cae dentro del cuarto de círculo es π/4',J.pi());b.ex('03-funciones/montecarlo_pi');
b.err('Seguridad','Nunca uses `rand` para claves, sorteos con dinero o tokens: viendo unos pocos números se predicen los siguientes. En Linux se usa `getrandom()`, y en forense este fallo es una pista valiosa.');b.practice('azarango')});
bank('azar',['Un programa sin `srand` lanza un dado 5 veces. Al ejecutarlo de nuevo…',['Salen los mismos números','Salen otros','Siempre salen seises','No compila'],'Sin `srand`, la semilla es 1.'],['¿Qué rango da `10 + rand() % 5`?',['De 10 a 14','De 10 a 15','De 0 a 15','De 5 a 10'],'El resto va de 0 a 4.'],['¿Por qué no usar `rand` para generar contraseñas?',['Es predecible si adivinas la semilla','Es demasiado lento','Solo da números negativos','Repite cada 6 números'],'Si la semilla es la hora, hay solo 86 400 posibilidades por día.']);
}
