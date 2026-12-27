// Cola bloqueante: productor y consumidor con condition_variable
#include <condition_variable>
#include <iostream>
#include <mutex>
#include <optional>
#include <queue>
#include <thread>

template <typename T>
class ColaBloqueante {
    std::queue<T> q_;
    std::mutex m_;
    std::condition_variable hay_;
    bool cerrada_ = false;

public:
    void meter(T x) {
        {
            std::lock_guard l(m_);
            q_.push(std::move(x));
        }
        hay_.notify_one();
    }
    void cerrar() {
        {
            std::lock_guard l(m_);
            cerrada_ = true;
        }
        hay_.notify_all();
    }
    std::optional<T> sacar() {  // vacío cuando está cerrada y ya no queda nada
        std::unique_lock l(m_);
        hay_.wait(l, [&] { return !q_.empty() || cerrada_; });  // el while va incluido
        if (q_.empty()) return std::nullopt;
        T x = std::move(q_.front());
        q_.pop();
        return x;
    }
};

int main() {
    ColaBloqueante<int> c;
    long suma = 0;
    {
        std::jthread consumidor([&] { while (auto x = c.sacar()) suma += *x; });
        for (int i = 1; i <= 100; i++) c.meter(i);
        c.cerrar();
    }
    std::cout << "Suma: " << suma << "\n";
}
