
import PilaEnlazada from "../estructuras/PilaEnlazada";
import ColaEnlazada from "../estructuras/ColaEnlazada";

// Calcula el tiempo promedio de una operación.
function medir(operacion, repeticiones) {

    const inicio = performance.now();

    for (let i = 0; i < repeticiones; i++) {
        operacion();
    }

    const fin = performance.now();

    return (fin - inicio) / repeticiones;
}

// Ejecuta el experimento con tres tamaños.
export function ejecutarExperimento() {

    const tamanos = [1000, 10000, 100000];
    const resultados = [];

    for (let n of tamanos) {

        const pila = new PilaEnlazada();
        const cola = new ColaEnlazada();
        const arreglo = [];

        // Carga inicial fuera de las mediciones.
        for (let i = 0; i < n; i++) {
            pila.push(i);
            cola.enqueue(i);
            arreglo.push(i);
        }

        // Calentamiento previo.
        for (let i = 0; i < 100; i++) {
            pila.peek();
            cola.front();
        }

        pila.mostrar();
        cola.mostrar();

        // Operaciones de complejidad O(1).
        const tiempoPeek = medir(
            () => pila.peek(), 100000
        );

        const tiempoFront = medir(
            () => cola.front(), 100000
        );

        // Inserción y eliminación.
        // Conservamos el tamaño de la estructura.
        const tiempoPila = medir(() => {
            pila.push(n);
            pila.pop();
        }, 10000);

        const tiempoCola = medir(() => {
            cola.enqueue(n);
            cola.dequeue();
        }, 10000);

        // Operaciones de complejidad O(n).
        const tiempoMostrarPila = medir(
            () => pila.mostrar(), 30
        );

        const tiempoMostrarCola = medir(
            () => cola.mostrar(), 30
        );

        // Comparación con un arreglo tradicional.
        const tiempoArreglo = medir(() => {
            arreglo.push(n);
            arreglo.shift();
        }, 1000);

        resultados.push({
            n,
            tiempoPeek,
            tiempoFront,
            tiempoPila,
            tiempoCola,
            tiempoMostrarPila,
            tiempoMostrarCola,
            tiempoArreglo,
        });
    }

    return resultados;
}
