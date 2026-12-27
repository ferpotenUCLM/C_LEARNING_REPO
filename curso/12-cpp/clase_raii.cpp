// RAII: el constructor adquiere y el destructor libera, pase lo que pase
// Es la idea más importante de C++: adiós a los free olvidados.
#include <iostream>
#include <stdexcept>
#include <string>

class Recurso {
    std::string nombre_;

public:
    explicit Recurso(std::string n) : nombre_(std::move(n)) { std::cout << "abro " << nombre_ << "\n"; }
    ~Recurso() { std::cout << "cierro " << nombre_ << "\n"; }
    Recurso(const Recurso&) = delete;  // no se puede copiar: solo hay un dueño
    Recurso& operator=(const Recurso&) = delete;
};

void trabajar(bool falla) {
    Recurso a("archivo");
    Recurso b("conexión");
    if (falla) throw std::runtime_error("algo ha ido mal");
    std::cout << "trabajo hecho\n";
}  // se destruyen en orden inverso

int main() {
    trabajar(false);
    try {
        trabajar(true);
    } catch (const std::exception& e) {
        std::cout << "capturado: " << e.what() << "\n";
    }
}
