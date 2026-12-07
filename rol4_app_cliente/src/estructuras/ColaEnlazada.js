
import Nodo from "./Nodo";

// Cola enlazada para gestionar paradas y avisos.
export default class ColaEnlazada {

    #frente;
    #final;
    #cantidad;

    constructor() {
        this.#frente = null;
        this.#final = null;
        this.#cantidad = 0;
    }

    // Agrega un elemento al final de la cola.
    enqueue(x) {
        const nuevo = new Nodo(x);
        if (this.estaVacia()) {
            this.#frente = nuevo;
            this.#final = nuevo;
        } else {
            this.#final.siguiente = nuevo;
            this.#final = nuevo;
        }

        this.#cantidad++;
    }

    // Elimina y devuelve el primer elemento.
    dequeue() {
        if (this.estaVacia()) {
            throw new Error("La cola está vacía");
        }

        const dato = this.#frente.dato;

        this.#frente = this.#frente.siguiente;
        this.#cantidad--;

        // Si se eliminó el último nodo,
        // la referencia final también queda vacía.
        if (this.#frente === null) {
            this.#final = null;
        }

        return dato;

    }

    // Consulta el primer elemento sin eliminarlo.
    front() {
        if (this.estaVacia()) {
            return null;
        }

        return this.#frente.dato;
    }

    // Comprueba si la cola está vacía.
    estaVacia() {
        return this.#frente === null;
    }

    // Devuelve la cantidad de elementos.
    tamano() {
        return this.#cantidad;
    }

    // Muestra los elementos de la cola.
    mostrar() {
        const elementos = [];
        let actual = this.#frente;

        while (actual !== null) {
            elementos.push(actual.dato);
            actual = actual.siguiente;
        }

        return elementos;
    }
}
