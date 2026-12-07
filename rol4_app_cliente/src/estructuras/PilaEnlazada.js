
import Nodo from "./Nodo";

// Pila enlazada para gestionar la navegación.
export default class PilaEnlazada {

    #tope;
    #cantidad;

    constructor() {
        this.#tope = null;
        this.#cantidad = 0;
    }

    // Agrega un elemento al tope de la pila.
    push(x) {
        const nuevo = new Nodo(x);

        nuevo.siguiente = this.#tope;
        this.#tope = nuevo;
        this.#cantidad++;
    }

    // Elimina y devuelve el elemento del tope.
    pop() {
        if (this.estaVacia()) {
            throw new Error("La pila está vacía");
        }

        const dato = this.#tope.dato;

        this.#tope = this.#tope.siguiente;
        this.#cantidad--;

        return dato;
    }

    // Consulta el elemento del tope sin eliminarlo.
    peek() {
        if (this.estaVacia()) {
            return null;
        }

        return this.#tope.dato;
    }

    // Comprueba si la pila está vacía.
    estaVacia() {
        return this.#tope === null;
    }

    // Devuelve la cantidad de elementos.
    tamano() {
        return this.#cantidad;
    }

    // Muestra los elementos de la pila.
    mostrar() {
        const elementos = [];
        let actual = this.#tope;

        while (actual !== null) {
            elementos.push(actual.dato);
            actual = actual.siguiente;
        }

        return elementos;
    }
}
