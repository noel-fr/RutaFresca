#pragma once

template <typename T>
class PilaEstatica {
private:
    T* datos;
    int cap;
    int cantidad;

public:
    // Crea la pila con una capacidad máxima fija
    PilaEstatica(int capacidad) {}

    // Destructor: libera el arreglo
    ~PilaEstatica() {}

    // Agrega un elemento al tope
    void push(const T& x) {}

    // Retira y devuelve el elemento del tope
    T pop() { return T(); }

    // Consulta el elemento del tope sin retirarlo
    T peek() const { return T(); }

    // Comprueba si la pila está vacía
    bool estaVacia() const { return true; }

    // Comprueba si alcanzó su capacidad máxima
    bool estaLlena() const { return false; }

    // Devuelve la capacidad máxima
    int capacidad() const { return 0; }

    // Devuelve la cantidad de elementos
    int tamano() const { return 0; }

    // Muestra los elementos de la pila
    void mostrar() const {}
};