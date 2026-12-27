# Operadores de C

| Aritméticos | | Relacionales | |
|---|---|---|---|
| `+` | suma | `<` | menor que |
| `-` | resta o cambio de signo | `>` | mayor que |
| `*` | multiplicación | `<=` | menor o igual |
| `/` | división (entera si ambos son enteros) | `>=` | mayor o igual |
| `%` | resto de la división entera | `==` | igual a |
| `++` `--` | sumar o restar 1 | `!=` | distinto de |

| Lógicos | | De bits | |
|---|---|---|---|
| `!` | no | `&` | y, bit a bit |
| `&&` | y (si el primero es falso, no mira el segundo) | `\|` | o, bit a bit |
| `\|\|` | o (si el primero es cierto, no mira el segundo) | `^` | o exclusivo |
| `? :` | elige entre dos valores | `~` | invertir |
| | | `<<` `>>` | desplazar |

Asignación compuesta: `+=` `-=` `*=` `/=` `%=` `&=` `|=` `^=` `<<=` `>>=`

## Precedencia, de mayor a menor

1. `()` `[]` `->` `.` y `++` `--` detrás
2. `!` `~` `-` unario, `*` puntero, `&` dirección, `sizeof`, conversiones, `++` `--` delante
3. `*` `/` `%`
4. `+` `-`
5. `<<` `>>`
6. `<` `<=` `>` `>=`
7. `==` `!=`
8. `&`, después `^`, después `|`
9. `&&`, después `||`
10. `? :`
11. `=` y compuestas
12. `,`

La trampa clásica: `x & 1 == 0` significa `x & (1 == 0)`. Escribe `(x & 1) == 0`.
