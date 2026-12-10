#ifndef COLA_ENLAZADA_H
#define COLA_ENLAZADA_H

#include "Pedido.h"

// Nodo de la cola enlazada: un pedido y un puntero al siguiente.
struct NodoCola {
    Pedido dato;
    NodoCola* siguiente;

    NodoCola(Pedido dato_) : dato(dato_), siguiente(nullptr) {}
};

// Cola de pedidos con nodos y punteros, sin limite de tamano (se usa para
// la cola de cada zona). No usa std::queue.
class ColaEnlazada {
private:
    NodoCola* frente;
    NodoCola* final;
    int cantidad;

    // Una ColaEnlazada no se debe copiar: la copia por defecto duplicaria
    // los punteros y causaria un doble delete. Si alguna vez hace falta
    // copiarla, hay que escribir un copy-constructor propio primero.
    ColaEnlazada(const ColaEnlazada&);
    ColaEnlazada& operator=(const ColaEnlazada&);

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
