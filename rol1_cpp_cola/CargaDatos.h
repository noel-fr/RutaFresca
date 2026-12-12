#ifndef CARGA_DATOS_H
#define CARGA_DATOS_H

#include <fstream>
#include <sstream>
#include <string>
#include <vector>
#include "Pedido.h"

// Lee datos/ejemplo/pedidos_despachados.txt (id_pedido|tienda|zona|cantidad_cajas,
// primera linea con #) y devuelve los pedidos en el orden del archivo.
// Si el archivo no existe o no se puede abrir, devuelve una lista vacia.
inline std::vector<Pedido> cargarPedidosDeEjemplo(const std::string& ruta) {
    std::vector<Pedido> pedidos;
    std::ifstream archivo(ruta);
    if (!archivo.is_open()) {
        return pedidos;
    }

    std::string linea;
    while (std::getline(archivo, linea)) {
        if (linea.empty() || linea[0] == '#') {
            continue; // encabezado o linea en blanco
        }

        std::stringstream ss(linea);
        std::string idPedido, tienda, zona, cajasTexto;
        std::getline(ss, idPedido, '|');
        std::getline(ss, tienda, '|');
        std::getline(ss, zona, '|');
        std::getline(ss, cajasTexto, '|');

        if (idPedido.empty()) {
            continue;
        }

        int cajas = 0;
        try {
            cajas = std::stoi(cajasTexto);
        } catch (...) {
            cajas = 0;
        }

        pedidos.push_back(Pedido(idPedido, tienda, zona, cajas));
    }

    return pedidos;
}

// Escribe datos/pedidos_despachados.txt, el archivo real que leen el Rol 2 y
// el Rol 3 (no es el de ejemplo). Mismas columnas y mismo encabezado que
// cargarPedidosDeEjemplo espera, para que el formato sea el mismo en los dos
// lados.
inline bool escribirPedidosDespachados(const std::vector<Pedido>& pedidos, const std::string& ruta) {
    std::ofstream archivo(ruta);
    if (!archivo.is_open()) {
        return false;
    }

    archivo << "# id_pedido|tienda|zona|cantidad_cajas\n";
    for (size_t i = 0; i < pedidos.size(); i++) {
        const Pedido& p = pedidos[i];
        archivo << p.id << "|" << p.tienda << "|" << p.zona << "|" << p.cajas << "\n";
    }

    return true;
}

#endif
