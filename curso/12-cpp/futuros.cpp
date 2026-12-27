// async y future: pedir un resultado que se calcula en otro hilo
#include <future>
#include <iostream>
#include <numeric>
#include <vector>

int main() {
    std::vector<int> v(1000);
    std::iota(v.begin(), v.end(), 1);
    auto mitad = v.begin() + 500;
    auto f = std::async(std::launch::async, [&] { return std::accumulate(v.begin(), mitad, 0L); });
    long derecha = std::accumulate(mitad, v.end(), 0L);
    std::cout << "Suma: " << f.get() + derecha << "\n";  // get espera al otro hilo
}
