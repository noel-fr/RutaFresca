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
    // Avance 2: si cantidad == CAPACIDAD, lanzar error. Si no, guardar x
    // en arreglo[final] y sumar 1 a final y a cantidad.
}

Pedido ColaEstatica::dequeue() {
    // Avance 2: si esta vacia, lanzar error. Si no, tomar arreglo[frente],
    // sumar 1 a frente, restar 1 a cantidad, y devolver ese pedido.
    return Pedido();
}

Pedido ColaEstatica::front() {
    // Avance 2: vacia -> devolver Pedido() vacio. Si no, arreglo[frente]
    // tal cual, sin modificar nada.
    return Pedido();
}

bool ColaEstatica::estaVacia() {
    // Avance 2: devolver cantidad == 0.
    return true;
}

int ColaEstatica::tamano() {
    // Avance 2: devolver cantidad.
    return 0;
}

void ColaEstatica::mostrar() {
    // Avance 2: recorrer de frente a final e imprimir cada pedido en
    // orden de despacho.
}
