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

La aplicación permitirá al repartidor consultar las paradas pendientes de su ruta y confirmar las entregas realizadas. También permitirá al tendero consultar el estado de su pedido y recibir avisos relacionados con la entrega de sus productos.

Se utilizarán estructuras de datos enlazadas implementadas desde cero para gestionar la navegación, las paradas pendientes y los avisos.

## 3. Listado de pantallas

| Pantalla | Archivo | Descripción |
|---|---|---|
| Inicio | InicioScreen.js | Permite seleccionar el modo repartidor o tendero. |
| Modo repartidor | RepartidorScreen.js | Permite acceder a las opciones del repartidor. |
| Paradas pendientes | ParadasScreen.js | Mostrará las tiendas pendientes de visitar y permitirá confirmar una entrega. |
| Entregas realizadas | EntregasScreen.js | Mostrará las entregas completadas. |
| Modo tendero | TenderoScreen.js | Permite acceder a las opciones del tendero. |
| Mi pedido | PedidoScreen.js | Mostrará la información y el estado del pedido. |
| Bandeja de avisos | AvisosScreen.js | Mostrará los avisos recibidos en orden de llegada. |

## 4. Listado de avisos

| Aviso | Descripción |
|---|---|
| Tu pedido salió | Se generará cuando el pedido salga para su distribución. |
| El camión va a dos paradas | Se generará cuando falten dos paradas para llegar a la tienda. |
| Entregado | Se generará cuando se complete la entrega del pedido. |

Los avisos serán almacenados en una ColaEnlazada y se atenderán siguiendo el principio FIFO: primero en entrar, primero en salir.

## 5. Estructuras de datos

### Nodo

Almacenará un dato y una referencia al siguiente nodo.

Atributos privados:

- `#dato`
- `#siguiente`

### PilaEnlazada

Se utilizará para gestionar la navegación entre pantallas mediante el principio LIFO: último en entrar, primero en salir.

Operaciones:

- `push(x)`
- `pop()`
- `peek()`
- `estaVacia()`
- `tamano()`
- `mostrar()`

### ColaEnlazada

Se utilizará para gestionar las paradas pendientes del repartidor y la bandeja de avisos del tendero mediante dos instancias independientes.

Operaciones:

- `enqueue(x)`
- `dequeue()`
- `front()`
- `estaVacia()`
- `tamano()`
- `mostrar()`

## 6. Archivos de intercambio

| Archivo | Procedencia | Propósito |
|---|---|---|
| ruta.txt | Rol 3 – Planificador de ruta | Cargar las paradas pendientes del repartidor. |
| entregas.txt | Rol 2 – Carga del camión | Consultar las entregas realizadas y el estado de los pedidos. |

Durante el desarrollo se utilizarán los archivos de ejemplo ubicados en `datos/ejemplo/` del repositorio principal.

## 7. Ejecución de la aplicación

Instalar las dependencias:

```bash
npm install
```

Iniciar el proyecto:

```bash
npx expo start
```

Escanear el código QR utilizando Expo Go o ejecutar la aplicación en un emulador compatible.

## 8. Estado del Avance 1

- [x] Proyecto React Native creado con Expo.
- [x] Aplicación ejecutada en un dispositivo móvil.
- [x] Esqueleto de la clase Nodo.
- [x] Esqueleto de la clase PilaEnlazada.
- [x] Esqueleto de la clase ColaEnlazada.
- [x] Pantallas iniciales creadas.
- [x] Listado de pantallas documentado.
- [x] Listado de avisos documentado.

## 9. Funcionalidades pendientes

- Implementar las operaciones de PilaEnlazada y ColaEnlazada.
- Implementar la navegación mediante PilaEnlazada.
- Implementar el botón Atrás personalizado.
- Gestionar las paradas pendientes mediante ColaEnlazada.
- Implementar la bandeja de avisos.
- Realizar pruebas de casos límite.
- Realizar el experimento de complejidad Big O.
- Importar los archivos de intercambio.
- Integrar el módulo con los demás componentes de RutaFresca.

La navegación del Avance 1 es provisional. Las funcionalidades definitivas serán desarrolladas en los siguientes avances.