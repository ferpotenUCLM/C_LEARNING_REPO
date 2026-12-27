// Polimorfismo: la función se elige según el objeto real
// En C esto se hacía con una tabla de punteros a función. virtual la crea por ti.
#include <iostream>
#include <memory>
#include <vector>

class Figura {
public:
    virtual ~Figura() = default;  // imprescindible si se borra por un puntero a la base
    virtual double area() const = 0;
    virtual const char* nombre() const = 0;
};
class Circulo final : public Figura {
    double r_;
public:
    explicit Circulo(double r) : r_(r) {}
    double area() const override { return 3.14159265 * r_ * r_; }
    const char* nombre() const override { return "círculo"; }
};
class Rectangulo final : public Figura {
    double a_, b_;
public:
    Rectangulo(double a, double b) : a_(a), b_(b) {}
    double area() const override { return a_ * b_; }
    const char* nombre() const override { return "rectángulo"; }
};

int main() {
    std::vector<std::unique_ptr<Figura>> v;
    v.push_back(std::make_unique<Circulo>(1));
    v.push_back(std::make_unique<Rectangulo>(2, 3));
    for (const auto& f : v) std::cout << f->nombre() << ": " << f->area() << "\n";
}
