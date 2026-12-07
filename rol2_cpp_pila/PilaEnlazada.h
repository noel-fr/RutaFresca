#pragma once
#include <iostream>
#include <stdexcept>
#include "Nodo.h"

template <typename T>
class PilaEnlazada {
private:
    Nodo<T>* tope;
    int cantidad;

public:
    // Crea una pila vacía
    PilaEnlazada() : tope(nullptr), cantidad(0) {}

    // Destructor: libera todos los nodos
    ~PilaEnlazada() {
        while (tope != nullptr) {
            Nodo<T>* aux = tope;
            tope = tope->siguiente;
            delete aux;
        }
    }

    // Evita copias que liberarían los mismos nodos dos veces
    PilaEnlazada(const PilaEnlazada&) = delete;
    PilaEnlazada& operator=(const PilaEnlazada&) = delete;

    // Agrega un elemento al tope
    void push(const T& x) {
        Nodo<T>* nuevo = new Nodo<T>(x);
        nuevo->siguiente = tope;
        tope = nuevo;
        cantidad++;
    }

    // Retira y devuelve el elemento del tope
    T pop() {
        if (estaVacia()) throw std::underflow_error("Pila vacia");
        Nodo<T>* aux = tope;
        T dato = aux->dato;
        tope = tope->siguiente;
        delete aux;
        cantidad--;
        return dato;
    }

    // Consulta el elemento del tope sin retirarlo
    T peek() const {
        if (estaVacia()) throw std::underflow_error("Pila vacia");
        return tope->dato;
    }

    // Comprueba si la pila está vacía
    bool estaVacia() const { return tope == nullptr; }

    // Devuelve la cantidad de elementos
    int tamano() const { return cantidad; }

    // Muestra los elementos de la pila, del tope a la base
    void mostrar() const {
        if (tope == nullptr) { std::cout << "(pila vacia)\n"; return; }
        for (Nodo<T>* aux = tope; aux != nullptr; aux = aux->siguiente)
            std::cout << aux->dato << "\n";
    }
};