#include <iostream>
#include <fstream>
#include <sstream>
#include <string>
#include <stdexcept>
#include <vector>
#include <utility>
#include "Caja.h"
#include "PilaEstatica.h"
#include "PilaEnlazada.h"

const int CAPACIDAD_CAMION = 30;
const int MINUTOS_ENTRE_PARADAS = 25;

// Lee exactamente las cuatro columnas del archivo orden_carga.txt.
bool leerLineaOrden(const std::string& linea, std::string& orden,
                    std::string& idCaja, std::string& idPedido, std::string& tienda) {
    std::stringstream ss(linea);
    return std::getline(ss, orden, '|') && std::getline(ss, idCaja, '|') &&
           std::getline(ss, idPedido, '|') && std::getline(ss, tienda);
}


// Lee el registro de pedidos despachados por el Rol 1: id|tienda|zona|cantidad.
bool cargarPedidosDespachados(const std::string& archivo,
                               std::vector<std::pair<std::string, std::string>>& pedidos) {
    std::ifstream entrada(archivo);
    if (!entrada.is_open()) {
        std::cerr << "No se pudo abrir el archivo de pedidos despachados: " << archivo << "\n";
        return false;
    }
    std::string linea;
    while (std::getline(entrada, linea)) {
        if (!linea.empty() && linea.back() == '\r') linea.pop_back();
        if (linea.empty() || linea[0] == '#') continue;
        std::stringstream ss(linea);
        std::string idPedido, tienda, zona, cajas;
        if (std::getline(ss, idPedido, '|') && std::getline(ss, tienda, '|') &&
            std::getline(ss, zona, '|') && std::getline(ss, cajas) &&
            !idPedido.empty() && !tienda.empty()) {
            pedidos.push_back(std::make_pair(idPedido, tienda));
        }
    }
    return true;
}

bool pedidoExiste(const std::vector<std::pair<std::string, std::string>>& pedidos,
                  const std::string& idPedido, const std::string& tienda) {
    for (size_t i = 0; i < pedidos.size(); i++)
        if (pedidos[i].first == idPedido && pedidos[i].second == tienda) return true;
    return false;
}

std::string formatoHora(int minutos) {
    int h = (minutos / 60) % 24;
    int m = minutos % 60;
    return (h < 10 ? "0" : "") + std::to_string(h) + ":" +
           (m < 10 ? "0" : "") + std::to_string(m);
}

// Plantilla para que el mismo proceso funcione con PilaEstatica y PilaEnlazada.
template <typename Pila>
int cargarCamion(Pila& camion, const std::string& archivo,
                  const std::vector<std::pair<std::string, std::string>>& pedidos,
                  int limite = CAPACIDAD_CAMION) {
    std::ifstream entrada(archivo);
    if (!entrada.is_open()) {
        std::cerr << "No se pudo abrir el archivo de entrada: " << archivo << "\n";
        return -1;
    }

    std::string linea;
    int cargadas = 0;
    int numeroLinea = 0;
    while (std::getline(entrada, linea)) {
        numeroLinea++;
        if (!linea.empty() && linea.back() == '\r') linea.pop_back();
        if (linea.empty() || linea[0] == '#') continue;

        std::string orden, idCaja, idPedido, tienda;
        if (!leerLineaOrden(linea, orden, idCaja, idPedido, tienda) ||
            orden.empty() || idCaja.empty() || idPedido.empty() || tienda.empty()) {
            std::cerr << "Aviso: linea " << numeroLinea << " invalida; se omitio.\n";
            continue;
        }
        if (!pedidoExiste(pedidos, idPedido, tienda)) {
            std::cerr << "Aviso: pedido " << idPedido << " / " << tienda
                      << " no aparece en pedidos_despachados.txt; caja omitida.\n";
            continue;
        }
        if (cargadas >= limite) {
            std::cout << "Camion lleno. Se omitieron las cajas restantes.\n";
            break;
        }
        try {
            camion.push(Caja(idCaja, idPedido, tienda));
            cargadas++;
        } catch (const std::overflow_error&) {
            std::cout << "La pila alcanzo su capacidad; se detuvo la carga.\n";
            break;
        }
    }
    return cargadas;
}

// La pila aplica LIFO: la ultima caja cargada es la primera que se descarga.
template <typename Pila>
int descargarCamion(Pila& camion, const std::string& archivoSalida) {
    std::ofstream salida(archivoSalida);
    if (!salida.is_open()) {
        std::cerr << "No se pudo crear el archivo de salida: " << archivoSalida << "\n";
        return -1;
    }

    salida << "# id_pedido|id_caja|tienda|estado|hora_entrega\n";
    int minutos = 8 * 60;
    std::string pedidoActual;
    int entregadas = 0;

    while (!camion.estaVacia()) {
        Caja caja = camion.pop();
        if (!pedidoActual.empty() && caja.getIdPedido() != pedidoActual)
            minutos += MINUTOS_ENTRE_PARADAS;
        pedidoActual = caja.getIdPedido();

        salida << caja.getIdPedido() << "|" << caja.getIdCaja() << "|"
               << caja.getTienda() << "|Entregado|" << formatoHora(minutos) << "\n";
        entregadas++;
    }
    if (!salida.good()) {
        std::cerr << "Ocurrio un error al escribir el archivo de entregas.\n";
        return -1;
    }
    return entregadas;
}

template <typename Pila>
int ejecutarProceso(Pila& camion, const std::string& entrada, const std::string& salida,
                    const std::vector<std::pair<std::string, std::string>>& pedidos) {
    int cargadas = cargarCamion(camion, entrada, pedidos);
    if (cargadas < 0) return 1;

    std::cout << "Cajas cargadas: " << cargadas << "\n";
    std::cout << "Camion (tope primero):\n";
    camion.mostrar();

    int entregadas = descargarCamion(camion, salida);
    if (entregadas < 0) return 1;
    std::cout << "\nCajas entregadas: " << entregadas << "\n";
    std::cout << "Archivo generado: " << salida << "\n";
    return 0;
}

int main(int argc, char* argv[]) {
    const std::string archivoEntrada = argc > 1 ? argv[1] : "datos/ejemplo/orden_carga.txt";
    const std::string archivoSalida = argc > 2 ? argv[2] : "datos/entregas.txt";
    const std::string implementacion = argc > 3 ? argv[3] : "estatica";
    const std::string archivoPedidos = argc > 4 ? argv[4] : "datos/ejemplo/pedidos_despachados.txt";

    std::vector<std::pair<std::string, std::string>> pedidos;
    if (!cargarPedidosDespachados(archivoPedidos, pedidos)) return 1;

    try {
        if (implementacion == "enlazada") {
            PilaEnlazada<Caja> camion;
            return ejecutarProceso(camion, archivoEntrada, archivoSalida, pedidos);
        }
        if (implementacion == "estatica") {
            PilaEstatica<Caja> camion(CAPACIDAD_CAMION);
            return ejecutarProceso(camion, archivoEntrada, archivoSalida, pedidos);
        }
        std::cerr << "Implementacion no reconocida. Use: estatica o enlazada.\n";
        return 2;
    } catch (const std::exception& e) {
        std::cerr << "Error: " << e.what() << "\n";
        return 1;
    }
}
