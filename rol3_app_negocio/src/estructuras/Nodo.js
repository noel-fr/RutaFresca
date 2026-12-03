export class Nodo {
  #valor;
  #siguiente;

  constructor(valor) {
    this.#valor = valor;
    this.#siguiente = null;
  }

  // Devuelve el valor guardado
  getValor() {}
  // Devuelve el siguiente nodo
  getSiguiente() {}
  // Cambia el siguiente nodo
  setSiguiente(nodo) {}
}