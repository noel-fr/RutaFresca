
import PilaEnlazada from "../estructuras/PilaEnlazada";
import ColaEnlazada from "../estructuras/ColaEnlazada";

// Compara el resultado esperado con el obtenido.
function probar(nombre, esperado, operacion) {
    let obtenido;

    try {
        obtenido = operacion();
    } catch (error) {
        obtenido = error.message;
    }

    return {
        nombre,
        esperado,
        obtenido,
        aprobado:
            JSON.stringify(esperado) ===
            JSON.stringify(obtenido),
    };
}

// Pruebas de la pila enlazada.
export function probarPila() {
    const pila = new PilaEnlazada();
    const resultados = [];

    resultados.push(
        probar("Pila inicialmente vacía", true,
            () => pila.estaVacia()),

        probar("Tamaño inicial", 0,
            () => pila.tamano()),

        probar("Peek con pila vacía", null,
            () => pila.peek()),

        probar("Pop con pila vacía", "La pila está vacía",
            () => pila.pop())
    );

    pila.push("Inicio");

    resultados.push(
        probar("Insertar un elemento", 1,
            () => pila.tamano()),

        probar("Consultar único elemento", "Inicio",
            () => pila.peek()),

        probar("Eliminar único elemento", "Inicio",
            () => pila.pop()),

        probar("Pila vacía después de eliminar", true,
            () => pila.estaVacia())
    );

    // Comprobar el orden LIFO.
    pila.push("Inicio");
    pila.push("Tendero");
    pila.push("Avisos");

    resultados.push(
        probar("Mostrar elementos", ["Avisos", "Tendero", "Inicio"],
            () => pila.mostrar()),

        probar("Orden LIFO", "Avisos",
            () => pila.pop()),

        probar("Nuevo tope", "Tendero",
            () => pila.peek()),

        probar("Tamaño después de pop", 2,
            () => pila.tamano())
    );

    pila.pop();
    pila.pop();

    resultados.push(
        probar("Vaciar completamente la pila", true,
            () => pila.estaVacia())
    );

    pila.push("Repartidor");

    resultados.push(
        probar("Reinsertar después de vaciar", "Repartidor",
            () => pila.peek())
    );

    return resultados;
}

// Pruebas de la cola enlazada.
export function probarCola() {
    const cola = new ColaEnlazada();
    const resultados = [];

    resultados.push(
        probar("Cola inicialmente vacía", true,
            () => cola.estaVacia()),

        probar("Tamaño inicial", 0,
            () => cola.tamano()),

        probar("Front con cola vacía", null,
            () => cola.front()),

        probar("Dequeue con cola vacía", "La cola está vacía",
            () => cola.dequeue())
    );

    cola.enqueue("P001");

    resultados.push(
        probar("Insertar un elemento", 1,
            () => cola.tamano()),

        probar("Consultar único elemento", "P001",
            () => cola.front()),

        probar("Eliminar único elemento", "P001",
            () => cola.dequeue()),

        probar("Cola vacía después de eliminar", true,
            () => cola.estaVacia())
    );

    // Comprobar el orden FIFO.
    cola.enqueue("P001");
    cola.enqueue("P002");
    cola.enqueue("P003");

    resultados.push(
        probar("Mostrar elementos", ["P001", "P002", "P003"],
            () => cola.mostrar()),

        probar("Orden FIFO", "P001",
            () => cola.dequeue()),

        probar("Nuevo frente", "P002",
            () => cola.front()),

        probar("Tamaño después de dequeue", 2,
            () => cola.tamano())
    );

    cola.dequeue();
    cola.dequeue();

    resultados.push(
        probar("Vaciar completamente la cola", true,
            () => cola.estaVacia())
    );

    cola.enqueue("P004");
    cola.enqueue("P005");

    resultados.push(
        probar("Reinsertar después de vaciar", ["P004", "P005"],
            () => cola.mostrar())
    );

    return resultados;
}
