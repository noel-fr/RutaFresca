#include <iostream>
#include <string>
#include "PilaEstatica.h"
#include "PilaEnlazada.h"

int pasadas = 0, total = 0;

void verificar(bool condicion, const std::string& descripcion) {
    total++;
    if (condicion) pasadas++;
    std::cout << (condicion ? "[OK]    " : "[FALLO] ") << descripcion << "\n";
}

// Devuelve true si la acción lanza una excepción
template <typename F>
bool lanza(F accion) {
    try { accion(); } catch (const std::exception&) { return true; }
    return false;
}

// Cuenta los objetos vivos para comprobar que el destructor libera los nodos
struct Rastreable {
    static int vivos;
    int valor;
    Rastreable(int v = 0) : valor(v) { vivos++; }
    Rastreable(const Rastreable& o) : valor(o.valor) { vivos++; }
    ~Rastreable() { vivos--; }
};
int Rastreable::vivos = 0;

// Pruebas comunes a las dos pilas (la pila recibida debe estar vacía y con capacidad >= 3)
template <typename P>
void probarComun(P& p, const std::string& nombre) {
    std::cout << "\n--- " << nombre << " ---\n";
    verificar(p.estaVacia(), "Pila nueva esta vacia");
    verificar(p.tamano() == 0, "Pila nueva tiene tamano 0");
    verificar(lanza([&] { p.pop(); }), "pop en pila vacia lanza excepcion");
    verificar(lanza([&] { p.peek(); }), "peek en pila vacia lanza excepcion");

    p.push(10); p.push(20); p.push(30);
    verificar(p.tamano() == 3, "Tras 3 push el tamano es 3");
    verificar(p.peek() == 30, "peek devuelve el ultimo elemento (30)");
    verificar(p.tamano() == 3, "peek no retira el elemento");
    verificar(p.pop() == 30 && p.pop() == 20 && p.pop() == 10, "pop respeta el orden LIFO");
    verificar(p.estaVacia(), "Queda vacia tras sacar todo");

    p.push(99);
    verificar(p.peek() == 99 && p.tamano() == 1, "Se puede reutilizar tras vaciarla");
    p.pop();
}

void probarEstatica() {
    PilaEstatica<int> p(3);
    probarComun(p, "PilaEstatica");

    verificar(p.capacidad() == 3, "capacidad() devuelve 3");
    verificar(!p.estaLlena(), "Pila vacia no esta llena");
    p.push(1); p.push(2); p.push(3);
    verificar(p.estaLlena(), "Con 3 elementos esta llena");
    verificar(lanza([&] { p.push(4); }), "push en pila llena lanza excepcion");
    verificar(p.tamano() == 3, "push fallido no cambia el tamano");
    p.pop();
    verificar(!p.estaLlena(), "Tras un pop ya no esta llena");

    verificar(lanza([] { PilaEstatica<int> x(0); }), "Capacidad 0 lanza excepcion");
    verificar(lanza([] { PilaEstatica<int> x(-5); }), "Capacidad negativa lanza excepcion");

    PilaEstatica<int> uno(1);
    uno.push(7);
    verificar(uno.estaLlena() && uno.pop() == 7 && uno.estaVacia(), "Capacidad 1 funciona");
}

void probarEnlazada() {
    PilaEnlazada<int> p;
    probarComun(p, "PilaEnlazada");

    for (int i = 0; i < 1000; i++) p.push(i);
    verificar(p.tamano() == 1000 && p.peek() == 999, "Soporta 1000 elementos");
    bool ordenCorrecto = true;
    for (int i = 999; i >= 0; i--) if (p.pop() != i) ordenCorrecto = false;
    verificar(ordenCorrecto && p.estaVacia(), "1000 pop salen en orden inverso");

    {
        PilaEnlazada<Rastreable> r;
        for (int i = 0; i < 5; i++) r.push(Rastreable(i));
        verificar(Rastreable::vivos == 5, "5 nodos vivos dentro de la pila");
    }
    verificar(Rastreable::vivos == 0, "El destructor libera todos los nodos");
}

int main() {
    probarEstatica();
    probarEnlazada();
    std::cout << "\nResultado: " << pasadas << " de " << total << " pruebas correctas\n";
    return pasadas == total ? 0 : 1;
}