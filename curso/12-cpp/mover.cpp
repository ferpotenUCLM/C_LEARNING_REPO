// Copiar y mover: cómo ahorrar copias caras
#include <cstring>
#include <iostream>
#include <utility>

class Bufer {
    std::size_t n_;
    char* d_;

public:
    explicit Bufer(std::size_t n) : n_(n), d_(new char[n]()) { std::cout << "reservo " << n << "\n"; }
    Bufer(const Bufer& o) : n_(o.n_), d_(new char[o.n_]) {
        std::memcpy(d_, o.d_, n_);
        std::cout << "COPIO " << n_ << " bytes\n";
    }
    Bufer(Bufer&& o) noexcept : n_(std::exchange(o.n_, 0)), d_(std::exchange(o.d_, nullptr)) { std::cout << "muevo un puntero\n"; }
    Bufer& operator=(Bufer o) noexcept {  // copiar e intercambiar: vale para copia y movimiento
        std::swap(n_, o.n_);
        std::swap(d_, o.d_);
        return *this;
    }
    ~Bufer() { delete[] d_; }
    std::size_t size() const { return n_; }
};

int main() {
    Bufer a(1000);
    Bufer b = a;             // copia
    Bufer c = std::move(a);  // movimiento: a queda vacío
    std::cout << "a: " << a.size() << ", b: " << b.size() << ", c: " << c.size() << "\n";
}
