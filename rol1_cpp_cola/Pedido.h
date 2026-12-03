#ifndef PEDIDO_H
#define PEDIDO_H

#include <string>

// Representa un pedido que llega a la bodega.
// Es el dato que guardan tanto la ColaEstatica como la ColaEnlazada.
struct Pedido {
    std::string id;      // ej: "P-001"
    std::string tienda;  // nombre del tendero que pidio
    std::string zona;    // zona de la ciudad (para la cola por zona)
    int cajas;            // cantidad de cajas pedidas
    std::string hora;    // hora de llegada del pedido

    Pedido() : id(""), tienda(""), zona(""), cajas(0), hora("") {}

    Pedido(std::string id_, std::string tienda_, std::string zona_, int cajas_, std::string hora_)
        : id(id_), tienda(tienda_), zona(zona_), cajas(cajas_), hora(hora_) {}
};

#endif
