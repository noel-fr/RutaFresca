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
    // Avance 2: recorrer frente -> siguiente y hacer delete de cada nodo.
}

void ColaEnlazada::enqueue(Pedido x) {
    // Avance 2: crear new NodoCola(x). Vacia -> frente y final lo apuntan.
    // Si no, final->siguiente = nodo nuevo y final = nodo nuevo. Sumar 1
    // a cantidad.
}

Pedido ColaEnlazada::dequeue() {
    // Avance 2: vacia -> error. Si no, guardar frente->dato, avanzar
    // frente = frente->siguiente (si queda nullptr, final tambien), hacer
    // delete del nodo viejo y restar 1 a cantidad.
    return Pedido();
}

Pedido ColaEnlazada::front() {
    // Avance 2: vacia -> devolver Pedido() vacio. Si no, frente->dato tal
    // cual, sin modificar nada.
    return Pedido();
}

bool ColaEnlazada::estaVacia() {
    // Avance 2: devolver frente == nullptr.
    return true;
}

int ColaEnlazada::tamano() {
    // Avance 2: devolver cantidad.
    return 0;
}

void ColaEnlazada::mostrar() {
    // Avance 2: recorrer desde frente hasta nullptr e imprimir cada
    // pedido en orden de despacho.
}
