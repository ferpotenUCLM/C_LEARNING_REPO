# C, de cero a experto

Curso interactivo de C: desde `Hola mundo` hasta hilos, informática forense y C++.

**Web del curso: https://ferpotenuclm.github.io/C_LEARNING_REPO/**

La web lleva dentro un compilador de C: escribes código, avanzas línea a línea y ves la memoria, los procesos y los hilos. Son 78 lecciones, 26 juegos y simulaciones, 40 retos que se corrigen ejecutando tu código, exámenes con datos nuevos cada vez y un caso forense completo. También funciona sin conexión: descarga `index.html` y ábrelo.

## Áreas

Cada área tiene su carpeta en `main` y su propia rama, que contiene solo esos ejemplos.

| Área | Contenido | Archivos | Rama |
|---|---|---|---|
| [1 · Fundamentos](curso/01-fundamentos) | Tipos, bits, decimales, entrada y salida, operadores | 16 | [`tema/01-fundamentos`](https://github.com/ferpotenUCLM/C_LEARNING_REPO/tree/tema/01-fundamentos) |
| [2 · Control](curso/02-control) | if, switch, bucles | 12 | [`tema/02-control`](https://github.com/ferpotenUCLM/C_LEARNING_REPO/tree/tema/02-control) |
| [3 · Funciones y macros](curso/03-funciones) | Funciones, recursión, macros, cabeceras, azar | 13 | [`tema/03-funciones`](https://github.com/ferpotenUCLM/C_LEARNING_REPO/tree/tema/03-funciones) |
| [4 · Arrays y cadenas](curso/04-arrays-y-cadenas) | Arrays, matrices, textos, desbordamientos | 14 | [`tema/04-arrays-y-cadenas`](https://github.com/ferpotenUCLM/C_LEARNING_REPO/tree/tema/04-arrays-y-cadenas) |
| [5 · Punteros y memoria](curso/05-punteros-y-memoria) | Punteros, malloc, errores de memoria, arenas | 9 | [`tema/05-punteros-y-memoria`](https://github.com/ferpotenUCLM/C_LEARNING_REPO/tree/tema/05-punteros-y-memoria) |
| [6 · Structs y tipos](curso/06-structs-y-tipos) | struct, union, enum, relleno | 6 | [`tema/06-structs-y-tipos`](https://github.com/ferpotenUCLM/C_LEARNING_REPO/tree/tema/06-structs-y-tipos) |
| [7 · Ficheros y terminal](curso/07-ficheros-y-terminal) | Texto, binario, CSV, argumentos | 9 | [`tema/07-ficheros-y-terminal`](https://github.com/ferpotenUCLM/C_LEARNING_REPO/tree/tema/07-ficheros-y-terminal) |
| [8 · Estructuras de datos](curso/08-estructuras-de-datos) | Listas, árboles, hash, montículos, grafos | 9 | [`tema/08-estructuras-de-datos`](https://github.com/ferpotenUCLM/C_LEARNING_REPO/tree/tema/08-estructuras-de-datos) |
| [9 · Procesos Unix](curso/09-procesos) | fork, exec, tuberías, señales, memoria compartida | 11 | [`tema/09-procesos`](https://github.com/ferpotenUCLM/C_LEARNING_REPO/tree/tema/09-procesos) |
| [10 · Hilos y concurrencia](curso/10-hilos) | Carreras, mutex, condiciones, semáforos, atómicos | 17 | [`tema/10-hilos`](https://github.com/ferpotenUCLM/C_LEARNING_REPO/tree/tema/10-hilos) |
| [11 · Informática forense](curso/11-forense) | Hash, particiones, borrados, recuperación, XOR | 14 | [`tema/11-forense`](https://github.com/ferpotenUCLM/C_LEARNING_REPO/tree/tema/11-forense) |
| [12 · De C a C++](curso/12-cpp) | Referencias, RAII, plantillas, lambdas, hilos modernos | 27 | [`tema/12-cpp`](https://github.com/ferpotenUCLM/C_LEARNING_REPO/tree/tema/12-cpp) |

La rama [`archivo/original`](https://github.com/ferpotenUCLM/C_LEARNING_REPO/tree/archivo/original) conserva el repositorio tal como estaba antes de ordenarlo.

## Compilar y probar

```sh
gcc -std=c17 -Wall -Wextra -g curso/10-hilos/mutex.c -o mutex -pthread -lm
g++ -std=c++20 -Wall -Wextra curso/12-cpp/mover.cpp -o mover -pthread
```

`herramientas/probar.sh` compila todos los ejemplos sin permitir ni un aviso, los ejecuta con detectores de errores de memoria y de carreras, y compara su salida con `pruebas/`. Acepta un filtro: `herramientas/probar.sh hilos`. Hace falta Linux o WSL.

Los ejemplos forenses leen `evidencia.img`, un disco inventado que crea `curso/11-forense/crear_evidencia.c`.

## Cambiar la web

`index.html` se genera. Edita los archivos de `web/` o de `curso/` y ejecuta `node build.mjs`. Después de cambiar ejemplos en `main`, `herramientas/ramas.sh --subir` actualiza las ramas de cada tema.

| Archivo | Qué contiene |
|---|---|
| `web/t1.js` a `web/t4.js` | Las lecciones |
| `web/retos.js`, `web/gen.js`, `web/exam.js` | Retos, generadores de preguntas y páginas de práctica |
| `web/juegos.js`, `web/juegos2.js` | Juegos y simulaciones |
| `web/cvm.js`, `web/vm.js` | Compilador de C y máquina que lo ejecuta |
| `web/lab.js`, `web/ui.js`, `web/core.js`, `web/gl.js` | Laboratorio, navegación, utilidades y 3D |

## Dónde ha ido cada archivo antiguo

<details><summary>Ver la tabla</summary>

| Antes | Ahora |
|---|---|
| `ej6AreaTrapecioOpyExpr.c` | [`curso/01-fundamentos/area_trapecio.c`](curso/01-fundamentos/area_trapecio.c) |
| `eJ2AreasFigurasOpyExpr.c` | [`curso/01-fundamentos/areas_figuras.c`](curso/01-fundamentos/areas_figuras.c) |
| `Asigancion.c` | [`curso/01-fundamentos/asignacion.c`](curso/01-fundamentos/asignacion.c) |
| `ej5aumentosalarioOpyExpr.c` | [`curso/01-fundamentos/aumento_salario.c`](curso/01-fundamentos/aumento_salario.c) |
| `ej4conversorAñoMSDHOpyExpr.c` | [`curso/01-fundamentos/conversor_tiempo.c`](curso/01-fundamentos/conversor_tiempo.c) |
| `ej3precioOpyExpr.c` | [`curso/01-fundamentos/descuento.c`](curso/01-fundamentos/descuento.c) |
| `InputOutput.c` | [`curso/01-fundamentos/entrada_salida.c`](curso/01-fundamentos/entrada_salida.c) |
| `Hola.c` | [`curso/01-fundamentos/hola.c`](curso/01-fundamentos/hola.c) |
| `ej8notasOpyExpr.c` | [`curso/01-fundamentos/nota_final.c`](curso/01-fundamentos/nota_final.c) |
| `Ejercicio1Oparitmeticas.c` | [`curso/01-fundamentos/operaciones_aritmeticas.c`](curso/01-fundamentos/operaciones_aritmeticas.c) |
| `OperadoresBasicos.c` | [`curso/01-fundamentos/operadores.md`](curso/01-fundamentos/operadores.md) |
| `preypostincrementos.c` | [`curso/01-fundamentos/pre_y_post_incremento.c`](curso/01-fundamentos/pre_y_post_incremento.c) |
| `ej7SalarioOpyExpr.c` | [`curso/01-fundamentos/salario_por_horas.c`](curso/01-fundamentos/salario_por_horas.c) |
| `Hello.c` | [`curso/01-fundamentos/variables_y_tipos.c`](curso/01-fundamentos/variables_y_tipos.c) |
| `contadorhasta100.c` | [`curso/02-control/contador_while.c`](curso/02-control/contador_while.c) |
| `practicandoconswitch.c` | [`curso/02-control/dias_switch.c`](curso/02-control/dias_switch.c) |
| `probandodowhile.c` | [`curso/02-control/do_while_break_continue.c`](curso/02-control/do_while_break_continue.c) |
| `areas.c` | [`curso/02-control/menu_areas.c`](curso/02-control/menu_areas.c) |
| `multiplosde5.c` | [`curso/02-control/multiplos_de_5.c`](curso/02-control/multiplos_de_5.c) |
| `condicionalesejemploexamen.c` | [`curso/02-control/nota_mas_alta.c`](curso/02-control/nota_mas_alta.c) |
| `operadorinterrogacioncondicionales.c` | [`curso/02-control/par_o_impar.c`](curso/02-control/par_o_impar.c) |
| `sumadeunoyrestasiguiente.c` | [`curso/02-control/suma_alternada.c`](curso/02-control/suma_alternada.c) |
| `sumaprimerosnumeros.c` | [`curso/02-control/suma_primeros.c`](curso/02-control/suma_primeros.c) |
| `sistemadecreditosbanco.c` | [`curso/03-funciones/credito_banco.c`](curso/03-funciones/credito_banco.c) |
| `ArrgladoPorreferencia.c` | [`curso/03-funciones/paso_por_referencia.c`](curso/03-funciones/paso_por_referencia.c) |
| `ParametroPorValor.c` | [`curso/03-funciones/paso_por_valor.c`](curso/03-funciones/paso_por_valor.c) |
| `ejemploanalisisdetweet.c` | [`curso/04-arrays-y-cadenas/analizar_tweet.c`](curso/04-arrays-y-cadenas/analizar_tweet.c) |
| `probandoarrays.c` | [`curso/04-arrays-y-cadenas/array_basico.c`](curso/04-arrays-y-cadenas/array_basico.c) |
| `pruebastrcmpcomparadorstrs.c` | [`curso/04-arrays-y-cadenas/comparar_textos.c`](curso/04-arrays-y-cadenas/comparar_textos.c) |
| `strcmp.c` | [`curso/04-arrays-y-cadenas/comprobar_clave.c`](curso/04-arrays-y-cadenas/comprobar_clave.c) |
| `strcat.c` | [`curso/04-arrays-y-cadenas/concatenar.c`](curso/04-arrays-y-cadenas/concatenar.c) |
| `ejerciciostrcatrprobando.c` | [`curso/04-arrays-y-cadenas/concatenar_varias.c`](curso/04-arrays-y-cadenas/concatenar_varias.c) |
| `strcpy.c` | [`curso/04-arrays-y-cadenas/copiar.c`](curso/04-arrays-y-cadenas/copiar.c) |
| `strcpyprobando.c` | [`curso/04-arrays-y-cadenas/copiar_a_medida.c`](curso/04-arrays-y-cadenas/copiar_a_medida.c) |
| `strlen.c` | [`curso/04-arrays-y-cadenas/longitud.c`](curso/04-arrays-y-cadenas/longitud.c) |
| `probandolasstr,c.c` | [`curso/04-arrays-y-cadenas/mayusculas_y_reves.c`](curso/04-arrays-y-cadenas/mayusculas_y_reves.c) |
| `escribirycreararchivo.c` | [`curso/07-ficheros-y-terminal/anadir_texto.c`](curso/07-ficheros-y-terminal/anadir_texto.c) |
| `contarlasasenarchivo.c` | [`curso/07-ficheros-y-terminal/contar_as.c`](curso/07-ficheros-y-terminal/contar_as.c) |
| `escribiendoarchivosporcaracter.c` | [`curso/07-ficheros-y-terminal/escribir_por_caracter.c`](curso/07-ficheros-y-terminal/escribir_por_caracter.c) |
| `aprendiendofopen.c` | [`curso/07-ficheros-y-terminal/existe_archivo.c`](curso/07-ficheros-y-terminal/existe_archivo.c) |
| `leerarchivo.c` | [`curso/07-ficheros-y-terminal/leer_archivo.c`](curso/07-ficheros-y-terminal/leer_archivo.c) |
| `process.c` | [`curso/09-procesos/fork_basico.c`](curso/09-procesos/fork_basico.c) |
| `conteo.cpp` | [`curso/12-cpp/contar_iguales_al_ultimo.cpp`](curso/12-cpp/contar_iguales_al_ultimo.cpp) |
| `timesecomposition.cpp` | [`curso/12-cpp/descomponer_tiempo.cpp`](curso/12-cpp/descomponer_tiempo.cpp) |
| `distanciaapunto.cpp` | [`curso/12-cpp/distancia_al_origen.cpp`](curso/12-cpp/distancia_al_origen.cpp) |
| `iterative_factorial_por_referencia.cpp` | [`curso/12-cpp/factorial_por_referencia.cpp`](curso/12-cpp/factorial_por_referencia.cpp) |
| `factorial_recursivo.cpp` | [`curso/12-cpp/factorial_recursivo.cpp`](curso/12-cpp/factorial_recursivo.cpp) |
| `funcionesejemplos.cpp` | [`curso/12-cpp/funciones_jugadores.cpp`](curso/12-cpp/funciones_jugadores.cpp) |
| `grafosc.cpp` | [`curso/12-cpp/grafo_dfs.cpp`](curso/12-cpp/grafo_dfs.cpp) |
| `mathops.cpp` | [`curso/12-cpp/operaciones_por_nombre.cpp`](curso/12-cpp/operaciones_por_nombre.cpp) |
| `sumadecuadrados.cpp` | [`curso/12-cpp/suma_de_cuadrados.cpp`](curso/12-cpp/suma_de_cuadrados.cpp) |
| `vectoresc++.cpp` | [`curso/12-cpp/vector_basico.cpp`](curso/12-cpp/vector_basico.cpp) |
| `vectoresmenor.cpp` | [`curso/12-cpp/vector_minimo.cpp`](curso/12-cpp/vector_minimo.cpp) |
| `Hola1.c` | retirado: su contenido ya estaba en `hola.c` |
| `leeyendoconargumentos.c` | retirado: mismo código que `leer_archivo.c` |
| `puteros1.c` | retirado: estaba vacío |
| `probandolibstd.c` | retirado: su main estaba vacío |
| 13 archivos `.exe` | retirados: se generan al compilar |
| Enunciados en `.png` | `curso/12-cpp/enunciados/` |
| Chuletas en `.pdf` | `recursos/chuletas-cpp/` |

</details>

Los ejemplos que tenían un error llevan una línea `// Corregido:` que explica qué fallaba.
