#include <iostream>
#include <sstream>
#include <stdexcept>
#include "Pedido.h"
#include "ColaEstatica.h"
#include "ColaEnlazada.h"
using namespace std;

// Programa de pruebas del Rol 1 (Bodega de pedidos).
// Para cada estructura corre los casos limite que pide el proyecto: vacia,
// llena, un solo elemento, y valor que no existe. Imprime lo que se
// esperaba al lado de lo que realmente dio el programa.

string textoPedido(const Pedido& p) {
    if (p.estaVacio()) return "(pedido vacio)";
    ostringstream s;
    s << p.id << "|" << p.tienda << "|" << p.zona << "|" << p.cajas;
    return s.str();
}

void imprimirCaso(const string& caso, const string& esperado, const string& obtenido) {
    string resultado = (esperado == obtenido) ? "OK" : "FALLO";
    cout << "  [" << resultado << "] " << caso << "\n";
    cout << "      Esperado: " << esperado << "\n";
    cout << "      Obtenido: " << obtenido << "\n";
}

void probarColaEstatica() {
    cout << "\n=== Pruebas de ColaEstatica ===\n";
    ColaEstatica cola;

    // Caso: vacia
    imprimirCaso("estaVacia() en una cola recien creada",
                 "true", cola.estaVacia() ? "true" : "false");
    imprimirCaso("front() en una cola vacia",
                 "(pedido vacio)", textoPedido(cola.front()));
    {
        string obtenido;
        try {
            cola.dequeue();
            obtenido = "no lanzo error (incorrecto)";
        } catch (const underflow_error& e) {
            obtenido = "lanzo error: " + string(e.what());
        }
        imprimirCaso("dequeue() en una cola vacia",
                     "lanzo error: ColaEstatica vacia: no hay pedido que despachar.",
                     obtenido);
    }

    // Caso: un solo elemento
    cola.enqueue(Pedido("P900", "Pulperia Prueba", "Norte", 5));
    imprimirCaso("tamano() con un solo elemento", "1", to_string(cola.tamano()));
    imprimirCaso("front() con un solo elemento",
                 "P900|Pulperia Prueba|Norte|5", textoPedido(cola.front()));
    Pedido sacado = cola.dequeue();
    imprimirCaso("dequeue() saca el unico elemento",
                 "P900|Pulperia Prueba|Norte|5", textoPedido(sacado));
    imprimirCaso("estaVacia() despues de sacar el unico elemento",
                 "true", cola.estaVacia() ? "true" : "false");

    // Caso: llena
    for (int i = 0; i < cola.capacidad(); i++) {
        cola.enqueue(Pedido("L" + to_string(i), "Tienda", "Sur", 1));
    }
    {
        string obtenido;
        try {
            cola.enqueue(Pedido("DEMAS", "Tienda", "Sur", 1));
            obtenido = "no lanzo error (incorrecto)";
        } catch (const overflow_error& e) {
            obtenido = "lanzo error de cola llena";
        }
        imprimirCaso("enqueue() con la cola llena (capacidad " + to_string(cola.capacidad()) + ")",
                     "lanzo error de cola llena", obtenido);
    }

    // Caso: valor que no existe (se vacia la cola llena y se vuelve a pedir)
    while (!cola.estaVacia()) {
        cola.dequeue();
    }
    imprimirCaso("front() luego de despachar todos los pedidos (ya no existe ninguno)",
                 "(pedido vacio)", textoPedido(cola.front()));
}

void probarColaEnlazada() {
    cout << "\n=== Pruebas de ColaEnlazada ===\n";
    ColaEnlazada cola;

    // Caso: vacia
    imprimirCaso("estaVacia() en una cola recien creada",
                 "true", cola.estaVacia() ? "true" : "false");
    imprimirCaso("front() en una cola vacia",
                 "(pedido vacio)", textoPedido(cola.front()));
    {
        string obtenido;
        try {
            cola.dequeue();
            obtenido = "no lanzo error (incorrecto)";
        } catch (const underflow_error& e) {
            obtenido = "lanzo error: " + string(e.what());
        }
        imprimirCaso("dequeue() en una cola vacia",
                     "lanzo error: ColaEnlazada vacia: no hay pedido que despachar.",
                     obtenido);
    }

    // Caso: un solo elemento
    cola.enqueue(Pedido("P901", "Mini Super Prueba", "Este", 3));
    imprimirCaso("tamano() con un solo elemento", "1", to_string(cola.tamano()));
    imprimirCaso("front() con un solo elemento",
                 "P901|Mini Super Prueba|Este|3", textoPedido(cola.front()));
    Pedido sacado = cola.dequeue();
    imprimirCaso("dequeue() saca el unico elemento",
                 "P901|Mini Super Prueba|Este|3", textoPedido(sacado));
    imprimirCaso("estaVacia() despues de sacar el unico elemento",
                 "true", cola.estaVacia() ? "true" : "false");

    // Caso: llena -> no aplica, la ColaEnlazada no tiene capacidad fija
    cout << "  [N/A] enqueue() con la cola llena: la ColaEnlazada no tiene limite de tamano.\n";

    // Caso: valor que no existe (se agregan y se sacan varios, y se vuelve a pedir)
    cola.enqueue(Pedido("P902", "Abarrotes Prueba", "Oeste", 2));
    cola.enqueue(Pedido("P903", "Pulperia Prueba 2", "Oeste", 4));
    cola.dequeue();
    cola.dequeue();
    imprimirCaso("front() luego de despachar todos los pedidos (ya no existe ninguno)",
                 "(pedido vacio)", textoPedido(cola.front()));
}

int main() {
    probarColaEstatica();
    probarColaEnlazada();
    cout << "\nPruebas terminadas.\n";
    return 0;
}
