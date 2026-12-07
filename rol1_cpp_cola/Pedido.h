#ifndef PEDIDO_H
#define PEDIDO_H

#include <string>
#include <iostream>

// Un pedido de un tendero. Coincide con las columnas que acordo el equipo
// en docs/contrato.md: id_pedido|tienda|zona|cantidad_cajas.
struct Pedido {
    std::string id;
    std::string tienda;
    std::string zona;
    int cajas;

    Pedido() : id(""), tienda(""), zona(""), cajas(0) {}

    Pedido(std::string id_, std::string tienda_, std::string zona_, int cajas_)
        : id(id_), tienda(tienda_), zona(zona_), cajas(cajas_) {}

    bool estaVacio() const {
        return id.empty();
    }
};

// Imprime un pedido en una linea. Si esta vacio, lo dice en vez de
// imprimir campos en blanco.
inline void imprimirPedido(const Pedido& p) {
    if (p.estaVacio()) {
        std::cout << "(pedido vacio)";
        return;
    }
    std::cout << p.id << " | " << p.tienda << " | " << p.zona
               << " | " << p.cajas << " cajas";
}

#endif
