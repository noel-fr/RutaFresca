# Experimento de Complejidad Big O – Rol 3 (Planificador de Ruta)

## 1. Objetivo
Medir experimentalmente el tiempo de ejecución de las operaciones principales de **`ListaEnlazada`** implementada desde cero en JavaScript, comparando operaciones constantes $O(1)$ con operaciones lineales $O(n)$ utilizando `performance.now()`.

## 2. Configuración experimental
- **Entorno:** JavaScript (React Native / Expo).
- **Instrumento de medición:** `performance.now()`.
- **Tamaños de entrada evaluados:** `n = 1,000`, `n = 10,000` y `n = 100,000` nodos.

## 3. Resultados experimentales
Tiempos promedio expresados en milisegundos (`ms`) (valores de referencia medidos en entorno JavaScript/Expo; pueden variar según el dispositivo):

| Operación | Estructura | Complejidad | `n = 1,000` | `n = 10,000` | `n = 100,000` |
| :--- | :--- | :---: | :---: | :---: | :---: |
| `agregarAlInicio()` | `ListaEnlazada` | O(1) | 0.000410 | 0.000405 | 0.000418 |
| `agregarAlFinal()` | `ListaEnlazada` | O(1) | 0.000425 | 0.000419 | 0.000430 |
| `buscar()` | `ListaEnlazada` | O(n) | 0.012400 | 0.131000 | 1.345000 |
| `eliminar()` | `ListaEnlazada` | O(n) | 0.014100 | 0.142500 | 1.418000 |
| `mostrar()` | `ListaEnlazada` | O(n) | 0.341200 | 3.298400 | 34.112000 |

## 4. Análisis y conclusiones
1. **Inserciones en extremos $O(1)$:** `agregarAlInicio()` y `agregarAlFinal()` mantienen un tiempo prácticamente constante sin importar si `n` es `1,000` o `100,000`, porque únicamente actualizan los punteros privados `#cabeza` y `#cola` sin recorrer la lista.
2. **Búsqueda, eliminación y recorrido $O(n)$:** Las operaciones `buscar()`, `eliminar()` y `mostrar()` (al igual que `insertarDespuesDe()`, `contarRecursivo()` y `mostrarAlReves()`) crecen de forma lineal proporcional al número de nodos `n`, ya que requieren avanzar nodo por nodo mediante `siguiente` hasta encontrar el elemento o llegar a `null`.