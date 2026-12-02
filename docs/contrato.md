# Contrato del equipo – RutaFresca

**Asignatura:** Estructuras de Datos  
**Universidad:** CEUTEC  
**Grupo:** 2  
**Proyecto:** RutaFresca  
**Versión:** 1.0

## 1. Asignación de roles

| Rol | Responsabilidad | Integrante |
|---|---|---|
| 1 | Bodega de pedidos – C++ | Pendiente |
| 2 | Carga del camión – C++ | Pendiente |
| 3 | Planificador de ruta – React Native | Pendiente |
| 4 | App del repartidor y tendero – React Native | Faustino Noel Fajardo Ramírez |

## 2. Tipos de Datos Abstractos (TDA)

### Rol 1 – Bodega de pedidos

**Estructuras:**

- Cola.
- ColaEnlazada.
- Nodo.

**Datos almacenados:** pedidos de los tenderos, identificador del pedido, tienda, zona y cantidad de cajas.

**Operaciones:**

- `enqueue(x)`: agrega un pedido al final.
- `dequeue()`: retira el primer pedido.
- `front()`: consulta el primer pedido.
- `estaVacia()`: comprueba si la cola está vacía.
- `tamano()`: devuelve la cantidad de elementos.
- `mostrar()`: muestra los elementos de la cola.

### Rol 2 – Carga del camión

**Estructuras:**

- PilaEstatica.
- PilaEnlazada.
- Nodo.

**Datos almacenados:** cajas, identificador de caja, pedido y tienda de destino.

**Operaciones:**

- `push(x)`: agrega un elemento al tope.
- `pop()`: retira el elemento del tope.
- `peek()`: consulta el elemento del tope.
- `estaVacia()`: comprueba si la pila está vacía.
- `tamano()`: devuelve la cantidad de elementos.
- `mostrar()`: muestra los elementos de la pila.

**Operaciones adicionales de PilaEstatica:**

- `estaLlena()`: comprueba si alcanzó su capacidad máxima.
- `capacidad()`: devuelve la capacidad máxima.

### Rol 3 – Planificador de ruta

**Estructuras:**

- Nodo.
- ListaEnlazada.

**Datos almacenados:** paradas de la ruta, tiendas, pedidos y cantidad de cajas.

**Operaciones:**

- `agregarAlInicio(x)`: agrega un elemento al inicio.
- `agregarAlFinal(x)`: agrega un elemento al final.
- `insertarDespuesDe(ref, x)`: inserta un elemento después de una referencia.
- `buscar(x)`: busca un elemento.
- `eliminar(x)`: elimina un elemento.
- `tamano()`: devuelve la cantidad de elementos.
- `estaVacia()`: comprueba si la lista está vacía.
- `mostrar()`: muestra los elementos de la lista.
- `contarRecursivo()`: cuenta las cajas de la ruta mediante recursividad.
- `mostrarAlReves()`: recorre la ruta en orden inverso mediante recursividad.

### Rol 4 – App del repartidor y tendero

**Estructuras:**

- Nodo.
- PilaEnlazada.
- ColaEnlazada.

**Datos almacenados:**

- PilaEnlazada: historial de pantallas.
- ColaEnlazada: paradas pendientes y avisos del tendero, utilizando instancias independientes.

**Operaciones de PilaEnlazada:**

- `push(x)`
- `pop()`
- `peek()`
- `estaVacia()`
- `tamano()`
- `mostrar()`

**Operaciones de ColaEnlazada:**

- `enqueue(x)`
- `dequeue()`
- `front()`
- `estaVacia()`
- `tamano()`
- `mostrar()`

## 3. Archivos de intercambio

| Archivo | Escribe | Lee |
|---|---|---|
| pedidos_despachados.txt | Rol 1 | Roles 2 y 3 |
| orden_carga.txt | Rol 3 | Rol 2 |
| ruta.txt | Rol 3 | Rol 4 |
| entregas.txt | Rol 2 | Rol 4 |

### Columnas de los archivos

**pedidos_despachados.txt**

`id_pedido|tienda|zona|cantidad_cajas`

**orden_carga.txt**

`orden_carga|id_caja|id_pedido|tienda`

**ruta.txt**

`orden_parada|id_pedido|tienda|zona|cantidad_cajas`

**entregas.txt**

`id_pedido|id_caja|tienda|estado|hora_entrega`

### Formato de intercambio

- Archivos de texto plano con extensión .txt.
- Codificación UTF-8.
- Un registro por línea.
- Columnas separadas mediante una barra vertical.
- La primera línea comienza con # e indica los nombres de las columnas.
- Los archivos de ejemplo se guardarán en datos/ejemplo/.
- Cada archivo de ejemplo contendrá al menos ocho registros.

## 4. Reglas de desarrollo

- Cada integrante trabajará en su propia carpeta y rama.
- Todos los atributos de las estructuras serán privados.
- Las estructuras de datos se implementarán desde cero.
- Las estructuras enlazadas de C++ tendrán destructores que liberen los nodos.
- No se utilizarán las estructuras de las bibliotecas prohibidas por la docente.
- La navegación del Rol 4 utilizará su propia PilaEnlazada.
- Los módulos intercambiarán información mediante archivos de texto.
- Las modificaciones en datos/ y docs/ deberán acordarse entre todos los integrantes.
- Los cambios al contrato deberán comunicarse al equipo y registrar su fecha.
- Los cambios de cada rama se integrarán a main mediante Pull Requests.

## 5. Control de cambios

| Versión | Fecha | Descripción |
|---|---|---|
| 1.0 | 01/12/2026 | Elaboración inicial del contrato para el Avance 1. |
