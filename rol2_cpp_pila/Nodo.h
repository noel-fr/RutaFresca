#pragma once

template <typename T> class PilaEnlazada;

// Nodo de la pila enlazada: guarda un dato y apunta al siguiente nodo
template <typename T>
class Nodo {
private:
    T dato;
    Nodo<T>* siguiente;

    friend class PilaEnlazada<T>;

public:
    // Crea un nodo con el dato recibido
    Nodo(const T& d) : dato(d), siguiente(nullptr) {}
};