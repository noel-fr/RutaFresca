#include <iostream>
#include <fstream>
#include <sstream>
#include <string>
#include "Caja.h"
#include "PilaEstatica.h"

const int CAPACIDAD_CAMION = 30;
const int MINUTOS_ENTRE_PARADAS = 25;

// Separa una línea: orden_carga|id_caja|id_pedido|tienda
bool leerLinea(const std::string& linea, std::string& orden, std::string& idCaja,
               std::string& idPedido, std::string& tienda) {
    std::stringstream ss(linea);
    return std::getline(ss, orden, '|') && std::getline(ss, idCaja, '|') &&
           std::getline(ss, idPedido, '|') && std::getline(ss, tienda);
}

// Convierte minutos desde medianoche a HH:MM
std::string formatoHora(int minutos) {
    int h = minutos / 60, m = minutos % 60;
    return (h < 10 ? "0" : "") + std::to_string(h) + ":" + (m < 10 ? "0" : "") + std::to_string(m);
}

// Lee orden_carga.txt y apila las cajas en ese orden. Devuelve cuántas cargó (-1 si falla)
int cargarCamion(PilaEstatica<Caja>& camion, const std::string& archivo) {
    std::ifstream entrada(archivo);
    if (!entrada.is_open()) {
        std::cout << "No se pudo abrir " << archivo << "\n";
        return -1;
    }
    std::string linea;
    int cargadas = 0;
    while (std::getline(entrada, linea)) {
        if (!linea.empty() && linea.back() == '\r') linea.pop_back();
        if (linea.empty() || linea[0] == '#') continue;

        std::string orden, idCaja, idPedido, tienda;
        if (!leerLinea(linea, orden, idCaja, idPedido, tienda)) {
            std::cout << "Linea invalida: " << linea << "\n";
            continue;
        }
        if (camion.estaLlena()) {
            std::cout << "Camion lleno, no se cargo " << idCaja << "\n";
            break;
        }
        camion.push(Caja(idCaja, idPedido, tienda));
        cargadas++;
    }
    return cargadas;
}

// Desapila las cajas (la última cargada sale primero) y escribe entregas.txt
int descargarCamion(PilaEstatica<Caja>& camion, const std::string& archivoSalida) {
    std::ofstream salida(archivoSalida);
    if (!salida.is_open()) {
        std::cout << "No se pudo crear " << archivoSalida << "\n";
        return -1;
    }
    salida << "# id_pedido|id_caja|tienda|estado|hora_entrega\n";

    int minutos = 8 * 60;
    std::string pedidoActual = "";
    int entregadas = 0;
    while (!camion.estaVacia()) {
        Caja c = camion.pop();
        if (pedidoActual != "" && c.getIdPedido() != pedidoActual) minutos += MINUTOS_ENTRE_PARADAS;
        pedidoActual = c.getIdPedido();
        salida << c.getIdPedido() << "|" << c.getIdCaja() << "|" << c.getTienda()
               << "|Entregado|" << formatoHora(minutos) << "\n";
        entregadas++;
    }
    return entregadas;
}

int main(int argc, char* argv[]) {
    std::string entrada = argc > 1 ? argv[1] : "../datos/ejemplo/orden_carga.txt";
    std::string salida = argc > 2 ? argv[2] : "entregas_generado.txt";

    PilaEstatica<Caja> camion(CAPACIDAD_CAMION);

    int cargadas = cargarCamion(camion, entrada);
    if (cargadas < 0) return 1;
    std::cout << "Cajas cargadas: " << cargadas << "\n\n";
    std::cout << "Camion (tope primero):\n";
    camion.mostrar();

    int entregadas = descargarCamion(camion, salida);
    if (entregadas < 0) return 1;
    std::cout << "\nCajas entregadas: " << entregadas << "\n";
    std::cout << "Archivo generado: " << salida << "\n";
    return 0;
}