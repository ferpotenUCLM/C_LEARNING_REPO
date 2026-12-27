// Hilos en C++: jthread, scoped_lock y atomic
// jthread hace join al destruirse. scoped_lock bloquea varios mutex sin riesgo de interbloqueo.
#include <atomic>
#include <iostream>
#include <mutex>
#include <thread>
#include <vector>

struct Cuenta { std::mutex m; long saldo = 1000; };

void transferir(Cuenta& de, Cuenta& a, long x) {
    std::scoped_lock cerrojo(de.m, a.m);  // se libera al salir, incluso con excepciones
    de.saldo -= x;
    a.saldo += x;
}

int main() {
    Cuenta a, b;
    std::atomic<int> operaciones{0};
    {
        std::vector<std::jthread> h;
        h.emplace_back([&] { for (int i = 0; i < 300; i++) { transferir(a, b, 1); operaciones++; } });
        h.emplace_back([&] { for (int i = 0; i < 200; i++) { transferir(b, a, 1); operaciones++; } });
    }  // aquí esperan los dos
    std::cout << a.saldo << " " << b.saldo << " tras " << operaciones << " operaciones\n";
}
