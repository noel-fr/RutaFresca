#ifndef COLA_ESTATICA_H
#define COLA_ESTATICA_H

#include "Pedido.h"

// Cola de pedidos sobre arreglo fijo circular, con dos contadores: frente
// (el que se despacha) y final (proxima posicion libre). Los indices dan
// la vuelta con modulo CAPACIDAD para reusar las casillas que ya se
// despacharon. No usa std::queue.
class ColaEstatica {
private:
    static const int CAPACIDAD = 50;
    Pedido arreglo[CAPACIDAD];
    int frente;
    int final;
    int cantidad;

public:
    ColaEstatica(); // cola vacia

    void enqueue(Pedido x); // agrega al final; llena -> error

    Pedido dequeue(); // saca el del frente; vacia -> error

    Pedido front(); // ve el del frente sin sacarlo; vacia -> Pedido() vacio

    bool estaVacia();

    int tamano();

    int capacidad(); // CAPACIDAD, para el reporte y las pruebas

    void mostrar(); // imprime la cola en orden de despacho
};

#endif
