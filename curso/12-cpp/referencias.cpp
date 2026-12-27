// Referencias: el & de C++ frente al puntero de C
#include <iostream>

void con_puntero(int* p) {
    if (p) *p += 1;  // puede ser nulo: hay que comprobar
}
void con_referencia(int& r) { r += 1; }  // siempre hay una variable detrás

int main() {
    int x = 1;
    con_puntero(&x);
    con_referencia(x);
    int& alias = x;  // otro nombre para x, para siempre
    alias = 50;
    std::cout << "x = " << x << ", misma dirección: " << std::boolalpha << (&alias == &x) << "\n";
}
