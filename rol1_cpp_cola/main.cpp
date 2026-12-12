#include <iostream>
#include <stdexcept>
#include "Pedido.h"
#include "ColaEstatica.h"
#include "ColaEnlazada.h"
#include "CargaDatos.h"
using namespace std;

// Rol 1 - RutaFresca: Bodega de pedidos.
//
// colaGeneral (ColaEstatica): todos los pedidos en orden de llegada, para
// el despacho normal (el primero que pidio es el primero que se despacha).
// colaNorte/colaSur/colaEste/colaOeste (ColaEnlazada): una cola por zona,
// sin limite de tamano, para el reporte de pendientes por zona.

ColaEnlazada* colaDeZona(const string& zona, ColaEnlazada& norte, ColaEnlazada& sur,
                         ColaEnlazada& este, ColaEnlazada& oeste) {
    if (zona == "Norte") return &norte;
    if (zona == "Sur") return &sur;
    if (zona == "Este") return &este;
    if (zona == "Oeste") return &oeste;
    return nullptr; // zona que no esta entre las cuatro conocidas
}

void registrarPedido(const Pedido& p, ColaEstatica& general, ColaEnlazada& norte,
                      ColaEnlazada& sur, ColaEnlazada& este, ColaEnlazada& oeste) {
    general.enqueue(p);
    ColaEnlazada* zona = colaDeZona(p.zona, norte, sur, este, oeste);
    if (zona != nullptr) {
        zona->enqueue(p);
    } else {
        cout << "  Aviso: zona '" << p.zona << "' no reconocida, solo se registro en la cola general.\n";
    }
}

// El despacho real del proyecto: el camion tiene una capacidad de cajas, y
// se sacan pedidos de la cola general (dequeue, en orden de llegada) hasta
// llenarla. Si el siguiente pedido ya no cabe, se deja en la cola junto con
// el resto, para el dia siguiente. Devuelve cuantos pedidos se cargaron.
int despacharCamion(ColaEstatica& general, vector<Pedido>& historial, int capacidadCajas) {
    int cajasCargadas = 0;
    int pedidosCargados = 0;

    while (!general.estaVacia()) {
        Pedido siguiente = general.front();
        if (cajasCargadas + siguiente.cajas > capacidadCajas) {
            break; // ya no cabe completo, se queda para el dia siguiente
        }
        Pedido p = general.dequeue();
        historial.push_back(p);
        cajasCargadas += p.cajas;
        pedidosCargados++;
        cout << "  Cargado: ";
        imprimirPedido(p);
        cout << "\n";
    }

    cout << "  Camion: " << pedidosCargados << " pedidos, " << cajasCargadas
         << " de " << capacidadCajas << " cajas.\n";
    if (!general.estaVacia()) {
        cout << "  Quedan " << general.tamano() << " pedidos para el dia siguiente.\n";
    }
    return pedidosCargados;
}

int main() {
    ColaEstatica colaGeneral;
    ColaEnlazada colaNorte, colaSur, colaEste, colaOeste;
    int despachados = 0;
    vector<Pedido> historialDespachados; // lo que ya se despacho, para el archivo real

    int opcion = -1;
    while (opcion != 0) {
        cout << "\n--- Bodega de pedidos (RutaFresca) ---\n";
        cout << "1. Cargar datos de ejemplo (datos/ejemplo/pedidos_despachados.txt)\n";
        cout << "2. Registrar pedido nuevo\n";
        cout << "3. Despachar un pedido manualmente (dequeue de prueba)\n";
        cout << "4. Ver primero en la fila general\n";
        cout << "5. Mostrar cola general\n";
        cout << "6. Mostrar cola de una zona\n";
        cout << "7. Reporte de pendientes y despachados\n";
        cout << "8. Generar datos/pedidos_despachados.txt (para Rol 2 y Rol 3)\n";
        cout << "9. Despachar el camion (hasta llenar su capacidad de cajas)\n";
        cout << "0. Salir\n";
        cout << "Opcion: ";
        cin >> opcion;

        switch (opcion) {
            case 1: {
                vector<Pedido> pedidos = cargarPedidosDeEjemplo("datos/ejemplo/pedidos_despachados.txt");
                if (pedidos.empty()) {
                    cout << "  No se encontro el archivo, o esta vacio.\n";
                    break;
                }
                for (size_t i = 0; i < pedidos.size(); i++) {
                    registrarPedido(pedidos[i], colaGeneral, colaNorte, colaSur, colaEste, colaOeste);
                }
                cout << "  " << pedidos.size() << " pedidos registrados desde el archivo de ejemplo.\n";
                break;
            }
            case 2: {
                string id, tienda, zona;
                int cajas;
                cout << "  Id del pedido: ";
                cin >> id;
                cout << "  Tienda: ";
                cin.ignore();
                getline(cin, tienda);
                cout << "  Zona (Norte/Sur/Este/Oeste): ";
                cin >> zona;
                cout << "  Cantidad de cajas: ";
                cin >> cajas;
                try {
                    registrarPedido(Pedido(id, tienda, zona, cajas), colaGeneral,
                                     colaNorte, colaSur, colaEste, colaOeste);
                    cout << "  Pedido registrado.\n";
                } catch (const overflow_error& e) {
                    cout << "  Error: " << e.what() << "\n";
                }
                break;
            }
            case 3: {
                try {
                    Pedido p = colaGeneral.dequeue();
                    despachados++;
                    historialDespachados.push_back(p);
                    cout << "  Pedido despachado: ";
                    imprimirPedido(p);
                    cout << "\n";
                } catch (const underflow_error& e) {
                    cout << "  Error: " << e.what() << "\n";
                }
                break;
            }
            case 4: {
                Pedido p = colaGeneral.front();
                cout << "  Primero en la fila: ";
                imprimirPedido(p);
                cout << "\n";
                break;
            }
            case 5:
                cout << "  Cola general (" << colaGeneral.tamano() << " pedidos):\n";
                colaGeneral.mostrar();
                break;
            case 6: {
                string zona;
                cout << "  Zona (Norte/Sur/Este/Oeste): ";
                cin >> zona;
                ColaEnlazada* c = colaDeZona(zona, colaNorte, colaSur, colaEste, colaOeste);
                if (c == nullptr) {
                    cout << "  Zona no reconocida.\n";
                } else {
                    cout << "  Cola de " << zona << " (" << c->tamano() << " pedidos):\n";
                    c->mostrar();
                }
                break;
            }
            case 7:
                cout << "  Pendientes en cola general: " << colaGeneral.tamano() << "\n";
                cout << "  Despachados en esta sesion: " << despachados << "\n";
                cout << "  Pendientes por zona -> Norte: " << colaNorte.tamano()
                     << ", Sur: " << colaSur.tamano()
                     << ", Este: " << colaEste.tamano()
                     << ", Oeste: " << colaOeste.tamano() << "\n";
                break;
            case 8: {
                if (historialDespachados.empty()) {
                    cout << "  Todavia no se ha despachado ningun pedido (opcion 3).\n";
                    break;
                }
                bool ok = escribirPedidosDespachados(historialDespachados, "datos/pedidos_despachados.txt");
                if (ok) {
                    cout << "  Se escribieron " << historialDespachados.size()
                         << " pedidos en datos/pedidos_despachados.txt\n";
                } else {
                    cout << "  No se pudo crear datos/pedidos_despachados.txt\n";
                }
                break;
            }
            case 9: {
                if (colaGeneral.estaVacia()) {
                    cout << "  No hay pedidos pendientes para despachar.\n";
                    break;
                }
                int capacidad;
                cout << "  Capacidad del camion (cajas): ";
                cin >> capacidad;
                if (capacidad <= 0) {
                    cout << "  La capacidad debe ser mayor que 0.\n";
                    break;
                }
                despachados += despacharCamion(colaGeneral, historialDespachados, capacidad);
                break;
            }
            case 0:
                cout << "Saliendo...\n";
                break;
            default:
                cout << "Opcion invalida\n";
        }
    }

    return 0;
}
