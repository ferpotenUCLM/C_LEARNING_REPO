// Plantillas: una función para muchos tipos, comprobada al compilar
// Sustituyen a las macros y al void*. Los conceptos (C++20) dicen qué debe cumplir el tipo.
#include <concepts>
#include <iostream>
#include <string>

template <typename T>
concept Comparable = requires(T a, T b) {
    { a < b } -> std::convertible_to<bool>;
};

template <Comparable T>
const T& mayor(const T& a, const T& b) { return a < b ? b : a; }

template <typename T, int CAP>
class Pila {
    T d_[CAP];
    int n_ = 0;
public:
    bool meter(const T& x) { return n_ < CAP ? (d_[n_++] = x, true) : false; }
    bool sacar(T& x) { return n_ > 0 ? (x = d_[--n_], true) : false; }
};

int main() {
    std::cout << mayor(3, 8) << " " << mayor(2.5, 1.5) << " " << mayor<std::string>("ana", "zoe") << "\n";
    Pila<int, 2> p;
    p.meter(1);
    p.meter(2);
    std::cout << "¿cabe otro? " << (p.meter(3) ? "sí" : "no") << "\n";
    int x;
    while (p.sacar(x)) std::cout << x << " ";
    std::cout << "\n";
}
