import { Nodo } from "./Nodo";

// ---------------------------------------------------------------------------
// Funciones auxiliares (fuera de la clase para no exponer nada de la lista).
// ---------------------------------------------------------------------------

// Indica si el valor guardado en un nodo coincide con x.
// - Si son iguales (===), coincide.
// - Si el valor es una parada (objeto), x puede ser otra parada (se compara
//   por idPedido) o un texto con el idPedido o el nombre de la tienda.
function coincide(valor, x) {
  if (valor === x) return true;
  if (valor !== null && typeof valor === "object") {
    if (x !== null && typeof x === "object") {
      return valor.idPedido !== undefined && valor.idPedido === x.idPedido;
    }
    return valor.idPedido === x || valor.tienda === x;
  }
  return false;
}

// Recorre la lista desde 'inicio' y devuelve el primer nodo que coincide con x.
function buscarNodo(inicio, x) {
  let actual = inicio;
  while (actual !== null) {
    if (coincide(actual.getValor(), x)) return actual;
    actual = actual.getSiguiente();
  }
  return null;
}

// Cantidad de cajas de un valor: las paradas traen cantidadCajas.
function cajasDe(valor) {
  if (valor !== null && typeof valor === "object") {
    return Number(valor.cantidadCajas) || 0;
  }
  return 0;
}

// RECURSIVO: suma las cajas desde 'nodo' hasta el final.
//   Caso base: nodo === null  ->  0
//   Caso recursivo: cajas de este nodo + cajas del resto de la lista
function contarCajas(nodo) {
  if (nodo === null) return 0;
  return cajasDe(nodo.getValor()) + contarCajas(nodo.getSiguiente());
}

// RECURSIVO: devuelve los valores desde 'nodo' hasta el final, en orden inverso.
//   Caso base: nodo === null  ->  []
//   Caso recursivo: primero se resuelve el resto; al regresar, se agrega el
//   valor de este nodo (por eso el último nodo sale primero).
// Si se manda 'traza' (un arreglo), se anota cada evento de la pila de
// llamadas para poder dibujarla paso a paso en pantalla.
function alReves(nodo, nivel, traza) {
  if (traza) {
    traza.push({ accion: "llamar", nivel, valor: nodo === null ? null : nodo.getValor() });
  }

  if (nodo === null) {
    if (traza) {
      traza.push({ accion: "base", nivel });
      traza.push({ accion: "retornar", nivel });
    }
    return [];
  }

  const resultado = alReves(nodo.getSiguiente(), nivel + 1, traza);
  resultado.push(nodo.getValor());

  if (traza) {
    traza.push({ accion: "emitir", nivel, valor: nodo.getValor() });
    traza.push({ accion: "retornar", nivel });
  }
  return resultado;
}

// ---------------------------------------------------------------------------
// Lista enlazada con cabeza y cola. Guarda las paradas de la ruta del día.
// ---------------------------------------------------------------------------
export class ListaEnlazada {
  #cabeza = null;
  #cola = null;
  #cantidad = 0;

  // Agrega una parada al inicio de la lista. O(1)
  agregarAlInicio(x) {
    const nuevo = new Nodo(x);
    if (this.#cabeza === null) {
      this.#cabeza = nuevo;
      this.#cola = nuevo;
    } else {
      nuevo.setSiguiente(this.#cabeza);
      this.#cabeza = nuevo;
    }
    this.#cantidad++;
  }

  // Agrega una parada al final de la lista. O(1) gracias a la cola
  agregarAlFinal(x) {
    const nuevo = new Nodo(x);
    if (this.#cola === null) {
      this.#cabeza = nuevo;
      this.#cola = nuevo;
    } else {
      this.#cola.setSiguiente(nuevo);
      this.#cola = nuevo;
    }
    this.#cantidad++;
  }

  // Inserta x justo después de ref; devuelve false si ref no existe. O(n)
  insertarDespuesDe(ref, x) {
    const nodoRef = buscarNodo(this.#cabeza, ref);
    if (nodoRef === null) return false;

    const nuevo = new Nodo(x);
    nuevo.setSiguiente(nodoRef.getSiguiente());
    nodoRef.setSiguiente(nuevo);
    if (nodoRef === this.#cola) this.#cola = nuevo; // quedó de último
    this.#cantidad++;
    return true;
  }

  // Busca una parada; devuelve el valor guardado o null si no existe. O(n)
  buscar(x) {
    const nodo = buscarNodo(this.#cabeza, x);
    return nodo === null ? null : nodo.getValor();
  }

  // Elimina una parada; devuelve false si no existe. O(n)
  eliminar(x) {
    let previo = null;
    let actual = this.#cabeza;

    while (actual !== null && !coincide(actual.getValor(), x)) {
      previo = actual;
      actual = actual.getSiguiente();
    }
    if (actual === null) return false; // no existe

    if (previo === null) {
      this.#cabeza = actual.getSiguiente(); // era el primero
    } else {
      previo.setSiguiente(actual.getSiguiente());
    }
    if (actual === this.#cola) this.#cola = previo; // era el último

    this.#cantidad--;
    return true;
  }

  // Devuelve cuántas paradas hay. O(1)
  tamano() {
    return this.#cantidad;
  }

  // Devuelve true si la lista no tiene paradas. O(1)
  estaVacia() {
    return this.#cabeza === null;
  }

  // Devuelve las paradas en orden, de la cabeza a la cola. O(n)
  mostrar() {
    const salida = [];
    let actual = this.#cabeza;
    while (actual !== null) {
      salida.push(actual.getValor());
      actual = actual.getSiguiente();
    }
    return salida;
  }

  // RECURSIVO: cuenta las cajas totales de la ruta. O(n)
  contarRecursivo() {
    return contarCajas(this.#cabeza);
  }

  // RECURSIVO: devuelve las paradas al revés (orden de carga del camión). O(n)
  // Con 'traza' (arreglo) anota la pila de llamadas para dibujarla.
  mostrarAlReves(traza = null) {
    return alReves(this.#cabeza, 0, traza);
  }
}
