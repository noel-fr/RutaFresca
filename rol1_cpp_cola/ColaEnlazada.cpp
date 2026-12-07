#include "ColaEnlazada.h"
#include <stdexcept>
#include <iostream>
using namespace std;

ColaEnlazada::ColaEnlazada() {
    frente = nullptr;
    final = nullptr;
    cantidad = 0;
}

ColaEnlazada::~ColaEnlazada() {
    NodoCola* actual = frente;
    while (actual != nullptr) {
        NodoCola* siguiente = actual->siguiente;
        delete actual;
        actual = siguiente;
    }
}

void ColaEnlazada::enqueue(Pedido x) {
    NodoCola* nodoNuevo = new NodoCola(x);
    if (estaVacia()) {
        frente = nodoNuevo;
        final = nodoNuevo;
    } else {
        final->siguiente = nodoNuevo;
        final = nodoNuevo;
    }
    cantidad++;
}

Pedido ColaEnlazada::dequeue() {
    if (estaVacia()) {
        throw underflow_error("ColaEnlazada vacia: no hay pedido que despachar.");
    }
    NodoCola* viejo = frente;
    Pedido p = viejo->dato;
    frente = frente->siguiente;
    if (frente == nullptr) {
        final = nullptr;
    }
    delete viejo;
    cantidad--;
    return p;
}

Pedido ColaEnlazada::front() {
    if (estaVacia()) {
        return Pedido();
    }
    return frente->dato;
}

bool ColaEnlazada::estaVacia() {
    return frente == nullptr;
}

int ColaEnlazada::tamano() {
    return cantidad;
}

void ColaEnlazada::mostrar() {
    if (estaVacia()) {
        cout << "  (cola vacia)\n";
        return;
    }
    NodoCola* actual = frente;
    while (actual != nullptr) {
        cout << "  ";
        imprimirPedido(actual->dato);
        cout << "\n";
        actual = actual->siguiente;
    }
}
