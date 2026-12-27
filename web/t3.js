// ───────── lecciones 9 y 10: procesos, hilos y concurrencia ─────────
{const R=String.raw,PT='#include <pthread.h>\n#include <stdio.h>\n\n',PR='#include <stdio.h>\n#include <sys/wait.h>\n#include <unistd.h>\n\n';
lesson('fork','U','fork: un proceso se convierte en dos','La llamada que se hace una vez y vuelve dos.',b=>{
b.easy('Dicho fácil','`fork` fotocopia el programa entero: variables, archivos abiertos y hasta la línea por la que va. A partir de ahí hay dos, cada uno con su memoria. ¿Cómo saben cuál es cuál? Por el papelito que les devuelve `fork`: al hijo le da **0** y al padre el número del hijo.');
b.c('Padre e hijo','Avanza paso a paso. Elige «al azar» y verás que el orden cambia',PR+R`int main(void) {
    int x = 1;
    pid_t pid = fork();
    if (pid < 0) {
        perror("fork");
        return 1;
    }
    if (pid == 0) {
        x += 10;
        printf("hijo:  x = %d\n", x);
        return 0;
    }
    wait(NULL);          // espera a que el hijo termine
    printf("padre: x = %d\n", x);
    return 0;
}`);
b.p('El hijo cambió su `x` y el padre no se enteró: tienen memorias separadas. El sistema es listo y no copia nada hasta que alguien escribe (copia al escribir).');
b.sim('¿Cuántos procesos salen?','Predice antes de mirar',J.fork());
b.err('El texto que sale dos veces','`printf` guarda en un búfer. Si haces `fork` antes de que se vacíe, el hijo se lleva una copia del texto pendiente y los dos lo imprimen. Con la salida a un archivo pasa hasta con `\\n`. Solución: `fflush(stdout)` antes del `fork`.');
b.ex('09-procesos/fork_basico');b.ex('09-procesos/memoria_separada');b.ex('09-procesos/bufer_duplicado');b.practice('forks')});
bank('fork',['¿Qué recibe el hijo como resultado de `fork()`?',['0','Su propio pid','El pid del padre','1'],'El padre recibe el pid del hijo. El hijo usa `getpid()` y `getppid()`.'],['¿Cuántos procesos hay en total tras dos `fork();` seguidos?',['4','3','2','8'],'Cada proceso existente se duplica en cada fork.'],['El hijo hace `x = 5`. ¿Qué ve el padre?',['Su x de siempre','5','0','Un error'],'Para compartir hace falta una tubería, memoria compartida u otro mecanismo.']);

lesson('esperar','U','wait, zombis y exec','Esperar a los hijos, y convertir un proceso en otro programa.',b=>{
b.p('Cuando un hijo termina, el sistema guarda su código de salida hasta que el padre lo recoge con `wait`. Mientras tanto es un **zombi**: no gasta memoria, pero ocupa un número de proceso. Si el padre muere antes, el hijo queda **huérfano** y lo adopta el proceso 1.');
b.table(['Macro','Qué dice'],[['`WIFEXITED(e)`','¿Terminó por su propio pie?'],['`WEXITSTATUS(e)`','Su código de salida, de 0 a 255'],['`WIFSIGNALED(e)`','¿Lo mató una señal?'],['`WTERMSIG(e)`','Cuál: 11 es un segmentation fault, 9 es kill']]);
b.ex('09-procesos/esperar_hijos');
b.h('exec');b.p('`exec` **sustituye** el programa del proceso por otro, conservando el pid y los archivos abiertos. Si funciona, no vuelve. La pareja `fork` + `exec` es como tu terminal lanza cada orden.');
b.table(['Variante','Argumentos','Busca en PATH'],[['`execl`','uno a uno, acabados en NULL','no'],['`execlp`','uno a uno','sí'],['`execv`','en un array','no'],['`execvp`','en un array','sí']]);
b.ex('09-procesos/ejecutar');b.practice('esperas','forkvar');b.reto('hijoscod')});
bank('esperar',['¿Qué es un proceso zombi?',['Uno terminado cuyo código nadie ha recogido','Uno que no responde','Uno sin padre','Uno que gasta mucha CPU'],'Desaparece al hacer `wait`.'],['¿Qué se ejecuta detrás de un `execlp` que ha ido bien?',['Nada: el programa ya es otro','La línea siguiente','El hijo','main otra vez'],'Por eso detrás solo se pone el tratamiento del error.'],['Un hijo hace `return 256;`. ¿Qué da WEXITSTATUS?',['0','256','1','-1'],'Solo se conservan 8 bits.']);

lesson('tuberias','U','Tuberías y redirección','Cómo se hablan dos procesos, y qué hace la terminal con `|` y `>`.',b=>{
b.easy('Dicho fácil','Una tubería es un tubo con dos bocas: por `fd[1]` se mete y por `fd[0]` se saca. Se crea **antes** del `fork`, para que los dos tengan las bocas. Después, cada uno cierra la que no usa.');
b.c('El hijo calcula, el padre recibe','Fíjate en quién espera a quién',PR+R`int main(void) {
    int fd[2];
    if (pipe(fd) < 0) return 1;
    if (fork() == 0) {
        close(fd[0]);                    // el hijo no lee
        for (int i = 1; i <= 3; i++) {
            int c = i * i;
            write(fd[1], &c, sizeof c);
        }
        close(fd[1]);
        return 0;
    }
    close(fd[1]);                        // el padre no escribe
    int n;
    while (read(fd[0], &n, sizeof n) == sizeof n) printf("recibo %d\n", n);
    close(fd[0]);
    wait(NULL);
    printf("fin\n");
    return 0;
}`);
b.err('El programa que no termina nunca','`read` devuelve 0 cuando **todos** los extremos de escritura están cerrados. Si el padre se olvida de cerrar el suyo, se espera a sí mismo para siempre. Borra `close(fd[1]);` del padre y ejecútalo.');
b.h('dup2 y la terminal');b.p('Las entradas y salidas son números: 0 teclado, 1 pantalla, 2 errores. `dup2(fd, 1)` hace que el 1 apunte a otro sitio. Así, `ls > lista.txt` abre el archivo, hace `dup2` y luego `exec`: `ls` ni se entera.');
b.ex('09-procesos/tuberia');b.ex('09-procesos/redireccion');b.ex('09-procesos/reparto_trabajo');b.ex('09-procesos/mini_shell','Una terminal diminuta','Junta todo: fork, exec, pipe, dup2 y wait');b.reto('pipeida')});
bank('tuberias',['En `int fd[2]; pipe(fd);`, ¿por dónde se lee?',['`fd[0]`','`fd[1]`','Por los dos','Por ninguno'],'Como la entrada estándar es 0 y la salida 1.'],['`read` de una tubería vacía con escritores abiertos…',['Se bloquea esperando','Devuelve 0','Devuelve -1','Cierra la tubería'],'Devuelve 0 solo cuando ya no queda ningún escritor.'],['¿Qué hace `dup2(f, 1)`?',['Todo lo que se escriba en la salida estándar va a f','Copia el archivo f','Duplica el proceso','Cierra f'],'Es la redirección `>`.']);

lesson('senales','U','Señales','Un toque en el hombro que puede llegar en cualquier momento.',b=>{
b.table(['Señal','Cuándo','Por defecto'],[['SIGINT (2)','Ctrl + C','Termina'],['SIGTERM (15)','`kill pid`: pide terminar con educación','Termina'],['SIGKILL (9)','`kill -9`: no se puede capturar','Termina sin remedio'],['SIGSEGV (11)','Acceso a memoria ajena','Termina'],['SIGCHLD (17)','Ha terminado un hijo','Se ignora'],['SIGALRM (14)','Suena la alarma pedida con `alarm`','Termina'],['SIGPIPE (13)','Escribes en una tubería sin lectores','Termina']]);
b.p('Con `sigaction` pones tu propio manejador. Como puede interrumpir en mitad de cualquier línea, incluso dentro de `malloc`, casi nada es seguro ahí dentro: ni `printf` ni `malloc`. Lo correcto es levantar una bandera y tratarla en el bucle principal.');
b.code(R`static volatile sig_atomic_t salir = 0;

static void al_pulsar(int s) {
    (void)s;
    salir = 1;            // solo esto
}
…
while (!salir) trabajar();
guardar_y_cerrar();`);
b.ex('09-procesos/senales')});
bank('senales',['¿Qué señal no se puede capturar ni ignorar?',['SIGKILL','SIGINT','SIGTERM','SIGCHLD'],'SIGSTOP tampoco.'],['¿Por qué no llamar a `printf` en un manejador?',['Puede haber interrumpido a otro printf a medias y bloquearse o corromperse','Porque es lento','Porque no se ve','Sí se puede siempre'],'No es una función segura ante señales. `write` sí lo es.'],['¿De qué tipo debe ser la bandera?',['`volatile sig_atomic_t`','`int`','`char *`','`static double`'],'Garantiza que se escribe de una vez y que el compilador la vuelve a leer.']);

lesson('compartida','U','Memoria compartida','La vía más rápida, y la puerta a los problemas del próximo tema.',b=>{
b.p('Con `mmap(…, MAP_SHARED | MAP_ANONYMOUS, …)` antes del `fork`, padre e hijo ven **los mismos bytes**. No hay copias: es lo más rápido. Pero ahora los dos pueden escribir a la vez, y hace falta coordinarse, por ejemplo con un semáforo.');
b.table(['','Proceso','Hilo'],[['Memoria','Propia','Compartida con los demás hilos'],['Si uno cae','Los demás siguen','Caen todos'],['Crearlo','Más caro','Barato'],['Comunicarse','Tuberías, sockets, memoria compartida','Leer y escribir variables'],['Peligro principal','Coordinar mensajes','Condiciones de carrera'],['Lo usan','Navegadores (una pestaña, un proceso), bases de datos','Servidores web, juegos, cálculo']]);
b.ex('09-procesos/memoria_compartida');b.note('Ya tienes la base','En la siguiente parte, varios hilos comparten toda la memoria desde el principio. Es el corazón del curso: tómatelo con calma.')});
bank('compartida',['¿Por qué los navegadores usan un proceso por pestaña?',['Si una cae o la atacan, no arrastra a las demás','Porque los hilos no existen en Windows','Porque gasta menos memoria','Para ir en orden'],'El precio es más memoria y una comunicación más lenta.'],['¿Qué comparten dos hilos del mismo proceso?',['El montón, las globales y los archivos abiertos','La pila y los registros','Nada','Solo el código'],'Cada hilo tiene su propia pila y sus registros.'],['¿Qué hace falta además de `mmap` para que dos procesos escriban en el mismo contador?',['Sincronizar: un semáforo o un atómico compartido','Un fork más','Nada','Un archivo'],'Compartir memoria trae las carreras.']);

// ── hilos
lesson('concurrencia','H','La idea de la concurrencia','Muchas manos, una cocina y un límite que no se puede saltar.',b=>{
b.easy('Dicho fácil','Un cocinero que alterna entre la sopa y el postre es **concurrencia**: varias tareas en marcha. Dos cocineros a la vez es **paralelismo**. Con dos cocineros vas más deprisa, hasta que los dos quieren el mismo cuchillo.');
b.p('Se usan hilos para dos cosas: **ir más rápido** repartiendo cálculo entre núcleos, y **no quedarse parado** mientras se espera al disco, a la red o a una persona.');
b.h('La ley de Amdahl');b.p('Si una parte del programa no se puede repartir, esa parte manda. Con un 10 % sin repartir, ni con infinitos núcleos pasarás de 10 veces más rápido.');b.p('$$S(n) = \\frac{1}{(1 − p) + \\frac{p}{n}}$$');
b.sim('Cuánto se gana de verdad','Mueve la parte que se puede repartir',J.amdahl());
b.h('Lo que hace difícil la concurrencia');b.p('El planificador decide qué hilo avanza en cada instante, y no te pregunta. Con dos hilos de 10 pasos hay 184 756 órdenes posibles. Tu programa debe estar bien en **todos**, no solo en los que salgan al probarlo.');b.practice('amdahl')});
bank('concurrencia',['Un programa tiene un 80 % paralelizable. ¿Máximo con infinitos núcleos?',['5 veces más rápido','80 veces','20 veces','Infinito'],'1 / 0,2 = 5.'],['Con un solo núcleo, ¿tienen sentido los hilos?',['Sí: mientras uno espera al disco, otro avanza','No, nunca','Solo si hay GPU','Solo con procesos'],'Es concurrencia sin paralelismo.'],['Tu programa con hilos ha funcionado 1000 veces. ¿Es correcto?',['No se sabe: el orden malo puede salir en la 1001','Sí','Sí, si usa mutex','Sí, si es rápido'],'Hay que razonar que es correcto y usar detectores como ThreadSanitizer.']);

lesson('crearhilos','H','Crear hilos y recoger resultados','`pthread_create`, `pthread_join` y cómo pasarles datos sin meter la pata.',b=>{
b.c('Dos hilos','Pulsa Paso varias veces. Cada hilo tiene su color y su propia pila',PT+R`void *saludar(void *arg) {
    const char *quien = arg;
    for (int i = 0; i < 3; i++) printf("%s %d\n", quien, i);
    return NULL;
}

int main(void) {
    pthread_t a, b;
    pthread_create(&a, NULL, saludar, "Ana");
    pthread_create(&b, NULL, saludar, "Bruno");
    pthread_join(a, NULL);
    pthread_join(b, NULL);
    printf("fin\n");
    return 0;
}`,{sched:'azar'});
b.p('- La función recibe un `void *` y devuelve otro. Para pasar varios datos, un struct.','- `pthread_join` espera a que acabe y libera sus recursos. Sin él, cuando `main` termina, muere todo el proceso.','- Para devolver resultados, deja que el hilo los escriba en su struct. **Nunca** devuelvas la dirección de una variable local suya.','- Compila con `-pthread`.');
b.err('El fallo del &i','Todos los hilos reciben la dirección **de la misma** variable i, que sigue cambiando mientras arrancan.');
b.c('¿Quién soy?','Ejecuta varias veces con «Otro azar». Arréglalo con un array de ids',PT+R`void *quien(void *arg) {
    int id = *(int *)arg;
    printf("soy el %d\n", id);
    return NULL;
}

int main(void) {
    pthread_t h[3];
    for (int i = 0; i < 3; i++) pthread_create(&h[i], NULL, quien, &i);
    for (int i = 0; i < 3; i++) pthread_join(h[i], NULL);
    return 0;
}`,{sched:'azar'});
b.ex('10-hilos/hola_hilos');b.ex('10-hilos/devolver_datos');b.reto('sumapar')});
bank('crearhilos',['¿Qué pasa si main hace `return` sin `pthread_join`?',['Termina el proceso y los hilos mueren a medias','Los hilos siguen solos','Se espera automáticamente','Error de compilación'],'Con `pthread_exit(NULL)` en main sí seguirían.'],['¿Qué tiene cada hilo para él solo?',['Su pila y sus registros','El montón','Las variables globales','Los archivos abiertos'],'Por eso las locales no necesitan mutex, mientras no des su dirección.'],['Dos hilos con `join` en orden a, b. ¿Terminan en ese orden?',['No: join solo decide en qué orden los espera main','Sí','Solo con mutex','Solo si a es más corto'],'Si b acabó antes, su join vuelve al instante.']);

lesson('carreras','H','Condiciones de carrera','El fallo que aparece los martes de luna llena. Aquí lo provocas tú.',b=>{
b.p('`contador++` parece un paso y son tres: **leer** el valor, **sumar** y **escribir**. Si dos hilos leen el mismo 5, los dos escriben 6 y se pierde una suma.');
b.c('Tú eres el planificador','Dos hilos suman 1 cada uno. Consigue que el resultado final sea 1 en vez de 2',PT+R`int contador = 0;

void *sumar(void *arg) {
    int copia = contador;    // leer
    copia = copia + 1;       // sumar
    contador = copia;        // escribir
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
}`,{sched:'manual',goal:m=>m.end&&m.end.kind==='ok'&&m.out().trim()==='1'?'Has perdido una suma. Los dos hilos leyeron el 0 antes de que ninguno escribiera. En un ordenador real esto ocurre solo, de vez en cuando.':null});
b.easy('Cómo hacerlo','Pulsa Paso hasta que aparezcan A y B. Después usa los botones «Avanzar»: lleva a A hasta que haya leído, cambia a B y llévalo también. Al final, que terminen los tres.');
b.h('Todos los órdenes posibles, en 3D');b.p('Cada eje es el avance de un hilo y cada camino, una ejecución. La zona roja es donde dos hilos están a la vez en la sección crítica. Con mutex, esa zona es un bloque macizo que hay que rodear.');b.sim('El cubo de los entrelazados','Gira el cubo y lanza caminos con y sin mutex',J.cubo());
b.key('Definición exacta','Hay **carrera de datos** cuando dos hilos acceden a la misma variable, al menos uno escribe y nada los ordena. En C es comportamiento indefinido: no solo se pierden sumas, el compilador puede hacer cualquier cosa.');
b.err('volatile no arregla nada','`volatile` obliga a leer de memoria, pero no hace que leer, sumar y escribir sean un solo paso. Usa mutex o atómicos.');
b.ex('10-hilos/carrera',null,null,{sched:'azar'});b.practice('carrera')});
bank('carreras',['¿Cuándo NO hay carrera de datos?',['Cuando varios hilos solo leen la misma variable','Cuando uno lee y otro escribe','Cuando los dos escriben el mismo valor','Cuando la variable es un int'],'Sin escrituras, no hay conflicto.'],['Dos hilos hacen `x++` una vez cada uno desde x = 0, sin protección. ¿Qué puede quedar?',['1 o 2','Solo 2','0, 1 o 2','Solo 1'],'Si se solapan, se pierde una. El 0 no puede ser: alguien escribe.'],['¿Qué herramienta detecta carreras en tu ordenador?',['`-fsanitize=thread`','`-fsanitize=address`','`-O3`','`strace`'],'ThreadSanitizer avisa aunque el resultado haya salido bien.']);

lesson('mutex','H','Mutex: de uno en uno','Un baño con pestillo.',b=>{
b.easy('Dicho fácil','`pthread_mutex_lock` es entrar y echar el pestillo. Si está ocupado, esperas en la puerta durmiendo, sin gastar. `unlock` es salir y dejar pasar al siguiente. La **sección crítica** es lo que haces dentro: que sea corto.');
b.c('Con pestillo','Prueba a romperlo eligiendo tú el orden: no podrás',PT+R`int contador = 0;
pthread_mutex_t m = PTHREAD_MUTEX_INITIALIZER;

void *sumar(void *arg) {
    for (int i = 0; i < 2; i++) {
        pthread_mutex_lock(&m);
        int copia = contador;
        contador = copia + 1;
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
}`,{sched:'manual'});
b.key('Buenas prácticas','- El mutex protege **datos**, no código. Escribe al lado de los datos qué mutex los guarda.\n- **Todos** los accesos, también las lecturas, van con el mismo mutex.\n- Dentro, lo mínimo: nada de leer del disco o dormir.\n- Cada salida de la función debe soltarlo, también las de error.');
b.err('Lo que se olvida','Hacer `return` con el mutex cogido deja a todos esperando para siempre. Y un mutex normal cogido dos veces por el mismo hilo se bloquea a sí mismo.');
b.c('Comprobar y actuar','Cada función está protegida, pero el conjunto no. ¿Ves por qué el saldo acaba negativo?',PT+R`int saldo = 100;
pthread_mutex_t m = PTHREAD_MUTEX_INITIALIZER;

int leer(void) {
    pthread_mutex_lock(&m);
    int s = saldo;
    pthread_mutex_unlock(&m);
    return s;
}
void sacar(int n) {
    pthread_mutex_lock(&m);
    saldo -= n;
    pthread_mutex_unlock(&m);
}
void *cajero(void *arg) {
    if (leer() >= 80) sacar(80);   // entre las dos llamadas puede colarse otro
    return NULL;
}

int main(void) {
    pthread_t a, b;
    pthread_create(&a, NULL, cajero, NULL);
    pthread_create(&b, NULL, cajero, NULL);
    pthread_join(a, NULL);
    pthread_join(b, NULL);
    printf("saldo %d\n", saldo);
    return 0;
}`,{sched:'azar'});
b.p('Aquí no hay carrera de **datos**, pero sí de **lógica**. Comprobar y sacar tienen que estar dentro del mismo cierre.');b.ex('10-hilos/mutex');b.reto('carrerafix')});
bank('mutex',['¿Qué hace un hilo que pide un mutex ocupado?',['Se duerme hasta que se libere','Da error','Entra igual','Gasta CPU en un bucle'],'El que gasta CPU esperando es el cerrojo giratorio.'],['¿Hay que proteger también las lecturas?',['Sí, si otro hilo puede escribir','No, leer es seguro','Solo en double','Solo en arrays'],'Leer mientras otro escribe es carrera de datos.'],['Una lista protegida con un mutex va lenta con 16 hilos. ¿Qué haces primero?',['Sacar del cierre todo lo que no toque la lista','Quitar el mutex','Poner más hilos','Usar volatile'],'Cuanto más corta la sección crítica, menos se estorban.']);

lesson('condiciones','H','Variables de condición','Esperar a que pase algo sin preguntar todo el rato.',b=>{
b.easy('Dicho fácil','Esperas un paquete. Puedes asomarte a la puerta cada segundo (espera activa: cansa y no sirve) o echarte una siesta y que el timbre te despierte. `pthread_cond_wait` es la siesta; `pthread_cond_signal`, el timbre.');
b.p('`pthread_cond_wait(&c, &m)` hace tres cosas de golpe: **suelta** el mutex, **duerme** y, al despertar, **vuelve a coger** el mutex antes de seguir. Si no lo soltara, nadie podría cambiar lo que esperas.');
b.sim('Productor y consumidor','Cambia las velocidades y el tamaño del búfer: mira quién se duerme',J.bufer());
b.err('Siempre while, nunca if','Al despertar, la condición puede haber dejado de cumplirse: otro hilo se adelantó, o fue un despertar espurio, que el estándar permite. Hay que volver a mirar.');
b.c('El if traicionero','Tres hilos y un solo dato. Con «al azar», busca una ejecución en la que alguien saque de un búfer vacío. Después cambia if por while',PT+R`pthread_mutex_t m = PTHREAD_MUTEX_INITIALIZER;
pthread_cond_t hay = PTHREAD_COND_INITIALIZER;
int cajas = 0;

void *coger(void *arg) {
    pthread_mutex_lock(&m);
    if (cajas == 0) pthread_cond_wait(&hay, &m);
    cajas--;
    if (cajas < 0) printf("¡He cogido una caja que no existe!\n");
    pthread_mutex_unlock(&m);
    return NULL;
}

void *traer(void *arg) {
    for (int i = 0; i < 2; i++) {
        pthread_mutex_lock(&m);
        cajas++;
        pthread_cond_broadcast(&hay);
        pthread_mutex_unlock(&m);
    }
    return NULL;
}

int main(void) {
    pthread_t a, b, c;
    pthread_create(&a, NULL, coger, NULL);
    pthread_create(&b, NULL, coger, NULL);
    pthread_create(&c, NULL, traer, NULL);
    pthread_join(a, NULL);
    pthread_join(b, NULL);
    pthread_join(c, NULL);
    printf("quedan %d\n", cajas);
    return 0;
}`,{sched:'azar'});
b.key('La plantilla','`lock` → `while (!condición) wait` → trabajar → `signal` → `unlock`. `signal` despierta a uno y `broadcast` a todos: si dudas, `broadcast` es siempre correcto.');
b.ex('10-hilos/productor_consumidor');b.practice('bufer');b.reto('pingpong','colablo')});
bank('condiciones',['¿Qué hace `pthread_cond_wait` con el mutex?',['Lo suelta al dormir y lo recupera al despertar','Lo mantiene cogido','Lo destruye','Lo suelta para siempre'],'Y soltar y dormir ocurren como un solo paso: así no se pierde el aviso.'],['¿Qué pasa si haces `signal` y nadie está esperando?',['Se pierde: la condición no recuerda avisos','Se guarda para el siguiente','Da error','Se bloquea'],'Por eso siempre va acompañada de una variable que sí recuerda. Un semáforo, en cambio, cuenta.'],['¿Por qué `while` y no `if` alrededor de wait?',['Porque al despertar puede que ya no se cumpla','Por velocidad','Porque if no compila','Para repetir el trabajo'],'Otro hilo pudo adelantarse, y existen los despertares espurios.']);

lesson('semaforos','H','Semáforos','Un contador que hace esperar cuando llega a cero.',b=>{
b.easy('Dicho fácil','El cartel de un aparcamiento: «quedan 3». Al entrar baja uno (`sem_wait`); si pone 0, esperas en la barrera. Al salir sube uno (`sem_post`).');
b.table(['','Mutex','Semáforo'],[['Valor','Libre u ocupado','Cualquier número ≥ 0'],['¿Quién lo suelta?','El mismo que lo cogió','Cualquiera'],['¿Recuerda avisos?','No hace falta','Sí: cuenta los post'],['Sirve para','Proteger datos','Aforos y avisos entre hilos']]);
b.c('Que B espere a A','Un semáforo a 0 como señal de salida. Elige tú el orden',R`#include <pthread.h>
#include <semaphore.h>
#include <stdio.h>

sem_t listo;
int dato;

void *preparar(void *arg) {
    dato = 42;
    sem_post(&listo);      // ya puedes
    return NULL;
}
void *usar(void *arg) {
    sem_wait(&listo);      // espera al aviso
    printf("dato = %d\n", dato);
    return NULL;
}

int main(void) {
    pthread_t a, b;
    sem_init(&listo, 0, 0);
    pthread_create(&a, NULL, preparar, NULL);
    pthread_create(&b, NULL, usar, NULL);
    pthread_join(a, NULL);
    pthread_join(b, NULL);
    sem_destroy(&listo);
    return 0;
}`,{sched:'manual'});
b.h('Problema clásico: el estanque');b.p('Con tres semáforos se hace un productor y consumidor: `huecos` empieza en N, `llenos` en 0 y `mutex` en 1. Productor: `wait(huecos)`, `wait(mutex)`, mete, `post(mutex)`, `post(llenos)`. **Si cambias el orden de los dos primeros wait, se bloquea** cuando el búfer está lleno: te duermes con el mutex cogido.');
b.ex('10-hilos/semaforo_aforo');b.practice('semaforo')});
bank('semaforos',['Un semáforo empieza en 2 y tres hilos hacen `sem_wait`. ¿Cuántos pasan?',['2','3','1','0'],'El tercero espera a que alguien haga post.'],['¿Con qué valor se inicia un semáforo para avisar de «ya he terminado»?',['0','1','2','-1'],'Así, el que espera se bloquea hasta el post.'],['¿Puede un hilo hacer post de un semáforo que no ha esperado?',['Sí, y es la base de los avisos entre hilos','No','Solo main','Solo si vale 0'],'Con un mutex sería un error.']);

lesson('interbloqueo','H','Interbloqueo','Dos personas en un pasillo estrecho, cediéndose el paso para siempre.',b=>{
b.p('A tiene el mutex 1 y quiere el 2. B tiene el 2 y quiere el 1. Ninguno suelta. El programa no falla: se queda quieto. Hacen falta **cuatro condiciones a la vez**, y con romper una basta:');
b.table(['Condición','Cómo romperla'],[['Exclusión mutua','Usar datos que no haya que bloquear (copias, atómicos)'],['Retener y esperar','Coger todos los cerrojos de una vez, o ninguno'],['Sin expropiación','`pthread_mutex_trylock`: si no puedes, suelta lo que tienes'],['Espera circular','**Ordenar los cerrojos** y cogerlos siempre en ese orden']]);
b.c('Provócalo','Elige tú el orden hasta que nadie pueda avanzar',PT+R`pthread_mutex_t tenedor = PTHREAD_MUTEX_INITIALIZER;
pthread_mutex_t cuchillo = PTHREAD_MUTEX_INITIALIZER;

void *ana(void *arg) {
    pthread_mutex_lock(&tenedor);
    pthread_mutex_lock(&cuchillo);
    printf("Ana come\n");
    pthread_mutex_unlock(&cuchillo);
    pthread_mutex_unlock(&tenedor);
    return NULL;
}
void *bruno(void *arg) {
    pthread_mutex_lock(&cuchillo);
    pthread_mutex_lock(&tenedor);
    printf("Bruno come\n");
    pthread_mutex_unlock(&tenedor);
    pthread_mutex_unlock(&cuchillo);
    return NULL;
}

int main(void) {
    pthread_t a, b;
    pthread_create(&a, NULL, ana, NULL);
    pthread_create(&b, NULL, bruno, NULL);
    pthread_join(a, NULL);
    pthread_join(b, NULL);
    return 0;
}`,{sched:'manual',goal:m=>m.end&&m.end.kind==='dead'?'Interbloqueo conseguido. Ana tiene el tenedor y quiere el cuchillo; Bruno, al revés. Ahora cambia el orden en bruno y comprueba que ya es imposible.':null});
b.key('Primos del interbloqueo','- **Livelock**: los dos ceden y reintentan a la vez, sin parar. Se mueven, pero no avanzan. Se arregla esperando un tiempo al azar.\n- **Inanición**: uno nunca consigue el turno porque los demás se le adelantan.\n- **Inversión de prioridad**: uno importante espera a uno que no lo es. Le pasó a la sonda Mars Pathfinder en 1997.');
b.ex('10-hilos/interbloqueo_resuelto');b.practice('bloqueo');b.reto('abrazo')});
bank('interbloqueo',['La solución más usada en la práctica es…',['Coger los cerrojos siempre en el mismo orden','Usar más hilos','Poner sleep','Reiniciar el programa'],'Rompe la espera circular.'],['Transferir de la cuenta a a la b y a la vez de b a a, bloqueando «origen, destino». ¿Qué pasa?',['Puede haber interbloqueo','Es seguro','Se pierde dinero','No compila'],'Cada uno coge un cerrojo distinto primero. Ordena por número de cuenta.'],['¿Cómo ves un interbloqueo en un programa real?',['`gdb -p pid` y `thread apply all bt`: cada hilo parado en un lock','Con printf al final','Con -O2','Reiniciando'],'ThreadSanitizer también avisa de órdenes inconsistentes.']);

lesson('filosofos','H','Los cinco filósofos','El problema más famoso de la concurrencia, en marcha.',b=>{
b.p('Cinco filósofos alrededor de una mesa, un tenedor entre cada dos. Para comer hacen falta los dos tenedores vecinos. Lo planteó Dijkstra en 1965 para explicar el interbloqueo.');
b.sim('La mesa','Prueba las cuatro estrategias y espera a ver qué pasa con la primera',J.filosofos());
b.table(['Estrategia','¿Bloqueo?','Detalle'],[['Todos la izquierda primero','Sí','Si todos cogen a la vez, espera circular'],['El último, al revés','No','Rompe el círculo'],['Como mucho 4 sentados','No','Un semáforo a N − 1'],['Coger los dos o ninguno','No, pero puede haber inanición','Un mutex y una condición por filósofo']]);
b.ex('10-hilos/filosofos')});
bank('filosofos',['¿Por qué basta con que un filósofo coja los tenedores al revés?',['Ya no puede formarse el círculo de esperas','Come más rápido','Hay un tenedor más','No basta'],'Equivale a numerar los tenedores y cogerlos siempre de menor a mayor.'],['Con un semáforo a 4 para 5 filósofos…',['Siempre hay al menos uno que consigue los dos','Uno nunca come','Puede bloquearse','Comen cuatro a la vez'],'Con 4 personas y 5 tenedores, a alguien le tocan 2.'],['¿Cuántos pueden comer a la vez como máximo?',['2','5','3','4'],'Con 5 tenedores, dos parejas y sobra uno.']);

lesson('barreras','H','Barreras y lectores y escritores','Dos patrones que no se arreglan bien con un mutex pelado.',b=>{
b.p('**Barrera**: nadie pasa a la fase siguiente hasta que llegan todos. Se usa en simulaciones: cada hilo calcula su trozo del instante t, esperan, y todos siguen con t + 1.');b.ex('10-hilos/barrera');
b.p('**Lectores y escritores**: que muchos lean a la vez no molesta a nadie; escribir exige soledad. `pthread_rwlock_rdlock` y `pthread_rwlock_wrlock`. Compensa cuando se lee mucho y se escribe poco. Si no paran de llegar lectores, un escritor puede pasar hambre.');b.ex('10-hilos/lectores_escritores');
b.h('Cada hilo con lo suyo');b.p('La mejor forma de no pelearse es no compartir. `_Thread_local` da una copia de la variable a cada hilo y `pthread_once` garantiza una sola inicialización.');b.ex('10-hilos/por_hilo')});
bank('barreras',['Una barrera para 4 hilos y solo llegan 3. ¿Qué pasa?',['Esperan para siempre','Pasan los 3','Da error','Pasa el primero'],'El número tiene que ser exacto.'],['¿Cuándo conviene un rwlock?',['Muchas lecturas largas y pocas escrituras','Muchas escrituras','Siempre','Con un solo hilo'],'Tiene más coste que un mutex: si las secciones son muy cortas, no compensa.'],['¿Qué hace `_Thread_local int n;`?',['Cada hilo tiene su propia n','n es atómica','n es constante','Solo main la ve'],'`errno` es así: por eso no se mezclan los errores.']);

lesson('atomicos','H','Atómicos y modelo de memoria','Sin cerrojos, y con los ojos bien abiertos.',b=>{
b.p('`atomic_int` y `atomic_fetch_add` hacen que leer, sumar y escribir sean **un único paso** del procesador. Para un contador es más rápido que un mutex.');b.ex('10-hilos/atomicos');
b.h('Comparar e intercambiar');b.easy('Dicho fácil','«Si sigue valiendo lo que yo vi, pon esto; si no, dime cuánto vale ahora y lo vuelvo a intentar». Con esa sola instrucción (CAS) se construyen los mutex, las colas y casi toda la concurrencia.');
b.c('Un máximo entre varios hilos','El bucle CAS: mira, calcula, intenta y repite si alguien se adelantó',R`#include <pthread.h>
#include <stdatomic.h>
#include <stdio.h>

atomic_int mayor = 0;

void *probar(void *arg) {
    int mio = *(int *)arg;
    int visto = atomic_load(&mayor);
    while (mio > visto && !atomic_compare_exchange_weak(&mayor, &visto, mio)) {
        // visto ya trae el valor nuevo
    }
    return NULL;
}

int main(void) {
    int v[3] = {5, 9, 7};
    pthread_t h[3];
    for (int i = 0; i < 3; i++) pthread_create(&h[i], NULL, probar, &v[i]);
    for (int i = 0; i < 3; i++) pthread_join(h[i], NULL);
    printf("%d\n", atomic_load(&mayor));
    return 0;
}`,{sched:'manual'});
b.h('El orden no es el que escribes');b.p('El compilador y el procesador reordenan instrucciones para ir más rápido. En un hilo no se nota. Entre hilos, otro puede ver `listo = 1` antes que el dato. Por eso existen los órdenes de memoria:');
b.table(['Orden','Garantía','Úsalo para'],[['`memory_order_seq_cst`','Todos ven el mismo orden. Es el que hay por defecto','Casi todo'],['`release` al publicar y `acquire` al recoger','Lo escrito antes del release se ve después del acquire','Pasar datos de un hilo a otro'],['`relaxed`','Solo que la operación es de una pieza','Contadores de estadísticas']]);
b.ex('10-hilos/cola_sin_bloqueo','Cola sin mutex','Un productor y un consumidor con acquire y release');b.ex('10-hilos/cerrojo_giratorio');
b.h('Falsa compartición');b.p('Dos variables distintas pero vecinas viajan en la misma línea de caché de 64 bytes. Si cada hilo escribe la suya, los núcleos se roban la línea sin parar. Se arregla separándolas con `alignas(64)`. Puede dar 10 veces más velocidad sin tocar la lógica.');b.ex('10-hilos/falsa_comparticion');
b.err('Consejo de quien ya se quemó','Programar sin cerrojos es dificilísimo de hacer bien. Empieza siempre con un mutex, mide y pasa a atómicos solo si hace falta.')});
bank('atomicos',['`atomic_int x; x = x + 1;` ¿Es correcto entre hilos?',['No: son una lectura y una escritura atómicas separadas','Sí, porque x es atómica','No compila','Solo con un núcleo'],'`x++` o `atomic_fetch_add(&x, 1)` sí son un solo paso.'],['¿Qué garantiza release seguido de acquire?',['Quien ve el valor publicado ve también todo lo escrito antes','Que nadie más escribe','Que va más rápido','Que no hay caché'],'Es la forma correcta de publicar un dato con una bandera.'],['Dos contadores vecinos, uno por hilo, van lentísimos. ¿Qué es?',['Falsa compartición','Interbloqueo','Carrera de datos','Inanición'],'No hay fallo de lógica, solo una línea de caché que va y viene.']);

lesson('grupos','H','Grupos de hilos y reparto','Cómo se hace en serio: hilos fijos y una cola de tareas.',b=>{
b.p('Crear un hilo cuesta del orden de decenas de microsegundos y reserva memoria para su pila. Un servidor con miles de peticiones no crea miles de hilos: tiene unos pocos que cogen tareas de una cola. Es el productor y consumidor de antes con **funciones** dentro del búfer.');
b.ex('10-hilos/grupo_de_hilos');
b.table(['¿Cuántos hilos?','Si el trabajo es…'],[['Tantos como núcleos','Cálculo puro'],['Bastantes más','Esperar a disco o red'],['Uno por tarea','Casi nunca']]);
b.h('Divide y vencerás en paralelo');b.p('En mergesort las dos mitades son independientes: una para otro hilo y la otra para mí. Se limita la profundidad para no crear miles.');b.ex('10-hilos/ordenar_en_paralelo');
b.key('Reparto','Si los trozos cuestan lo mismo, reparte a partes iguales. Si no, trozos pequeños y que cada hilo pida otro al acabar.')});
bank('grupos',['¿Por qué se ejecuta la tarea con el mutex ya suelto?',['Si no, solo trabajaría un hilo a la vez','Para que sea atómica','Porque malloc lo exige','Por estilo'],'El mutex protege la cola, no la tarea.'],['¿Cómo se cierra un grupo de hilos con limpieza?',['Bandera de cierre, `broadcast` y `join` de todos','`pthread_kill`','`exit(0)`','Esperar 1 segundo'],'broadcast porque hay que despertarlos a todos.'],['Tienes 8 núcleos y cálculo puro. ¿Cuántos hilos?',['Unos 8','1','80','800'],'Más hilos solo añaden cambios de contexto.']);

lesson('depurarhilos','H','Depurar concurrencia','Método y herramientas para fallos que no se dejan ver.',b=>{
b.table(['Síntoma','Sospecha','Herramienta'],[['Resultado distinto cada vez','Carrera','`gcc -g -fsanitize=thread`'],['Se queda quieto con la CPU a 0 %','Interbloqueo o un signal perdido','`gdb -p PID`, `thread apply all bt`'],['Quieto con la CPU a 100 %','Espera activa o livelock','`top -H`, `perf top`'],['Con printf deja de fallar','Carrera: el printf cambia los tiempos','ThreadSanitizer, no printf'],['Más hilos, más lento','Contención o falsa compartición','`perf stat`, medir el tiempo dentro del mutex']]);
b.p('1. Escribe qué datos son compartidos y qué mutex guarda cada uno.','2. Reduce: menos hilos, menos datos, más vueltas.','3. Pasa ThreadSanitizer siempre, aunque «funcione».','4. Si no puedes explicar por qué es correcto, no lo es.');
b.c('Encuentra los dos fallos','Uno es una carrera y el otro deja a un hilo esperando para siempre. Corrígelos y ejecútalo con varios azares',PT+R`pthread_mutex_t m = PTHREAD_MUTEX_INITIALIZER;
pthread_cond_t c = PTHREAD_COND_INITIALIZER;
int listo = 0, total = 0;

void *trabajar(void *arg) {
    total += 5;
    pthread_mutex_lock(&m);
    listo++;
    if (listo == 1) pthread_cond_signal(&c);
    pthread_mutex_unlock(&m);
    return NULL;
}

int main(void) {
    pthread_t a, b;
    pthread_create(&a, NULL, trabajar, NULL);
    pthread_create(&b, NULL, trabajar, NULL);
    pthread_mutex_lock(&m);
    while (listo < 2) pthread_cond_wait(&c, &m);
    pthread_mutex_unlock(&m);
    printf("%d\n", total);
    pthread_join(a, NULL);
    pthread_join(b, NULL);
    return 0;
}`,{sched:'azar'});
b.easy('Pista','`total` se toca fuera del mutex. Y el aviso se da al llegar a 1, pero main espera a 2.');b.practice('diagnostico')});
bank('depurarhilos',['El fallo desaparece al añadir printf. ¿Qué indica?',['Que depende del orden: probablemente una carrera','Que printf lo ha arreglado','Que el fallo era de memoria','Nada'],'Se les llama heisenbugs: cambian al observarlos.'],['Programa quieto y CPU al 0 %: ¿qué es lo más probable?',['Todos los hilos esperan: interbloqueo o aviso perdido','Bucle infinito','Falta memoria','Falsa compartición'],'Al 100 % sería espera activa.'],['¿Se pueden usar a la vez `-fsanitize=thread` y `-fsanitize=address`?',['No: hay que compilar dos versiones','Sí','Solo en Windows','Solo con -O0'],'Son incompatibles entre sí.']);
}
