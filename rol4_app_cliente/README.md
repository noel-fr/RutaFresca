# RutaFresca – App del repartidor y tendero

## 1. Información general

- Proyecto: RutaFresca
- Grupo: 2
- Rol: 4
- Responsable: Faustino Noel Fajardo Ramírez
- Asignatura: Estructuras de Datos
- Universidad: CEUTEC
- Tecnología: React Native, Expo y JavaScript

## 2. Descripción del módulo

RutaFresca es una aplicación móvil que permite gestionar las paradas pendientes del repartidor, registrar las entregas realizadas y administrar los avisos del tendero.

La aplicación utiliza estructuras de datos enlazadas implementadas desde cero, aplicando los principios LIFO y FIFO para resolver las necesidades de navegación y procesamiento de información.

## 3. Estructuras de datos implementadas

### Nodo

Representa un elemento de una estructura enlazada.

Atributos privados:

- `#dato`: almacena la información.
- `#siguiente`: almacena la referencia al siguiente nodo.

### PilaEnlazada

Gestiona el historial de navegación entre las pantallas de la aplicación mediante el principio LIFO (último en entrar, primero en salir).

Atributos privados:

- `#tope`
- `#cantidad`

| Operación | Descripción | Big O |
|---|---|---|
| push(x) | Inserta un elemento en el tope. | O(1) |
| pop() | Elimina y devuelve el elemento del tope. | O(1) |
| peek() | Consulta el elemento del tope. | O(1) |
| estaVacia() | Comprueba si la pila está vacía. | O(1) |
| tamano() | Devuelve la cantidad de elementos. | O(1) |
| mostrar() | Recorre los elementos de la pila. | O(n) |

### ColaEnlazada

Gestiona las paradas pendientes y los avisos del tendero mediante dos instancias independientes, aplicando el principio FIFO (primero en entrar, primero en salir).

Atributos privados:

- `#frente`
- `#final`
- `#cantidad`

| Operación | Descripción | Big O |
|---|---|---|
| enqueue(x) | Inserta un elemento al final. | O(1) |
| dequeue() | Elimina y devuelve el primer elemento. | O(1) |
| front() | Consulta el primer elemento. | O(1) |
| estaVacia() | Comprueba si la cola está vacía. | O(1) |
| tamano() | Devuelve la cantidad de elementos. | O(1) |
| mostrar() | Recorre los elementos de la cola. | O(n) |

Todas las estructuras fueron implementadas utilizando nodos y atributos privados, sin utilizar estructuras enlazadas de bibliotecas externas.

## 4. Pantallas de la aplicación

| Pantalla | Archivo | Estado |
|---|---|---|
| Inicio | InicioScreen.js | Funcional |
| Modo repartidor | RepartidorScreen.js | Funcional |
| Paradas pendientes | ParadasScreen.js | Funcional con datos de ejemplo |
| Entregas realizadas | EntregasScreen.js | Funcional |
| Modo tendero | TenderoScreen.js | Funcional |
| Mi pedido | PedidoScreen.js | Pendiente de integración |
| Bandeja de avisos | AvisosScreen.js | Funcional con avisos simulados |
| Pruebas de casos límite | PruebasScreen.js | Funcional |
| Experimento Big O | BigOScreen.js | Funcional |

## 5. Funcionalidades implementadas

### Navegación personalizada

La navegación entre pantallas utiliza una instancia de PilaEnlazada.

- Abrir una pantalla: push().
- Regresar a la pantalla anterior: pop().
- Consultar la pantalla actual: peek().

El botón Atrás es propio de la aplicación y no utiliza el historial de React Navigation.

### Modo repartidor

- Carga de ocho paradas mediante datos de ejemplo.
- Visualización de las paradas pendientes.
- Consulta de la siguiente parada.
- Confirmación de entregas mediante dequeue().
- Registro de entregas realizadas.
- Actualización de la cantidad de paradas pendientes.
- Identificación de la finalización de la ruta.

### Modo tendero

Bandeja de avisos implementada mediante ColaEnlazada.

Avisos disponibles:

- Tu pedido salió.
- El camión va a dos paradas.
- Entregado.

La aplicación permite simular la recepción de avisos, consultar el siguiente aviso y retirarlo respetando el orden FIFO.

Las paradas, entregas y avisos se conservan durante la navegación de la aplicación. Por el momento, no existe persistencia al cerrar completamente la aplicación.

## 6. Pruebas de casos límite

Se implementaron 28 pruebas automatizadas para verificar el funcionamiento de las estructuras de datos.

| Estructura | Pruebas | Aprobadas |
|---|---:|---:|
| PilaEnlazada | 14 | 14 |
| ColaEnlazada | 14 | 14 |
| Total | 28 | 28 |

Casos evaluados:

- Estructura inicialmente vacía.
- Consulta de una estructura vacía.
- Eliminación de una estructura vacía.
- Inserción de un solo elemento.
- Eliminación del único elemento.
- Inserción de múltiples elementos.
- Comportamiento LIFO y FIFO.
- Vaciado completo.
- Reinserción después de vaciar la estructura.
- Actualización de la cantidad de elementos.

La capacidad máxima fija y la búsqueda de valores inexistentes no aplican directamente a las operaciones obligatorias de estas estructuras enlazadas.

La pantalla de pruebas presenta el resultado esperado, el resultado obtenido y el estado de cada prueba.

## 7. Experimento Big O

Se realizaron mediciones experimentales utilizando performance.now() en un dispositivo móvil Samsung.

Tamaños evaluados:

- 1,000 elementos.
- 10,000 elementos.
- 100,000 elementos.

### Resultados obtenidos

Tiempos promedio en milisegundos por operación o par de operaciones.

| Operación | n = 1,000 | n = 10,000 | n = 100,000 |
|---|---:|---:|---:|
| Peek | 0.000347 | 0.000339 | 0.000347 |
| Push + Pop | 0.001226 | 0.001200 | 0.001211 |
| Mostrar pila | 0.352862 | 3.331756 | 34.489210 |
| Front | 0.000350 | 0.000336 | 0.000337 |
| Enqueue + Dequeue | 0.001316 | 0.001285 | 0.001284 |
| Mostrar cola | 0.329446 | 3.315797 | 34.426164 |
| Push + Shift | 0.035743 | 0.357654 | 3.545692 |

Los resultados de esta ejecución son consistentes con las complejidades teóricas O(1) y O(n).

La metodología, el análisis y las conclusiones se encuentran en el documento [EXPERIMENTO_BIG_O.md](./EXPERIMENTO_BIG_O.md).

Las evidencias se encuentran en la carpeta `evidencias/big_o/`.

## 8. Archivos de intercambio

| Archivo | Procedencia | Propósito |
|---|---|---|
| ruta.txt | Rol 3 – Planificador de ruta | Obtener las paradas del repartidor. |
| entregas.txt | Rol 2 – Carga del camión | Consultar las entregas y el estado de los pedidos. |

Durante el Avance 2 se utiliza el contenido de ruta.txt incorporado como datos de ejemplo dentro de la aplicación.

La importación definitiva de los archivos generados por los otros módulos se realizará en el Avance 3.

## 9. Estructura del módulo

```text
rol4_app_cliente/
├── assets/
├── evidencias/
│   └── big_o/
├── src/
│   ├── datos/
│   │   └── rutaEjemplo.js
│   ├── estructuras/
│   │   ├── Nodo.js
│   │   ├── PilaEnlazada.js
│   │   └── ColaEnlazada.js
│   ├── pruebas/
│   │   ├── pruebasEstructuras.js
│   │   └── experimentoBigO.js
│   └── screens/
│       ├── InicioScreen.js
│       ├── RepartidorScreen.js
│       ├── ParadasScreen.js
│       ├── EntregasScreen.js
│       ├── TenderoScreen.js
│       ├── PedidoScreen.js
│       ├── AvisosScreen.js
│       ├── PruebasScreen.js
│       └── BigOScreen.js
├── App.js
├── app.json
├── package.json
├── EXPERIMENTO_BIG_O.md
└── README.md
```

## 10. Ejecución de la aplicación

Desde la carpeta rol4_app_cliente, instalar las dependencias:

```bash
npm install
```

Iniciar el proyecto:

```bash
npx expo start
```

Escanear el código QR mediante Expo Go o utilizar un emulador compatible.

## 11. Estado de los avances

### Avance 1

- [x] Creación del proyecto Expo.
- [x] Esqueletos de las estructuras de datos.
- [x] Pantallas iniciales.
- [x] Documentación de pantallas y avisos.

### Avance 2

- [x] Implementación completa de PilaEnlazada.
- [x] Implementación completa de ColaEnlazada.
- [x] Pruebas de casos límite.
- [x] Botón Atrás personalizado.
- [x] Navegación mediante PilaEnlazada.
- [x] Bandeja de avisos mediante ColaEnlazada.
- [x] Gestión de paradas pendientes.
- [x] Registro de entregas realizadas.
- [x] Experimento Big O.
- [x] Ejecución y comprobación en dispositivo móvil.

### Avance 3 – Pendiente

- [ ] Importar los archivos reales de intercambio.
- [ ] Completar la pantalla Mi pedido.
- [ ] Generar avisos automáticamente según el avance de la ruta.
- [ ] Integrar la aplicación con los demás módulos.
- [ ] Mejorar la interfaz gráfica.
- [ ] Elaborar la sección individual del informe técnico.
- [ ] Comprobar el escenario de demostración final.
- [ ] Preparar la defensa oral.

## 12. Control de versiones

| Versión | Fecha | Descripción |
|---|---|---|
| 1.0 | 02/12/2026 | Entrega del Avance 1. |
| 2.0 | 06/12/2026 | Implementación de estructuras, navegación, avisos, paradas, pruebas y experimento Big O. |
