
// Clase que representa un nodo de una estructura enlazada.
export default class Nodo {

    #dato;
    #siguiente;

    constructor(dato) {
        this.#dato = dato;
        this.#siguiente = null;
    }

    // Obtiene el dato almacenado.
    get dato() {
        return this.#dato;
    }

    // Obtiene la referencia al siguiente nodo.
    get siguiente() {
        return this.#siguiente;
    }

    // Establece la referencia al siguiente nodo.
    set siguiente(nodo) {
        this.#siguiente = nodo;
    }
}
