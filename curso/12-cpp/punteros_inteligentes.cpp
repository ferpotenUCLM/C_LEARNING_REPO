// unique_ptr, shared_ptr y weak_ptr
// Un dueño, varios dueños que se cuentan, y un observador que no alarga la vida.
#include <iostream>
#include <memory>

struct Nodo {
    int v;
    std::unique_ptr<Nodo> sig;  // al morir el nodo muere el resto de la lista
    explicit Nodo(int x) : v(x) {}
    ~Nodo() { std::cout << "~" << v << " "; }
};

int main() {
    {
        std::unique_ptr<Nodo> lista;
        for (int i = 3; i >= 1; i--) {
            auto n = std::make_unique<Nodo>(i);
            n->sig = std::move(lista);  // la propiedad se traspasa, no se copia
            lista = std::move(n);
        }
        for (const Nodo* p = lista.get(); p; p = p->sig.get()) std::cout << p->v << " ";
    }
    std::cout << "\n";

    auto a = std::make_shared<int>(42);
    std::weak_ptr<int> w = a;
    {
        auto b = a;
        std::cout << "dueños: " << a.use_count() << "\n";
    }
    std::cout << "dueños: " << a.use_count() << "\n";
    a.reset();
    std::cout << "¿sigue vivo? " << (w.lock() ? "sí" : "no") << "\n";
}
