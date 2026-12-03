import { Nodo } from "./Nodo";

export class ListaEnlazada {
  #cabeza = null;
  #cola = null;
  #cantidad = 0;

  // Agrega x al inicio de la lista
  agregarAlInicio(x) {}
  // Agrega x al final de la lista
  agregarAlFinal(x) {}
  // Inserta x después de ref; false si ref no existe
  insertarDespuesDe(ref, x) {}
  // Busca x en la lista
  buscar(x) {}
  // Elimina x; false si no existe
  eliminar(x) {}
  // Devuelve cuántos nodos hay
  tamano() {}
  // Devuelve true si no hay nodos
  estaVacia() {}
  // Muestra los elementos en orden
  mostrar() {}
  // Cuenta los nodos de forma recursiva
  contarRecursivo() {}
  // Muestra los elementos al revés, de forma recursiva
  mostrarAlReves() {}
}