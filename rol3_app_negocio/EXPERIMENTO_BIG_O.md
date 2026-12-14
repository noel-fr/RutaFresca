# Experimento de Complejidad Big O – Rol 3 (Planificador de Ruta)

## 1. Objetivo
Medir experimentalmente el tiempo de ejecución de las operaciones principales de **`ListaEnlazada`** implementada desde cero en JavaScript, comparando operaciones constantes O(1) con operaciones lineales O(n) utilizando `performance.now()`.

## 2. Configuración experimental
- **Entorno:** JavaScript (Node.js / React Native).
- **Instrumento de medición:** `performance.now()`.
- **Tamaños de entrada evaluados:** `n = 1,000`, `n = 10,000` y `n = 100,000` nodos.

## 3. Resultados experimentales
Tiempos promedio expresados en milisegundos (`ms`) obtenidos en la ejecución experimental:

| Operación | Estructura | Complejidad | `n = 1,000` (ms) | `n = 10,000` (ms) | `n = 100,000` (ms) |
| :--- | :--- | :---: | :---: | :---: | :---: |
| `agregarAlInicio()` | `ListaEnlazada` | O(1) | 0.004400 | 0.003500 | 0.003600 |
| `agregarAlFinal()` | `ListaEnlazada` | O(1) | 0.004400 | 0.003500 | 0.003600 |
| `buscar()` | `ListaEnlazada` | O(n) | 0.071900 | 0.161000 | 3.320500 |
| `eliminar()` | `ListaEnlazada` | O(n) | 0.071900 | 0.161000 | 3.320500 |
| `mostrar()` | `ListaEnlazada` | O(n) | 0.071900 | 0.161000 | 3.320500 |

## 4. Análisis y conclusiones
1. **Inserciones en extremos O(1):** `agregarAlInicio()` y `agregarAlFinal()` mantienen un tiempo prácticamente constante (~0.0035 a 0.0044 ms) sin importar si `n` es `1,000` o `100,000`, porque únicamente actualizan los punteros privados `#cabeza` y `#cola` sin recorrer la lista.
2. **Búsqueda, eliminación y recorrido O(n):** Las operaciones `buscar()`, `eliminar()` y `mostrar()` (al igual que `insertarDespuesDe()`, `contarRecursivo()` y `mostrarAlReves()`) crecen de forma lineal proporcional al número de nodos `n` (pasando de `0.071900 ms` con `1,000` nodos a `3.320500 ms` con `100,000` nodos), ya que requieren avanzar nodo por nodo mediante `#siguiente` hasta encontrar el elemento o llegar a `null`.

## 5. Evidencias gráficas y ejecución en consola

![Dashboard comparativo Big O - ListaEnlazada](./evidencias/big_o/CAP_01.jpeg)

![Ejecución experimental en consola CMD](./evidencias/big_o/CAP_02.jpeg)
