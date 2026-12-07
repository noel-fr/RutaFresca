# Experimento Big O – RutaFresca

## Información general

- Responsable: Faustino Noel Fajardo Ramírez
- Rol: 4 – App del repartidor y tendero
- Grupo: 2
- Asignatura: Estructuras de Datos

## Objetivo

Analizar experimentalmente la complejidad temporal de las operaciones de PilaEnlazada y ColaEnlazada, comparando su comportamiento con diferentes cantidades de elementos y con un arreglo tradicional.

## Metodología

El experimento fue ejecutado en un dispositivo móvil Samsung utilizando React Native, Expo y JavaScript.

Se utilizaron tres tamaños de entrada: 1,000, 10,000 y 100,000 elementos.

Los tiempos se midieron mediante performance.now(), realizando múltiples repeticiones para calcular el tiempo promedio de cada operación o par de operaciones.

La carga inicial de los datos se realizó antes de iniciar las mediciones.

## Resultados obtenidos

Los tiempos se expresan en milisegundos.

| Operación | n = 1,000 | n = 10,000 | n = 100,000 |
|---|---:|---:|---:|
| Peek | 0.000347 | 0.000339 | 0.000347 |
| Push + Pop | 0.001226 | 0.001200 | 0.001211 |
| Mostrar pila | 0.352862 | 3.331756 | 34.489210 |
| Front | 0.000350 | 0.000336 | 0.000337 |
| Enqueue + Dequeue | 0.001316 | 0.001285 | 0.001284 |
| Mostrar cola | 0.329446 | 3.315797 | 34.426164 |
| Push + Shift | 0.035743 | 0.357654 | 3.545692 |

## Complejidad teórica

| Estructura | Operación | Complejidad |
|---|---|---|
| PilaEnlazada | push() | O(1) |
| PilaEnlazada | pop() | O(1) |
| PilaEnlazada | peek() | O(1) |
| PilaEnlazada | estaVacia() | O(1) |
| PilaEnlazada | tamano() | O(1) |
| PilaEnlazada | mostrar() | O(n) |
| ColaEnlazada | enqueue() | O(1) |
| ColaEnlazada | dequeue() | O(1) |
| ColaEnlazada | front() | O(1) |
| ColaEnlazada | estaVacia() | O(1) |
| ColaEnlazada | tamano() | O(1) |
| ColaEnlazada | mostrar() | O(n) |
| Arreglo tradicional | push() + shift() | O(n), en el modelo convencional |

## Análisis de resultados

Las operaciones de inserción, eliminación y consulta directa presentaron tiempos relativamente constantes al aumentar la cantidad de elementos. Esto es consistente con una complejidad O(1).

El método mostrar() presentó un crecimiento aproximadamente proporcional a la cantidad de elementos, debido a que necesita recorrer todos los nodos de la estructura. Su complejidad es O(n).

La comparación con el arreglo tradicional mostró que la cola enlazada presentó un mejor rendimiento en las operaciones de inserción y eliminación medidas, especialmente con 100,000 elementos.

## Conclusión

Los resultados experimentales fueron consistentes con las complejidades teóricas de las estructuras implementadas.

La utilización de referencias directas al tope, frente y final permite realizar operaciones sin recorrer todos los elementos almacenados.

Estas características justifican el uso de una pila enlazada para la navegación y de colas enlazadas para las paradas pendientes y los avisos dentro de RutaFresca.

Los tiempos corresponden a una ejecución experimental y pueden variar según el dispositivo, la memoria disponible y el motor de JavaScript.

## Evidencias

Las capturas del experimento se encuentran en la carpeta evidencias/big_o/.