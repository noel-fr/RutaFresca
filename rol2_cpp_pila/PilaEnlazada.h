#pragma once
#include "Nodo.h"

template <typename T>
class PilaEnlazada {
private:
    Nodo<T>* tope;
    int cantidad;

public:
    // Crea una pila vacía
    PilaEnlazada() {}

    // Destructor: libera todos los nodos
    ~PilaEnlazada() {}

    // Agrega un elemento al tope
    void push(const T& x) {}

    // Retira y devuelve el elemento del tope
    T pop() { return T(); }

    // Consulta el elemento del tope sin retirarlo
    T peek() const { return T(); }

    // Comprueba si la pila está vacía
    bool estaVacia() const { return true; }

    // Devuelve la cantidad de elementos
    int tamano() const { return 0; }

    // Muestra los elementos de la pila
    void mostrar() const {}
};