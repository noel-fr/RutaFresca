#ifndef COLA_ENLAZADA_H
#define COLA_ENLAZADA_H

#include "Pedido.h"

// Nodo de la cola enlazada: un pedido y un puntero al siguiente.
struct NodoCola {
    Pedido dato;
    NodoCola* siguiente;

    NodoCola(Pedido dato_) : dato(dato_), siguiente(nullptr) {}
};

// Cola de pedidos con nodos y punteros, sin limite de tamano (por ejemplo,
// la cola por zona). No usa std::queue.
class ColaEnlazada {
private:
    NodoCola* frente;
    NodoCola* final;
    int cantidad;

public:
    ColaEnlazada(); // cola vacia

    ~ColaEnlazada(); // libera todos los nodos

    void enqueue(Pedido x); // agrega al final

    Pedido dequeue(); // saca el del frente; vacia -> error

    Pedido front(); // ve el del frente sin sacarlo; vacia -> Pedido() vacio

    bool estaVacia();

    int tamano();

    void mostrar(); // imprime la cola en orden de despacho
};

#endif
