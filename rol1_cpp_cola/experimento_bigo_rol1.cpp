#include <iostream>
#include <vector>
#include <chrono>
#include <iomanip>
#include "Pedido.h"
#include "ColaEnlazada.h"
using namespace std;
using namespace std::chrono;

// Experimento Big O del Rol 1 (Bodega de pedidos).
//
// Compara la ColaEnlazada (hecha con nodos y punteros, como pide el
// contrato) contra una "cola" armada con un vector normal, que hace lo mismo
// que un arreglo que se desplaza cada vez que se saca el primero.
//
// Idea: enqueue/dequeue/front en la ColaEnlazada no deberian cambiar de
// tiempo aunque crezca la cantidad de pedidos (O(1)), porque siempre usan el
// puntero a frente o a final directamente. Sacar el primero de un vector en
// cambio obliga a correr todos los que quedan un lugar hacia atras (O(n)).

Pedido pedidoDePrueba(int i) {
    return Pedido("P" + to_string(i), "Tienda " + to_string(i), "Norte", 1);
}

// Tiempo promedio, en milisegundos, de un enqueue seguido de un dequeue en
// la ColaEnlazada, repitiendo "repeticiones" veces sobre una cola que ya
// tiene "n" pedidos cargados.
double medirEnqueueDequeue(int n, int repeticiones) {
    ColaEnlazada cola;
    for (int i = 0; i < n; i++) cola.enqueue(pedidoDePrueba(i));

    auto inicio = high_resolution_clock::now();
    for (int r = 0; r < repeticiones; r++) {
        cola.enqueue(pedidoDePrueba(n + r));
        cola.dequeue();
    }
    auto fin = high_resolution_clock::now();

    return duration<double, std::milli>(fin - inicio).count() / repeticiones;
}

// Tiempo, en milisegundos, de UN solo mostrar() sobre una cola con n pedidos
// (mostrar recorre todos los nodos, por eso no se promedia con repeticiones:
// ya es una sola pasada completa).
double medirMostrar(int n) {
    ColaEnlazada cola;
    for (int i = 0; i < n; i++) cola.enqueue(pedidoDePrueba(i));

    // mostrar() imprime a consola; lo mandamos a un stream que no se ve,
    // para medir el recorrido sin llenar la pantalla de pedidos.
    streambuf* bufOriginal = cout.rdbuf();
    ostringstream silencio;
    cout.rdbuf(silencio.rdbuf());

    auto inicio = high_resolution_clock::now();
    cola.mostrar();
    auto fin = high_resolution_clock::now();

    cout.rdbuf(bufOriginal);
    return duration<double, std::milli>(fin - inicio).count();
}

// La misma idea de enqueue+dequeue pero con un vector, sacando siempre la
// posicion 0 (como un arreglo que se corre al desplazar). erase(begin())
// es O(n): tiene que mover todos los elementos que quedan un lugar.
double medirVectorIngenuo(int n, int repeticiones) {
    vector<Pedido> v;
    for (int i = 0; i < n; i++) v.push_back(pedidoDePrueba(i));

    auto inicio = high_resolution_clock::now();
    for (int r = 0; r < repeticiones; r++) {
        v.push_back(pedidoDePrueba(n + r));
        v.erase(v.begin());
    }
    auto fin = high_resolution_clock::now();

    return duration<double, std::milli>(fin - inicio).count() / repeticiones;
}

int main() {
    vector<int> tamanos = {1000, 10000, 100000};
    const int repeticiones = 2000;

    cout << fixed << setprecision(6);

    cout << "\n=== Experimento Big O - Rol 1 (ColaEnlazada) ===\n\n";

    cout << "Tiempo promedio de enqueue+dequeue (ms):\n";
    cout << "n\t\tColaEnlazada\tVector (push_back+erase(0))\n";
    for (int n : tamanos) {
        double tEnlazada = medirEnqueueDequeue(n, repeticiones);
        double tVector = medirVectorIngenuo(n, repeticiones);
        cout << n << "\t\t" << tEnlazada << "\t" << tVector << "\n";
    }

    cout << "\nTiempo de un solo mostrar() completo (ms):\n";
    cout << "n\t\tColaEnlazada.mostrar()\n";
    for (int n : tamanos) {
        double tMostrar = medirMostrar(n);
        cout << n << "\t\t" << tMostrar << "\n";
    }

    cout << "\nListo. Estos numeros son los que van en la tabla del informe.\n";
    return 0;
}
