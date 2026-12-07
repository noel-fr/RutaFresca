#pragma once
#include <iostream>
#include <stdexcept>

template <typename T>
class PilaEstatica {
private:
    T* datos;
    int cap;
    int cantidad;

public:
    // Crea la pila con una capacidad máxima fija
    PilaEstatica(int capacidad) {
        if (capacidad <= 0) throw std::invalid_argument("La capacidad debe ser mayor que 0");
        cap = capacidad;
        cantidad = 0;
        datos = new T[cap];
    }

    // Destructor: libera el arreglo
    ~PilaEstatica() { delete[] datos; }

    // Evita copias que liberarían el mismo arreglo dos veces
    PilaEstatica(const PilaEstatica&) = delete;
    PilaEstatica& operator=(const PilaEstatica&) = delete;

    // Agrega un elemento al tope
    void push(const T& x) {
        if (estaLlena()) throw std::overflow_error("Pila llena");
        datos[cantidad++] = x;
    }

    // Retira y devuelve el elemento del tope
    T pop() {
        if (estaVacia()) throw std::underflow_error("Pila vacia");
        return datos[--cantidad];
    }

    // Consulta el elemento del tope sin retirarlo
    T peek() const {
        if (estaVacia()) throw std::underflow_error("Pila vacia");
        return datos[cantidad - 1];
    }

    // Comprueba si la pila está vacía
    bool estaVacia() const { return cantidad == 0; }

    // Comprueba si alcanzó su capacidad máxima
    bool estaLlena() const { return cantidad == cap; }

    // Devuelve la capacidad máxima
    int capacidad() const { return cap; }

    // Devuelve la cantidad de elementos
    int tamano() const { return cantidad; }

    // Muestra los elementos de la pila, del tope a la base
    void mostrar() const {
        if (cantidad == 0) { std::cout << "(pila vacia)\n"; return; }
        for (int i = cantidad - 1; i >= 0; i--) std::cout << datos[i] << "\n";
    }
};