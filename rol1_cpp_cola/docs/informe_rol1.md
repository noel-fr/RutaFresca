# Informe técnico individual – Rol 1

## RutaFresca – Bodega de pedidos

## 1. Información general

- **Proyecto:** RutaFresca
- **Grupo:** 2
- **Rol:** 1 – Bodega de pedidos
- **Responsable:** Leonardo Alvarado
- **Asignatura:** Estructuras de Datos
- **Universidad:** CEUTEC
- **Tecnologías:** C++ (consola)
- **Entrega:** Avance 3

## 2. Introducción

Este informe describe el desarrollo del módulo del Rol 1 del proyecto RutaFresca: la bodega de pedidos, el punto donde llegan los pedidos de los tenderos y desde donde se organizan para que el camión los reparta.

El módulo se programó en C++, implementando desde cero dos tipos de datos abstractos de cola: una con arreglo circular (ColaEstatica) y otra con nodos y punteros (ColaEnlazada).

## 3. Objetivos

### 3.1. Objetivo general

Desarrollar un programa de consola que reciba los pedidos de los tenderos en orden de llegada, los organice por zona, los despache respetando la capacidad del camión, y genere el archivo que necesitan el Rol 2 y el Rol 3 para seguir el proceso.

### 3.2. Objetivos específicos

- Implementar las clases Pedido, ColaEstatica y ColaEnlazada desde cero.
- Aplicar el principio FIFO: el primer pedido que llega es el primero que se despacha.
- Mantener una cola por zona (Norte, Sur, Este, Oeste) para el reporte de pendientes.
- Despachar pedidos respetando la capacidad de cajas del camión, dejando el resto para el día siguiente.
- Escribir el archivo real `datos/pedidos_despachados.txt` para el Rol 2 y el Rol 3.
- Verificar el funcionamiento de las estructuras mediante pruebas de casos límite.
- Medir experimentalmente la complejidad temporal de las operaciones implementadas.

## 4. Tecnologías utilizadas

| Tecnología | Propósito |
|---|---|
| C++ (C++17) | Lenguaje principal de programación. |
| g++ | Compilación del programa. |
| AddressSanitizer | Verificación de manejo correcto de memoria. |
| Visual Studio Code | Editor de código fuente. |
| Git y GitHub | Control de versiones y repositorio del equipo. |

## 5. Estructuras de datos implementadas

### 5.1. Pedido

`Pedido` es el dato que guardan las dos colas: identificador, tienda, zona y cantidad de cajas. Coincide exactamente con las columnas que acordó el equipo en `docs/contrato.md`: `id_pedido|tienda|zona|cantidad_cajas`.

### 5.2. ColaEstatica

Cola sobre un arreglo fijo de 50 posiciones, con dos contadores: `frente` (el próximo que se despacha) y `final` (la próxima posición libre). Los dos avanzan con aritmética modular (`indice = (indice + 1) % CAPACIDAD`), de manera que el arreglo se reutiliza en forma circular en vez de agotarse después de 50 pedidos en total.

#### Atributos privados

- `arreglo[CAPACIDAD]`: los pedidos.
- `frente`, `final`, `cantidad`: control de la cola.

#### Operaciones implementadas

| Operación | Descripción | Complejidad |
|---|---|---|
| enqueue(x) | Agrega un pedido al final; si está llena, lanza error. | O(1) |
| dequeue() | Saca el pedido del frente; si está vacía, lanza error. | O(1) |
| front() | Consulta el pedido del frente sin sacarlo. | O(1) |
| estaVacia() | Indica si no hay pedidos. | O(1) |
| tamano() | Cantidad de pedidos actuales. | O(1) |
| capacidad() | Capacidad máxima del arreglo. | O(1) |
| mostrar() | Recorre e imprime los pedidos en orden de despacho. | O(n) |

#### Aplicación dentro del proyecto

Es la cola general de la bodega: todos los pedidos entran aquí en el orden en que llegan, y de aquí los despacha el camión.

### 5.3. ColaEnlazada

Cola con nodos y punteros (`NodoCola`), sin límite de tamaño. Se usa para la cola de cada zona de la ciudad, donde no se sabe de antemano cuántos pedidos van a llegar.

#### Atributos privados

- `frente`, `final`: punteros al primer y al último nodo.
- `cantidad`: cantidad de pedidos.

#### Operaciones implementadas

| Operación | Descripción | Complejidad |
|---|---|---|
| enqueue(x) | Agrega un pedido al final. | O(1) |
| dequeue() | Saca el pedido del frente; si está vacía, lanza error. | O(1) |
| front() | Consulta el pedido del frente sin sacarlo. | O(1) |
| estaVacia() | Indica si no hay pedidos. | O(1) |
| tamano() | Cantidad de pedidos actuales. | O(1) |
| mostrar() | Recorre e imprime los pedidos en orden de despacho. | O(n) |

El destructor recorre todos los nodos y libera cada uno con `delete`, para no dejar memoria sin liberar. El copy-constructor y el operador de asignación se dejaron privados y sin definir, para evitar que una copia por accidente duplique los punteros y cause un doble `delete`.

#### Ejemplo de recorrido

```text
Frente                                  Final
  |                                       |
  v                                       v
[P001] --> [P002] --> [P004] --> [P007] --> null
```

Después de un `dequeue()`:

```text
Frente                     Final
  |                          |
  v                          v
[P002] --> [P004] --> [P007] --> null
```

Ninguna de las dos estructuras usa `std::queue`, `std::stack`, `std::list` ni `std::deque`, conforme a las reglas del contrato.

## 6. Arquitectura y organización del código

```text
rol1_cpp_cola/
├── evidencias/
├── docs/
│   └── informe_rol1.md
├── Pedido.h
├── ColaEstatica.h / .cpp
├── ColaEnlazada.h / .cpp
├── CargaDatos.h
├── main.cpp
├── pruebas_rol1.cpp
├── experimento_bigo_rol1.cpp
└── EXPERIMENTO_BIGO_ROL1.md
```

| Archivo | Responsabilidad |
|---|---|
| Pedido.h | Dato que guardan las dos colas. |
| ColaEstatica | Cola general de la bodega (arreglo circular). |
| ColaEnlazada | Cola por zona, sin límite de tamaño. |
| CargaDatos.h | Lectura del archivo de ejemplo y escritura del archivo real. |
| main.cpp | Menú de consola con toda la funcionalidad del rol. |
| pruebas_rol1.cpp | Programa de pruebas de casos límite. |
| experimento_bigo_rol1.cpp | Medición de complejidad temporal. |

## 7. Funcionalidades de negocio

El menú de consola (`main.cpp`) ofrece:

1. Cargar los datos de ejemplo del equipo (`datos/ejemplo/pedidos_despachados.txt`).
2. Registrar un pedido nuevo (se agrega a la cola general y a la cola de su zona).
3. Despachar un pedido manualmente, uno por uno (para pruebas).
4. Ver el pedido al frente de la fila general.
5. Mostrar la cola general completa.
6. Mostrar la cola de una zona en particular.
7. Reporte de pendientes y despachados, por zona y en total.
8. Generar el archivo real `datos/pedidos_despachados.txt` para el Rol 2 y el Rol 3.
9. Despachar el camión: pide la capacidad de cajas del camión y saca pedidos de la cola general (en orden de llegada) hasta llenarla; si el siguiente pedido ya no cabe completo, se deja en la cola junto con el resto, para el día siguiente.

La opción 9 es la función central del rol, descrita en el proyecto como: "Despacho: saca pedidos de la cola (dequeue) hasta llenar la capacidad del camión y deja el resto para el día siguiente."

## 8. Comunicación mediante archivos de intercambio

| Archivo | Quién lo escribe | Quién lo lee |
|---|---|---|
| pedidos_despachados.txt | Rol 1 (este módulo) | Rol 2 y Rol 3 |

### 8.1. Formato de pedidos_despachados.txt

```text
# id_pedido|tienda|zona|cantidad_cajas
P001|Pulperia La Esperanza|Norte|3
P002|Mini Super El Ahorro|Norte|2
```

El archivo se escribe con `ofstream` desde la opción 8 del menú, usando los pedidos que ya se despacharon (manualmente o con la opción 9). Las columnas, el encabezado con `#` y el separador `|` son exactamente los que acordó el equipo en `docs/contrato.md`, y coinciden con el formato que ya usan el Rol 3 (`parsearPedidos` en `rol3_app_negocio/src/utils/archivos.js`) y la copia de datos de ejemplo del Rol 3 (`pedidosEjemplo.js`).

## 9. Pruebas de casos límite

El programa `pruebas_rol1.cpp` evalúa, para las dos estructuras, los cuatro casos que pide la rúbrica: vacía, llena, un solo elemento, y valor que ya no existe. Cada prueba imprime lo esperado al lado de lo obtenido.

### 9.1. Resultados

| Estructura | Casos evaluados | Resultado |
|---|---:|---|
| ColaEstatica | 9 | Todos [OK] |
| ColaEnlazada | 6 (el caso "llena" no aplica: no tiene límite de tamaño) | Todos [OK] |

La salida completa de una corrida real está en `evidencias/04_pruebas_casos_limite.txt`.

### 9.2. Consideraciones

La ColaEnlazada no tiene una capacidad máxima, así que el caso "llena" no le corresponde (se documenta así en el propio programa de pruebas, con `[N/A]`, en vez de omitirlo sin explicación).

## 10. Experimento de complejidad Big O

Se midió el tiempo real de `enqueue`+`dequeue` y de `mostrar()` en la ColaEnlazada con 1,000, 10,000 y 100,000 pedidos, comparándolo contra una cola armada con `std::vector` (donde sacar el primero es O(n)).

| Operación | n = 1,000 | n = 10,000 | n = 100,000 |
|---|---:|---:|---:|
| ColaEnlazada: enqueue+dequeue | 0.000223 ms | 0.000233 ms | 0.000151 ms |
| Vector: push_back+erase(0) | 0.016619 ms | 0.113641 ms | 1.022956 ms |
| ColaEnlazada: mostrar() | 0.165899 ms | 1.660561 ms | 13.906719 ms |

El tiempo de `enqueue`+`dequeue` se mantuvo prácticamente constante sin importar cuántos pedidos tuviera la cola, consistente con O(1): la operación siempre trabaja directamente sobre el frente o el final, sin recorrer nada. El vector, en cambio, creció de forma proporcional a n (unas 61 veces más lento entre 1,000 y 100,000 elementos), porque sacar el primero obliga a mover todos los demás un lugar. `mostrar()` también creció de forma lineal, porque recorre cada nodo hasta el final.

El detalle completo del experimento está en `EXPERIMENTO_BIGO_ROL1.md`, y la salida real de la corrida en `evidencias/03_experimento_bigo.txt`.

## 11. Pruebas funcionales del módulo

Se probó el flujo completo con los 8 pedidos de ejemplo del equipo (20 cajas en total) y un camión con capacidad de 12 cajas.

| Paso | Resultado |
|---|---|
| Cargar datos de ejemplo | 8 pedidos registrados en la cola general y repartidos en las 4 colas de zona. |
| Despachar el camión (capacidad 12) | Se cargaron 4 pedidos (11 de 12 cajas); quedaron 4 pedidos pendientes para el día siguiente. |
| Generar archivo real | Se escribieron los 4 pedidos despachados en `datos/pedidos_despachados.txt`, con el mismo formato que usan el Rol 2 y el Rol 3. |

La salida completa de esta corrida está en `evidencias/02_despachar_camion_y_generar_archivo.txt`.

## 12. Evidencias de funcionamiento

- `evidencias/00_menu_inicial.txt`: el menú al arrancar el programa.
- `evidencias/01_cargar_ejemplo_y_mostrar.txt`: carga de los 8 pedidos de ejemplo y la cola general completa.
- `evidencias/02_despachar_camion_y_generar_archivo.txt`: despacho del camión con capacidad 12 y generación del archivo real.
- `evidencias/03_experimento_bigo.txt`: salida real del experimento Big O.
- `evidencias/04_pruebas_casos_limite.txt`: salida real del programa de pruebas, con los 15 casos en [OK].

Al ser un programa de consola (sin interfaz gráfica), las evidencias son la salida real de texto de cada corrida en vez de capturas de pantalla; en la defensa oral se puede complementar con una captura de la terminal corriendo en vivo.

## 13. Limitaciones y mejoras futuras

- El programa no guarda el estado entre ejecuciones: al cerrarlo, se pierde lo que no se haya escrito a `datos/pedidos_despachados.txt`.
- La capacidad del camión se pide cada vez por teclado, en vez de leerse de un archivo de configuración.
- Las zonas reconocidas están fijas en el código (Norte, Sur, Este, Oeste); una zona nueva requeriría editar `colaDeZona`.
- La verificación final de integración con los archivos reales que produce el Rol 3 (para que el Rol 1 los use como entrada en vez de los de ejemplo) depende del avance de ese módulo, ya que el Rol 1 es el primero de la cadena y no recibe archivos de otro rol como entrada.

Como mejoras futuras se podría agregar persistencia en disco entre ejecuciones y una interfaz de configuración para la capacidad del camión.

## 14. Conclusiones

El desarrollo del Rol 1 permitió aplicar el principio FIFO en un caso de uso real: una bodega que recibe pedidos y los despacha en el mismo orden en que llegaron, respetando la capacidad física del camión.

Implementar la cola de dos formas distintas (arreglo circular y lista enlazada) permitió comparar sus ventajas: el arreglo circular evita desperdiciar memoria sin necesidad de nodos, mientras que la lista enlazada no tiene límite de tamaño, lo cual es necesario para una cola por zona cuya demanda no se puede predecir.

El experimento Big O confirmó que las operaciones de la ColaEnlazada se mantienen en tiempo constante sin importar la cantidad de pedidos, mientras que recorrer la cola completa (mostrar) o sacar el primero de un vector normal crecen en forma lineal.

## 15. Repositorio del proyecto

- **Repositorio:** https://github.com/noel-fr/RutaFresca
- **Rama de desarrollo:** rol1-cpp-cola-(Leonardo)
- **Módulo:** rol1_cpp_cola/

## 16. Referencias

- CEUTEC. (2026). Proyecto final de la asignatura Estructuras de Datos. Documento de instrucciones y rúbrica de evaluación.
- cppreference.com. Referencia del lenguaje C++ y la biblioteca estándar. https://en.cppreference.com/
- cppreference.com. std::chrono. https://en.cppreference.com/w/cpp/chrono
