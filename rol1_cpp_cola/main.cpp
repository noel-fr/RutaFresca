#include <iostream>
#include "Pedido.h"
#include "ColaEstatica.h"
#include "ColaEnlazada.h"
using namespace std;

// Rol 1 - RutaFresca: Bodega de pedidos.
// Menu de consola de prueba. En el Avance 1 solo debe compilar y correr;
// la logica real de cada operacion se llena en el Avance 2.
int main() {
    ColaEstatica colaCiudad;     // cola general de pedidos (arreglo)
    ColaEnlazada colaZonaNorte;  // ejemplo de cola por zona (enlazada)

    int opcion = -1;
    while (opcion != 0) {
        cout << "\n--- Bodega de pedidos (RutaFresca) ---\n";
        cout << "1. Registrar pedido (enqueue)\n";
        cout << "2. Despachar pedido (dequeue)\n";
        cout << "3. Ver primero en la fila (front)\n";
        cout << "4. Esta vacia?\n";
        cout << "5. Tamano de la cola\n";
        cout << "6. Mostrar cola\n";
        cout << "0. Salir\n";
        cout << "Opcion: ";
        cin >> opcion;

        switch (opcion) {
            case 1: {
                // Avance 2: pedir datos por teclado y llamar colaCiudad.enqueue(...)
                cout << "(pendiente para el Avance 2)\n";
                break;
            }
            case 2: {
                Pedido p = colaCiudad.dequeue();
                cout << "Pedido despachado (pendiente para el Avance 2)\n";
                break;
            }
            case 3: {
                Pedido p = colaCiudad.front();
                cout << "Pedido al frente (pendiente para el Avance 2)\n";
                break;
            }
            case 4:
                cout << (colaCiudad.estaVacia() ? "Si, esta vacia\n" : "No, tiene pedidos\n");
                break;
            case 5:
                cout << "Tamano: " << colaCiudad.tamano() << "\n";
                break;
            case 6:
                colaCiudad.mostrar();
                break;
            case 0:
                cout << "Saliendo...\n";
                break;
            default:
                cout << "Opcion invalida\n";
        }
    }

    return 0;
}
