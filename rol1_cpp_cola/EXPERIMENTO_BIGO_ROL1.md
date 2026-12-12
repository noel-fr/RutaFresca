# Experimento Big O – RutaFresca (Rol 1)

## Información general

- Responsable: Leonardo Alvarado (NATO)
- Rol: 1 – Bodega de pedidos
- Grupo: 2
- Asignatura: Estructuras de Datos

## Objetivo

Medir el tiempo real de las operaciones de la ColaEnlazada y compararlo contra una cola armada con un vector normal, para comprobar si el comportamiento coincide con la complejidad teórica O(1) y O(n).

## Metodología

El experimento se ejecutó en C++ (`rol1_cpp_cola/experimento_bigo_rol1.cpp`), compilado con `g++ -O2`, midiendo con `std::chrono::high_resolution_clock`.

Se usaron tres tamaños de entrada: 1,000, 10,000 y 100,000 pedidos.

Para `enqueue`+`dequeue` se repitió la operación 2,000 veces sobre una cola ya cargada con `n` pedidos, y se promedió el tiempo. Para `mostrar()` se midió una sola pasada completa, porque ya recorre todos los elementos de una vez.

Como punto de comparación se usó una "cola" hecha con `std::vector`, donde sacar el primero significa `erase(vector.begin())`: eso obliga a correr todos los elementos restantes una posición hacia atrás, igual que shift() en un arreglo.

## Resultados obtenidos

Tiempos en milisegundos.

### Enqueue + Dequeue (promedio de 2,000 repeticiones)

| n | ColaEnlazada | Vector (push_back + erase(0)) |
|---|---:|---:|
| 1,000 | 0.000223 | 0.016619 |
| 10,000 | 0.000233 | 0.113641 |
| 100,000 | 0.000151 | 1.022956 |

### mostrar() (una sola pasada completa)

| n | ColaEnlazada.mostrar() |
|---|---:|
| 1,000 | 0.165899 |
| 10,000 | 1.660561 |
| 100,000 | 13.906719 |

## Complejidad teórica

| Estructura | Operación | Complejidad |
|---|---|---|
| ColaEnlazada | enqueue(x) | O(1) |
| ColaEnlazada | dequeue() | O(1) |
| ColaEnlazada | front() | O(1) |
| ColaEnlazada | estaVacia() | O(1) |
| ColaEnlazada | tamano() | O(1) |
| ColaEnlazada | mostrar() | O(n) |
| ColaEstatica | enqueue(x) / dequeue() | O(1) |
| Vector tradicional | push_back() + erase(0) | O(n) |

## Análisis de resultados

El tiempo de `enqueue`+`dequeue` en la ColaEnlazada se mantuvo prácticamente igual en los tres tamaños (entre 0.00015 y 0.00023 ms), sin importar si la cola tenía 1,000 o 100,000 pedidos. Esto es consistente con O(1): la cola siempre agrega al final y saca del frente usando los punteros directos, sin recorrer nada.

El vector, en cambio, creció de forma aproximadamente proporcional a n: de 0.0166 ms con 1,000 elementos a 1.02 ms con 100,000, cerca de 61 veces más lento. Esto pasa porque `erase(begin())` tiene que recorrer y mover todos los elementos que quedan, uno por uno.

`mostrar()` también creció con n (de 0.17 ms a 13.9 ms, aproximadamente 84 veces más al pasar de 1,000 a 100,000 elementos), porque necesita recorrer el nodo por nodo hasta el final para imprimir cada pedido. Eso es consistente con O(n).

## Conclusión

Los resultados obtenidos coinciden con la complejidad teórica: las operaciones que usan directamente el frente o el final de la cola (enqueue, dequeue, front) se mantienen constantes sin importar cuántos pedidos haya, mientras que mostrar(), que sí recorre toda la cola, crece de forma lineal.

Esto confirma por qué la ColaEnlazada es la estructura correcta para la bodega de pedidos: aunque lleguen miles de pedidos, registrar uno nuevo o despachar el siguiente siempre toma el mismo tiempo.

Los tiempos corresponden a una ejecución experimental y pueden variar según la máquina donde se corra.

## Evidencias

La salida real del experimento está en `evidencias/03_experimento_bigo.txt`.
