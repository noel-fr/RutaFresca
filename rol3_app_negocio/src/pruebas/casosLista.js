import { ListaEnlazada } from "../estructuras/ListaEnlazada";

// Crea una lista con los valores dados, agregados al final.
function crear(...valores) {
  const lista = new ListaEnlazada();
  valores.forEach((v) => lista.agregarAlFinal(v));
  return lista;
}

// Crea una parada de ejemplo.
function parada(idPedido, tienda, cantidadCajas) {
  return { idPedido, tienda, zona: "Norte", cantidadCajas };
}

// Cada caso dice qué se espera y cómo se obtiene el resultado real.
const CASOS = [
  // ----- Lista vacía -----
  { grupo: "Vacía", nombre: "estaVacia()", esperado: true, correr: () => new ListaEnlazada().estaVacia() },
  { grupo: "Vacía", nombre: "tamano()", esperado: 0, correr: () => new ListaEnlazada().tamano() },
  { grupo: "Vacía", nombre: "mostrar()", esperado: [], correr: () => new ListaEnlazada().mostrar() },
  { grupo: "Vacía", nombre: "buscar(1)", esperado: null, correr: () => new ListaEnlazada().buscar(1) },
  { grupo: "Vacía", nombre: "eliminar(1)", esperado: false, correr: () => new ListaEnlazada().eliminar(1) },
  { grupo: "Vacía", nombre: "insertarDespuesDe(1, 2)", esperado: false, correr: () => new ListaEnlazada().insertarDespuesDe(1, 2) },
  { grupo: "Vacía", nombre: "contarRecursivo()", esperado: 0, correr: () => new ListaEnlazada().contarRecursivo() },
  { grupo: "Vacía", nombre: "mostrarAlReves()", esperado: [], correr: () => new ListaEnlazada().mostrarAlReves() },

  // ----- Un solo elemento -----
  { grupo: "Un elemento", nombre: "agregarAlFinal('A') y mostrar()", esperado: ["A"], correr: () => crear("A").mostrar() },
  { grupo: "Un elemento", nombre: "agregarAlInicio('A') y tamano()", esperado: 1, correr: () => { const l = new ListaEnlazada(); l.agregarAlInicio("A"); return l.tamano(); } },
  { grupo: "Un elemento", nombre: "mostrarAlReves()", esperado: ["A"], correr: () => crear("A").mostrarAlReves() },
  { grupo: "Un elemento", nombre: "eliminar('A') deja la lista vacía", esperado: [true, true], correr: () => { const l = crear("A"); return [l.eliminar("A"), l.estaVacia()]; } },
  { grupo: "Un elemento", nombre: "eliminar('A') y luego agregarAlFinal('B')", esperado: ["B"], correr: () => { const l = crear("A"); l.eliminar("A"); l.agregarAlFinal("B"); return l.mostrar(); } },

  // ----- Valor que no existe -----
  { grupo: "No existe", nombre: "buscar('Z')", esperado: null, correr: () => crear("A", "B").buscar("Z") },
  { grupo: "No existe", nombre: "eliminar('Z') no cambia la lista", esperado: [false, ["A", "B"]], correr: () => { const l = crear("A", "B"); return [l.eliminar("Z"), l.mostrar()]; } },
  { grupo: "No existe", nombre: "insertarDespuesDe('Z', 'X') no cambia la lista", esperado: [false, 2], correr: () => { const l = crear("A", "B"); return [l.insertarDespuesDe("Z", "X"), l.tamano()]; } },

  // ----- Operaciones normales -----
  { grupo: "Normales", nombre: "agregarAlInicio('A') a [B, C]", esperado: ["A", "B", "C"], correr: () => { const l = crear("B", "C"); l.agregarAlInicio("A"); return l.mostrar(); } },
  { grupo: "Normales", nombre: "agregarAlFinal('D') a [A, B, C]", esperado: ["A", "B", "C", "D"], correr: () => { const l = crear("A", "B", "C"); l.agregarAlFinal("D"); return l.mostrar(); } },
  { grupo: "Normales", nombre: "insertarDespuesDe('B', 'X') en [A, B, C]", esperado: ["A", "B", "X", "C"], correr: () => { const l = crear("A", "B", "C"); l.insertarDespuesDe("B", "X"); return l.mostrar(); } },
  { grupo: "Normales", nombre: "insertarDespuesDe(último) y luego agregarAlFinal (cola correcta)", esperado: ["A", "B", "C", "D"], correr: () => { const l = crear("A", "B"); l.insertarDespuesDe("B", "C"); l.agregarAlFinal("D"); return l.mostrar(); } },
  { grupo: "Normales", nombre: "eliminar el primero de [A, B, C], luego agregarAlInicio('Z')", esperado: ["Z", "B", "C"], correr: () => { const l = crear("A", "B", "C"); l.eliminar("A"); l.agregarAlInicio("Z"); return l.mostrar(); } },
  { grupo: "Normales", nombre: "eliminar el último de [A, B, C], luego agregarAlFinal('D')", esperado: ["A", "B", "D"], correr: () => { const l = crear("A", "B", "C"); l.eliminar("C"); l.agregarAlFinal("D"); return l.mostrar(); } },
  { grupo: "Normales", nombre: "eliminar el del medio de [A, B, C]", esperado: ["A", "C"], correr: () => { const l = crear("A", "B", "C"); l.eliminar("B"); return l.mostrar(); } },
  { grupo: "Normales", nombre: "buscar por idPedido ('P2')", esperado: parada("P2", "Tienda 2", 2), correr: () => crear(parada("P1", "Tienda 1", 1), parada("P2", "Tienda 2", 2)).buscar("P2") },
  { grupo: "Normales", nombre: "buscar por tienda ('Tienda 1')", esperado: parada("P1", "Tienda 1", 1), correr: () => crear(parada("P1", "Tienda 1", 1), parada("P2", "Tienda 2", 2)).buscar("Tienda 1") },

  // ----- Recursivos -----
  { grupo: "Recursivos", nombre: "contarRecursivo() con cajas 3 + 2 + 4", esperado: 9, correr: () => crear(parada("P1", "T1", 3), parada("P2", "T2", 2), parada("P3", "T3", 4)).contarRecursivo() },
  { grupo: "Recursivos", nombre: "mostrarAlReves() de [1, 2, 3]", esperado: [3, 2, 1], correr: () => crear(1, 2, 3).mostrarAlReves() },
  { grupo: "Recursivos", nombre: "mostrarAlReves() no modifica la lista", esperado: [1, 2, 3], correr: () => { const l = crear(1, 2, 3); l.mostrarAlReves(); return l.mostrar(); } },

  // ----- "Llena": la lista enlazada no tiene capacidad fija -----
  { grupo: "Llena", nombre: "500 nodos (sin capacidad fija): tamano()", esperado: 500, correr: () => { const l = new ListaEnlazada(); for (let i = 0; i < 500; i++) l.agregarAlFinal(parada("P" + i, "T" + i, 1)); return l.tamano(); } },
  { grupo: "Llena", nombre: "500 nodos: contarRecursivo()", esperado: 500, correr: () => { const l = new ListaEnlazada(); for (let i = 0; i < 500; i++) l.agregarAlFinal(parada("P" + i, "T" + i, 1)); return l.contarRecursivo(); } },
];

// Ejecuta todos los casos y devuelve el resultado de cada uno.
export function ejecutarPruebas() {
  return CASOS.map((caso) => {
    let obtenido;
    try {
      obtenido = caso.correr();
    } catch (error) {
      obtenido = "ERROR: " + error.message;
    }
    const esperadoTexto = JSON.stringify(caso.esperado);
    const obtenidoTexto = JSON.stringify(obtenido);
    return {
      grupo: caso.grupo,
      nombre: caso.nombre,
      esperado: esperadoTexto,
      obtenido: obtenidoTexto === undefined ? "undefined" : obtenidoTexto,
      ok: esperadoTexto === obtenidoTexto,
    };
  });
}
