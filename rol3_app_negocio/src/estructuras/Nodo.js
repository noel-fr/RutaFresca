// Nodo de la lista enlazada. Guarda una parada de la ruta y apunta al siguiente nodo.
export class Nodo {
  #valor;
  #siguiente;

  constructor(valor) {
    this.#valor = valor;
    this.#siguiente = null;
  }

  // Devuelve el valor (la parada) guardado en el nodo
  getValor() {
    return this.#valor;
  }
  // Devuelve el siguiente nodo, o null si este es el último
  getSiguiente() {
    return this.#siguiente;
  }
  // Cambia el siguiente nodo
  setSiguiente(nodo) {
    this.#siguiente = nodo;
  }
}
