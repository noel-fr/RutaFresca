#include "ColaEstatica.h"
#include <stdexcept>
#include <iostream>
using namespace std;

ColaEstatica::ColaEstatica() {
    frente = 0;
    final = 0;
    cantidad = 0;
}

void ColaEstatica::enqueue(Pedido x) {
    if (cantidad == CAPACIDAD) {
        throw overflow_error("ColaEstatica llena: no se puede registrar el pedido " + x.id);
    }
    arreglo[final] = x;
    final = (final + 1) % CAPACIDAD;
    cantidad++;
}

Pedido ColaEstatica::dequeue() {
    if (estaVacia()) {
        throw underflow_error("ColaEstatica vacia: no hay pedido que despachar.");
    }
    Pedido p = arreglo[frente];
    frente = (frente + 1) % CAPACIDAD;
    cantidad--;
    return p;
}

Pedido ColaEstatica::front() {
    if (estaVacia()) {
        return Pedido();
    }
    return arreglo[frente];
}

bool ColaEstatica::estaVacia() {
    return cantidad == 0;
}

int ColaEstatica::tamano() {
    return cantidad;
}

int ColaEstatica::capacidad() {
    return CAPACIDAD;
}

void ColaEstatica::mostrar() {
    if (estaVacia()) {
        cout << "  (cola vacia)\n";
        return;
    }
    for (int k = 0; k < cantidad; k++) {
        int i = (frente + k) % CAPACIDAD;
        cout << "  ";
        imprimirPedido(arreglo[i]);
        cout << "\n";
    }
}
