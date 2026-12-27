// Lambdas y algoritmos de la biblioteca: qsort con superpoderes
#include <algorithm>
#include <iostream>
#include <numeric>
#include <ranges>
#include <vector>

int main() {
    std::vector<int> v{42, 7, 19, 3, 25, 8};

    std::ranges::sort(v, [](int a, int b) { return a > b; });  // de mayor a menor
    for (int x : v) std::cout << x << " ";
    std::cout << "\n";

    int limite = 10;
    auto grandes = std::ranges::count_if(v, [limite](int x) { return x > limite; });  // captura limite
    std::cout << grandes << " mayores que " << limite << ", suma " << std::accumulate(v.begin(), v.end(), 0) << "\n";

    for (int x : v | std::views::filter([](int x) { return x % 2; }) | std::views::transform([](int x) { return x * x; }))
        std::cout << x << " ";
    std::cout << "\n";
}
