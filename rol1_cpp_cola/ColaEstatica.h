#ifndef COLA_ESTATICA_H
#define COLA_ESTATICA_H

#include "Pedido.h"

// Cola de pedidos sobre arreglo fijo, con dos contadores: frente (el que
// se despacha) y final (proxima posicion libre). No usa std::queue.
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

    void mostrar(); // imprime la cola en orden de despacho
};

#endif
