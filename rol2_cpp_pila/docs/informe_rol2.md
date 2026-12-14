# Informe técnico individual – Rol 2

## RutaFresca – Carga del camión

## 1. Información general

- **Proyecto:** RutaFresca
- **Grupo:** 2
- **Rol:** 2 – Carga del camión
- **Responsable:** [Nombre del integrante]
- **Asignatura:** Estructuras de Datos
- **Universidad:** CEUTEC
- **Tecnología:** C++ (consola)
- **Entrega:** Avance 3

## 2. Introducción

Este informe documenta el módulo de carga y descarga del camión de RutaFresca. El módulo recibe el orden de cajas preparado por el Rol 3, almacena cada caja en una pila y posteriormente simula su descarga para registrar las entregas.

Se implementaron dos tipos de datos abstractos de pila: `PilaEstatica`, basada en un arreglo de capacidad fija, y `PilaEnlazada`, construida mediante nodos enlazados dinámicamente. Ambas aplican el principio LIFO (Last In, First Out): el último elemento agregado es el primero en retirarse.

## 3. Objetivos

### 3.1. Objetivo general

Implementar en C++ el módulo de carga del camión mediante pilas estática y enlazada, leyendo el orden de carga desde un archivo de intercambio y generando el archivo de entregas que consume el Rol 4.

### 3.2. Objetivos específicos

- Implementar las clases `Caja`, `Nodo`, `PilaEstatica` y `PilaEnlazada`.
- Implementar `push`, `pop`, `peek`, `estaVacia`, `tamano` y `mostrar` en ambas pilas.
- Incorporar `estaLlena` y `capacidad` en `PilaEstatica`.
- Leer `orden_carga.txt` respetando el formato acordado por el equipo.
- Respetar la capacidad configurada del camión cuando se utiliza la pila estática.
- Generar `entregas.txt` con el formato que consume la aplicación del Rol 4.
- Verificar operaciones normales, límites, excepciones y liberación de memoria.

## 4. Tecnologías y herramientas

| Tecnología | Propósito |
|---|---|
| C++17 | Implementación de las estructuras y el proceso de carga. |
| g++ | Compilación y ejecución. |
| AddressSanitizer (opcional) | Detección de errores de memoria durante las pruebas. |
| Git y GitHub | Control de versiones e integración del módulo. |

## 5. Estructuras de datos implementadas

### 5.1. Caja

`Caja` representa una unidad física de mercadería. Sus atributos son privados:

- `idCaja`: identificador único de la caja.
- `idPedido`: pedido al que pertenece.
- `tienda`: destino de la caja.

Incluye constructor, métodos de acceso (`getIdCaja`, `getIdPedido`, `getTienda`) y sobrecarga del operador `<<` para mostrar sus datos.

### 5.2. Nodo

`Nodo<T>` es la unidad de almacenamiento de `PilaEnlazada`. Contiene el dato de tipo genérico `T` y un puntero al siguiente nodo. Sus atributos son privados y `PilaEnlazada<T>` tiene acceso como clase amiga para manipular los enlaces.

### 5.3. PilaEstatica

Utiliza un arreglo dinámico reservado al construir la pila. Recibe una capacidad fija, mantiene la cantidad de elementos y libera el arreglo en el destructor.

**Atributos privados:**

- `datos`: arreglo que almacena los elementos.
- `cap`: capacidad máxima.
- `cantidad`: número actual de elementos.

| Operación | Descripción | Complejidad |
|---|---|---|
| `push(x)` | Agrega un elemento al tope; lanza `overflow_error` si está llena. | O(1) |
| `pop()` | Retira y devuelve el elemento del tope; lanza `underflow_error` si está vacía. | O(1) |
| `peek()` | Consulta el tope sin retirarlo. | O(1) |
| `estaVacia()` | Comprueba si no hay elementos. | O(1) |
| `estaLlena()` | Comprueba si alcanzó la capacidad. | O(1) |
| `capacidad()` | Devuelve la capacidad máxima. | O(1) |
| `tamano()` | Devuelve la cantidad actual. | O(1) |
| `mostrar()` | Imprime desde el tope hasta la base. | O(n) |

La capacidad utilizada por el proceso principal es de 30 cajas (`CAPACIDAD_CAMION`). El constructor rechaza capacidades iguales o menores que cero.

### 5.4. PilaEnlazada

Almacena los elementos en nodos creados dinámicamente. El atributo `tope` apunta al nodo superior y `cantidad` registra el número de elementos. No tiene una capacidad fija predefinida.

| Operación | Descripción | Complejidad |
|---|---|---|
| `push(x)` | Crea un nodo y lo coloca en el tope. | O(1) |
| `pop()` | Retira, libera y devuelve el nodo superior. | O(1) |
| `peek()` | Consulta el dato del nodo superior. | O(1) |
| `estaVacia()` | Comprueba si el puntero al tope es nulo. | O(1) |
| `tamano()` | Devuelve la cantidad actual. | O(1) |
| `mostrar()` | Recorre desde el tope hasta el último nodo. | O(n) |

El destructor recorre la pila y libera todos los nodos. Se deshabilitaron el constructor de copia y la asignación por copia para impedir copias superficiales que podrían provocar doble liberación de memoria.

### 5.5. Principio LIFO aplicado

Si se cargan las cajas `C001`, `C002` y `C003`, el tope queda en `C003`. Al ejecutar tres operaciones `pop`, el orden de salida es `C003`, `C002` y `C001`. Este comportamiento corresponde al funcionamiento de una pila.

## 6. Arquitectura y organización del código

| Archivo | Responsabilidad |
|---|---|
| `Caja.h` | Modelo de datos de una caja. |
| `Nodo.h` | Nodo genérico para la pila enlazada. |
| `PilaEstatica.h` | Implementación de pila basada en arreglo. |
| `PilaEnlazada.h` | Implementación de pila basada en nodos. |
| `main.cpp` | Lectura de orden de carga, selección de implementación y escritura de entregas. |
| `Prueba.cpp` | Pruebas unitarias y de casos límite de ambas pilas. |

Las dos implementaciones comparten el proceso de carga y descarga mediante funciones plantilla. Esto permite ejecutar el mismo flujo con cualquiera de las pilas sin duplicar la lógica de archivos.

## 7. Funcionalidades del módulo

### 7.1. Lectura del orden de carga

La función `cargarPedidosDespachados` lee el archivo generado por el Rol 1 (`id_pedido|tienda|zona|cantidad_cajas`) y conserva los identificadores de pedido y tienda. Luego, `cargarCamion` lee `orden_carga.txt`, omite encabezados y líneas vacías, separa las columnas mediante `|` y crea un objeto `Caja` por cada registro válido. Antes de apilar una caja, verifica que su combinación de pedido y tienda exista en el archivo del Rol 1. Las líneas incompletas o referencias que no coinciden se notifican y se omiten.

### 7.2. Carga del camión

Cada caja se agrega mediante `push`. En la ejecución con `PilaEstatica`, el proceso no supera las 30 cajas configuradas. Si se alcanza el límite, se detiene la lectura de registros adicionales.

### 7.3. Descarga y generación de entregas

La función `descargarCamion` retira las cajas mediante `pop` y escribe cada registro en el archivo de salida. La primera entrega se establece a las 08:00 y se agregan 25 minutos cuando cambia el identificador del pedido respecto a la caja descargada anteriormente.

El estado escrito es `Entregado`. La hora es una simulación académica, no una lectura de hora real ni una estimación basada en GPS.

### 7.4. Ejecución

Desde la carpeta raíz del repositorio:

```bash
g++ -std=c++17 rol2_cpp_pila/main.cpp -o rol2_cpp_pila/rutafresca_rol2
./rol2_cpp_pila/rutafresca_rol2
```

La ejecución predeterminada lee `datos/ejemplo/orden_carga.txt`, valida sus pedidos contra `datos/ejemplo/pedidos_despachados.txt` y escribe `datos/entregas.txt` usando la pila estática.

Para seleccionar la pila enlazada:

```bash
./rol2_cpp_pila/rutafresca_rol2 datos/ejemplo/orden_carga.txt datos/entregas.txt enlazada datos/ejemplo/pedidos_despachados.txt
```

También se pueden indicar otras rutas para los archivos de entrada y salida mediante los dos primeros argumentos.

## 8. Comunicación mediante archivos

El módulo recibe `pedidos_despachados.txt`, generado por el Rol 1, y `orden_carga.txt`, generado por el Rol 3. Valida las referencias de pedido y tienda, y produce `entregas.txt`, consumido por el Rol 4.

### 8.1. Archivo de entrada: `orden_carga.txt`

Formato acordado en `docs/contrato.md`:

```text
# orden_carga|id_caja|id_pedido|tienda
1|C001|P008|Comercial El Progreso
2|C002|P008|Comercial El Progreso
```

### 8.2. Archivo de salida: `entregas.txt`

Formato acordado en `docs/contrato.md`:

```text
# id_pedido|id_caja|tienda|estado|hora_entrega
P008|C002|Comercial El Progreso|Entregado|08:00
P008|C001|Comercial El Progreso|Entregado|08:00
```

El ejemplo ilustra el orden LIFO para dos cajas del mismo pedido. Los archivos son texto plano UTF-8, con un registro por línea y columnas separadas por `|`.

## 9. Pruebas y casos límite

`Prueba.cpp` verifica las operaciones de ambas pilas. Entre los casos cubiertos se encuentran:

- Una pila recién creada está vacía y tiene tamaño cero.
- `pop` y `peek` sobre una pila vacía lanzan una excepción.
- `push`, `peek` y `pop` respetan el orden LIFO.
- La pila puede reutilizarse después de quedar vacía.
- La pila estática detecta capacidad alcanzada y rechaza capacidad no positiva.
- La pila enlazada soporta una secuencia de 1,000 inserciones y retiros.
- El destructor de la pila enlazada libera todos los nodos, comprobado con un tipo que cuenta sus objetos vivos.

Compilación y ejecución de las pruebas:

```bash
g++ -std=c++17 rol2_cpp_pila/Prueba.cpp -o rol2_cpp_pila/pruebas_rol2
./rol2_cpp_pila/pruebas_rol2
```

La ejecución realizada para este avance terminó con **33 de 33 pruebas correctas**. La salida completa se conserva en `rol2_cpp_pila/evidencias/pruebas_rol2.txt`.

## 10. Análisis de complejidad Big O

| Operación | Pila estática | Pila enlazada |
|---|---:|---:|
| `push` | O(1) | O(1) |
| `pop` | O(1) | O(1) |
| `peek` | O(1) | O(1) |
| `estaVacia` | O(1) | O(1) |
| `tamano` | O(1) | O(1) |
| `estaLlena` / `capacidad` | O(1) | No aplica |
| `mostrar` | O(n) | O(n) |
| Destructor | O(n) para liberar el arreglo completo | O(n) para liberar los nodos |

La lectura de `n` registros y la descarga de `n` cajas son O(n), sin contar el costo variable de entrada/salida del sistema de archivos. Cada inserción y retiro de la pila es O(1).

## 11. Limitaciones y mejoras futuras

- El límite de 30 cajas es una constante del módulo y debe coordinarse si cambia la capacidad definida por el equipo.
- La hora de entrega se simula a partir de las 08:00, con intervalos fijos de 25 minutos entre pedidos; no representa tiempos reales de traslado.
- La descarga respeta el orden LIFO del archivo recibido. Por ello, el Rol 3 debe generar `orden_carga.txt` considerando el orden físico deseado de carga y descarga.
- La validación de pedidos comprueba que coincidan el identificador y la tienda con `pedidos_despachados.txt`; no recalcula ni verifica que el total de cajas por pedido sea idéntico al declarado en ese archivo.

## 12. Conclusiones

El módulo implementa dos variantes de pila desde cero y las integra en el proceso de carga y descarga del camión. La pila estática permite trabajar con una capacidad definida, mientras que la enlazada permite almacenar nodos dinámicamente. Ambas mantienen el comportamiento LIFO y comparten el mismo formato de intercambio con los demás módulos.

Las pruebas de `Prueba.cpp` permiten comprobar las operaciones principales, los errores por pila vacía o llena y la liberación de memoria de la estructura enlazada. La integración del módulo se realiza mediante archivos de texto, sin acoplar directamente el código C++ con las aplicaciones React Native.

## 13. Referencias

- Contrato del equipo RutaFresca, `docs/contrato.md`.
- Código fuente del módulo Rol 2, carpeta `rol2_cpp_pila/`.
- Archivo de ejemplo `datos/ejemplo/orden_carga.txt`.
