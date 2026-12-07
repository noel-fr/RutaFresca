#pragma once
#include <iostream>
#include <string>

class Caja {
private:
    std::string idCaja;
    std::string idPedido;
    std::string tienda;

public:
    Caja() {}
    Caja(const std::string& idCaja, const std::string& idPedido, const std::string& tienda)
        : idCaja(idCaja), idPedido(idPedido), tienda(tienda) {}

    std::string getIdCaja() const { return idCaja; }
    std::string getIdPedido() const { return idPedido; }
    std::string getTienda() const { return tienda; }

    friend std::ostream& operator<<(std::ostream& os, const Caja& c) {
        return os << c.idCaja << " | " << c.idPedido << " | " << c.tienda;
    }
};