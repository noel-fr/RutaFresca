
# Informe técnico individual – Rol 4

## RutaFresca – App del repartidor y tendero

## 1. Información general

- **Proyecto:** RutaFresca
- **Grupo:** 2
- **Rol:** 4 – App del repartidor y tendero
- **Responsable:** Faustino Noel Fajardo Ramírez
- **Asignatura:** Estructuras de Datos
- **Universidad:** CEUTEC
- **Tecnologías:** React Native, Expo y JavaScript
- **Entrega:** Avance 3

## 2. Introducción

El presente informe describe el desarrollo del módulo correspondiente al Rol 4 del proyecto RutaFresca, una aplicación móvil orientada a mejorar la gestión de entregas de productos y la comunicación entre repartidores y tenderos.

El módulo fue desarrollado utilizando React Native, Expo y JavaScript, aplicando los conocimientos adquiridos durante la asignatura de Estructuras de Datos.

Se implementaron desde cero las estructuras PilaEnlazada y ColaEnlazada, utilizando nodos y atributos privados. Estas estructuras permiten gestionar la navegación entre pantallas, las paradas pendientes del repartidor y los avisos que recibe el tendero.

## 3. Objetivos

### 3.1. Objetivo general

Desarrollar una aplicación móvil funcional para el repartidor y el tendero, aplicando estructuras de datos enlazadas para gestionar la navegación, las entregas y los avisos relacionados con la distribución de productos.

### 3.2. Objetivos específicos

- Implementar las clases Nodo, PilaEnlazada y ColaEnlazada desde cero.
- Aplicar el principio LIFO en la navegación entre pantallas.
- Aplicar el principio FIFO en las paradas pendientes y los avisos.
- Importar y procesar los archivos de intercambio generados por los demás módulos.
- Permitir al repartidor consultar y completar las entregas de su ruta.
- Permitir al tendero consultar el estado de su pedido.
- Generar avisos automáticamente según el avance de la ruta.
- Verificar el funcionamiento de las estructuras mediante pruebas de casos límite.
- Analizar experimentalmente la complejidad temporal de las operaciones implementadas.
- Desarrollar una interfaz gráfica uniforme y fácil de utilizar.

## 4. Tecnologías utilizadas

| Tecnología | Propósito |
|---|---|
| JavaScript | Lenguaje principal de programación. |
| React Native | Desarrollo de la interfaz móvil. |
| Expo | Ejecución y pruebas de la aplicación. |
| React Hooks | Administración del estado y conservación de las estructuras. |
| Lucide React Native | Incorporación de iconos en la interfaz. |
| react-native-svg | Renderización de iconos vectoriales. |
| Visual Studio Code | Editor de código fuente. |
| Git | Control de versiones. |
| GitHub | Repositorio y colaboración del equipo. |
| SourceTree | Administración gráfica de ramas, commits y cambios del repositorio. |

## 5. Estructuras de datos implementadas

### 5.1. Clase Nodo

La clase Nodo representa la unidad básica de las estructuras enlazadas implementadas.

Cada nodo contiene un dato y una referencia al siguiente nodo.

#### Atributos privados

- `#dato`: almacena la información del nodo.
- `#siguiente`: almacena la referencia al siguiente nodo.

#### Representación

```text
┌─────────────┬─────────────┐
│    Dato     │  Siguiente  │
└─────────────┴──────┬──────┘
                     │
                     ▼
                Otro nodo
```

La referencia siguiente permite conectar los nodos sin depender de posiciones consecutivas de memoria.

Cuando un nodo no tiene un sucesor, su referencia siguiente contiene el valor null.

### 5.2. PilaEnlazada

La clase PilaEnlazada fue implementada para gestionar el historial de navegación entre las pantallas de RutaFresca.

Esta estructura utiliza el principio LIFO (Last In, First Out), que significa último en entrar, primero en salir.

#### Atributos privados

- `#tope`: referencia al nodo superior de la pila.
- `#cantidad`: cantidad de elementos almacenados.

#### Operaciones implementadas

| Operación | Descripción | Complejidad temporal |
|---|---|---|
| push(x) | Inserta un elemento en el tope. | O(1) |
| pop() | Elimina y devuelve el elemento del tope. | O(1) |
| peek() | Consulta el elemento del tope sin eliminarlo. | O(1) |
| estaVacia() | Determina si la pila está vacía. | O(1) |
| tamano() | Devuelve la cantidad de elementos. | O(1) |
| mostrar() | Recorre todos los nodos de la pila. | O(n) |

#### Aplicación dentro del proyecto

Cada vez que el usuario abre una pantalla, su identificador se agrega a la pila mediante push().

Cuando el usuario presiona el botón Atrás, se elimina la pantalla actual mediante pop() y se consulta la pantalla anterior mediante peek().

#### Ejemplo de navegación

```text
Tope
  |
  v
Paradas pendientes
  |
  v
Modo repartidor
  |
  v
Inicio
  |
  v
null
```

Al presionar Atrás, se elimina Paradas pendientes y el nuevo tope pasa a ser Modo repartidor.

La navegación fue implementada sin utilizar el historial de React Navigation.

### 5.3. ColaEnlazada

La clase ColaEnlazada se implementó para gestionar las paradas pendientes del repartidor y las bandejas individuales de avisos de los tenderos.

Esta estructura aplica el principio FIFO (First In, First Out), que significa primero en entrar, primero en salir.

#### Atributos privados

- `#frente`: referencia al primer nodo de la cola.
- `#final`: referencia al último nodo de la cola.
- `#cantidad`: cantidad de elementos almacenados.

#### Operaciones implementadas

| Operación | Descripción | Complejidad temporal |
|---|---|---|
| enqueue(x) | Inserta un elemento al final de la cola. | O(1) |
| dequeue() | Elimina y devuelve el primer elemento. | O(1) |
| front() | Consulta el primer elemento sin eliminarlo. | O(1) |
| estaVacia() | Determina si la cola está vacía. | O(1) |
| tamano() | Devuelve la cantidad de elementos almacenados. | O(1) |
| mostrar() | Recorre todos los nodos de la cola. | O(n) |

#### Aplicación en las paradas pendientes

Las tiendas se agregan a la cola respetando el orden establecido en el archivo ruta.txt.

Cuando el repartidor marca una parada como entregada, se ejecuta dequeue() y se muestra la siguiente parada utilizando front().

```text
Frente                               Final
  |                                    |
  v                                    v
[P003] --> [P006] --> [P005] --> [P008] --> null
```

Después de completar la entrega del pedido P003:

```text
Frente                    Final
  |                         |
  v                         v
[P006] --> [P005] --> [P008] --> null
```

#### Aplicación en la bandeja de avisos

Cada pedido cuenta con una instancia independiente de ColaEnlazada.

Los avisos se agregan mediante enqueue() y se retiran mediante dequeue(), respetando el orden en el que fueron generados.

```text
Frente
  |
  v
[Tu pedido salió]
  |
  v
[El camión va a dos paradas]
  |
  v
[Entregado]
  |
  v
null
```

Las estructuras enlazadas fueron implementadas manualmente, utilizando nodos y atributos privados, sin recurrir a bibliotecas externas de estructuras de datos.

## 6. Arquitectura y organización del código

El módulo fue organizado en diferentes carpetas para separar las estructuras de datos, la lógica de negocio, la interfaz gráfica y las pruebas.

```text
rol4_app_cliente/
├── assets/
├── evidencias/
│   ├── big_o/
│   └── avance3/
├── src/
│   ├── componentes/
│   │   ├── MenuScreen.js
│   │   └── BotonPrimario.js
│   ├── datos/
│   │   ├── rutaEjemplo.js
│   │   ├── procesarArchivos.js
│   │   ├── seguimientoPedido.js
│   │   └── gestorAvisos.js
│   ├── estructuras/
│   │   ├── Nodo.js
│   │   ├── PilaEnlazada.js
│   │   └── ColaEnlazada.js
│   ├── pruebas/
│   │   ├── pruebasEstructuras.js
│   │   └── experimentoBigO.js
│   ├── screens/
│   │   ├── InicioScreen.js
│   │   ├── RepartidorScreen.js
│   │   ├── ParadasScreen.js
│   │   ├── EntregasScreen.js
│   │   ├── TenderoScreen.js
│   │   ├── PedidoScreen.js
│   │   ├── AvisosScreen.js
│   │   ├── ImportarScreen.js
│   │   ├── PruebasScreen.js
│   │   └── BigOScreen.js
│   └── tema/
│       ├── colores.js
│       └── estilosPantalla.js
├── App.js
├── app.json
├── package.json
├── EXPERIMENTO_BIG_O.md
└── README.md
```

### 6.1. Responsabilidad de las carpetas

| Carpeta | Responsabilidad |
|---|---|
| estructuras | Implementación de los tipos de datos abstractos. |
| datos | Procesamiento de archivos, seguimiento y generación de avisos. |
| screens | Pantallas de la aplicación móvil. |
| componentes | Componentes visuales reutilizables. |
| tema | Colores y estilos compartidos. |
| pruebas | Pruebas automatizadas y mediciones de complejidad. |
| evidencias | Capturas de los resultados obtenidos. |

Esta organización facilita la lectura, el mantenimiento y la reutilización del código.

## 7. Funcionalidades de negocio

### 7.1. Pantalla principal

La pantalla principal permite acceder a las siguientes opciones:

- Modo repartidor.
- Modo tendero.
- Importar datos.
- Pruebas de estructuras.
- Experimento Big O.

Las funcionalidades comerciales se encuentran separadas de las herramientas académicas.

### 7.2. Modo repartidor

El repartidor dispone de un panel que presenta:

- Cantidad de paradas pendientes.
- Cantidad de entregas realizadas.
- Porcentaje de progreso de la ruta.
- Acceso a las paradas pendientes.
- Acceso al historial de entregas.

El porcentaje de progreso se calcula mediante la siguiente fórmula:

```text
Progreso = (Entregas realizadas / Total de paradas) × 100
```

### 7.3. Paradas pendientes

Esta pantalla permite consultar la primera parada de la ColaEnlazada.

La información presentada incluye:

- Identificador del pedido.
- Nombre de la tienda.
- Zona de distribución.
- Cantidad de cajas.
- Orden de las paradas.

Al presionar Marcar entregado, se ejecuta dequeue(), se registra la entrega y se actualiza la siguiente parada.

Cuando se completan todas las entregas, la aplicación informa que la ruta ha finalizado.

### 7.4. Entregas realizadas

Presenta un historial de los pedidos entregados, incluyendo:

- Nombre de la tienda.
- Identificador del pedido.
- Cantidad de cajas.
- Hora de entrega.
- Estado del pedido.

El historial incluye tanto las entregas importadas desde entregas.txt como las confirmadas localmente desde el modo repartidor.

### 7.5. Modo tendero

El tendero puede seleccionar un pedido y consultar su información.

La aplicación presenta:

- Identificador del pedido.
- Nombre de la tienda.
- Zona.
- Cajas solicitadas.
- Cajas entregadas.
- Estado del pedido.
- Cantidad de paradas anteriores pendientes.
- Hora de entrega, cuando corresponde.

Se contemplan los siguientes estados:

| Estado | Descripción |
|---|---|
| Pendiente de entrega | No se han registrado cajas entregadas. |
| Entrega parcial | Se han entregado algunas cajas del pedido. |
| Entregado | Se han completado todas las cajas del pedido. |

### 7.6. Bandeja de avisos

Los avisos se generan automáticamente según el estado del pedido y el avance de la ruta.

| Aviso | Condición de generación |
|---|---|
| Tu pedido salió | El pedido se encuentra incluido en la ruta importada. |
| El camión va a dos paradas | Existen exactamente dos paradas pendientes antes del pedido. |
| Entregado | Se completa la entrega del pedido. |

Cada pedido cuenta con su propia ColaEnlazada de avisos.

Se utiliza un Map para asociar cada identificador de pedido con su bandeja correspondiente y un Set para conservar el registro de los avisos generados.

El Set evita que un aviso vuelva a generarse después de haber sido leído.

Estas estructuras auxiliares no reemplazan la ColaEnlazada implementada desde cero.

### 7.7. Navegación personalizada

La navegación entre las pantallas utiliza PilaEnlazada.

Las funciones principales son:

- navegar(): agrega una pantalla al historial.
- atras(): elimina la pantalla actual y consulta la anterior.
- mostrarPantalla(): presenta la pantalla correspondiente al estado actual.

El botón Atrás protege la pantalla inicial para evitar que la pila de navegación quede vacía.

Se utiliza useRef para conservar las instancias de las estructuras durante las actualizaciones de React y useState para actualizar la interfaz gráfica.

## 8. Comunicación mediante archivos de intercambio

El módulo recibe información de los roles 2 y 3 mediante archivos de texto.

| Archivo | Módulo de procedencia | Propósito |
|---|---|---|
| ruta.txt | Rol 3 – Planificador de ruta | Obtener las paradas y el orden de las entregas. |
| entregas.txt | Rol 2 – Carga del camión | Obtener las cajas entregadas por pedido. |

Los archivos utilizan una barra vertical como separador de columnas y un encabezado que comienza con el símbolo #.

### 8.1. Formato de ruta.txt

```text
# orden_parada|id_pedido|tienda|zona|cantidad_cajas
1|P001|Pulperia La Esperanza|Norte|3
2|P002|Mini Super El Ahorro|Norte|2
3|P004|Comercial Los Pinos|Este|2
4|P007|Pulperia El Carmen|Este|1
5|P003|Pulperia San Jose|Sur|4
6|P006|Mini Super La Familia|Sur|2
7|P005|Pulperia Mi Bendicion|Oeste|3
8|P008|Comercial El Progreso|Oeste|3
```

### 8.2. Formato de entregas.txt

```text
# id_pedido|id_caja|tienda|estado|hora_entrega
P001|C020|Pulperia La Esperanza|Entregado|08:00
P001|C019|Pulperia La Esperanza|Entregado|08:00
P001|C018|Pulperia La Esperanza|Entregado|08:00
P002|C017|Mini Super El Ahorro|Entregado|08:25
P002|C016|Mini Super El Ahorro|Entregado|08:25
P004|C015|Comercial Los Pinos|Entregado|08:50
P004|C014|Comercial Los Pinos|Entregado|08:50
P007|C013|Pulperia El Carmen|Entregado|09:15
```

### 8.3. Procesamiento de los archivos

La aplicación permite copiar y pegar el contenido de los archivos en campos de texto.

Para procesarlos se utilizan las siguientes operaciones:

- split("\n"): separa los registros por líneas.
- split("|"): separa las columnas de cada registro.
- trim(): elimina espacios innecesarios.
- Number(): convierte los valores numéricos.
- sort(): ordena las paradas según su posición.

También se implementaron validaciones para detectar:

- Cantidad incorrecta de columnas.
- Pedidos duplicados.
- Órdenes de parada duplicados.
- Identificadores de caja vacíos.
- Cajas asociadas a pedidos diferentes.
- Pedidos desconocidos en los registros entregados.
- Cantidades de cajas superiores a las solicitadas.
- Valores numéricos inválidos.

Una vez validados los datos, los pedidos pendientes se agregan a la ColaEnlazada y los pedidos completados se incorporan al historial de entregas.

Si ocurre un error durante la validación, la aplicación muestra un mensaje y conserva los datos anteriores.

## 9. Pruebas de casos límite

Se desarrollaron 28 pruebas para verificar el funcionamiento de las estructuras enlazadas.

### 9.1. Casos evaluados

- Estructura inicialmente vacía.
- Consulta del primer elemento de una estructura vacía.
- Eliminación de una estructura vacía.
- Inserción de un elemento.
- Eliminación del único elemento.
- Inserción de múltiples elementos.
- Comportamiento LIFO.
- Comportamiento FIFO.
- Actualización del tamaño.
- Vaciado completo de la estructura.
- Reinserción después de vaciar la estructura.

Las operaciones pop() y dequeue() generan un error controlado cuando la estructura está vacía.

Las operaciones peek() y front() devuelven null cuando no existen elementos.

### 9.2. Resultados

| Estructura | Pruebas realizadas | Aprobadas | Fallidas |
|---|---:|---:|---:|
| PilaEnlazada | 14 | 14 | 0 |
| ColaEnlazada | 14 | 14 | 0 |
| **Total** | **28** | **28** | **0** |

La aplicación incluye una pantalla de pruebas que presenta el resultado esperado, el resultado obtenido y el estado de cada prueba.

### 9.3. Consideraciones sobre los casos límite

Las estructuras enlazadas implementadas no tienen una capacidad máxima fija, por lo que el caso de estructura llena no aplica de la misma forma que en una estructura estática.

La búsqueda de un valor inexistente tampoco corresponde directamente a los métodos obligatorios de PilaEnlazada y ColaEnlazada, debido a que estas estructuras permiten acceder principalmente a sus extremos.

Estas consideraciones se documentaron en la pantalla de pruebas.

## 10. Experimento de complejidad Big O

### 10.1. Objetivo

Analizar el comportamiento temporal de las operaciones implementadas al aumentar la cantidad de elementos almacenados.

### 10.2. Metodología

El experimento se realizó utilizando JavaScript, React Native y Expo en un dispositivo móvil Samsung.

Se evaluaron tres tamaños de entrada:

- 1,000 elementos.
- 10,000 elementos.
- 100,000 elementos.

Los tiempos fueron obtenidos mediante performance.now().

La carga inicial de las estructuras se realizó antes de comenzar las mediciones.

Para mejorar la precisión, se ejecutaron múltiples repeticiones de las operaciones y se calculó el tiempo promedio por operación o par de operaciones.

| Operación | Repeticiones |
|---|---:|
| peek() | 100,000 |
| front() | 100,000 |
| push() + pop() | 10,000 |
| enqueue() + dequeue() | 10,000 |
| mostrar() de la pila | 30 |
| mostrar() de la cola | 30 |
| push() + shift() del arreglo | 1,000 |

### 10.3. Resultados experimentales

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

Los valores corresponden a una ejecución experimental realizada durante el segundo avance.

### 10.4. Análisis de complejidad O(1)

Las operaciones push(), pop(), peek(), enqueue(), dequeue() y front() mantienen una complejidad temporal constante.

Esto se debe a que utilizan referencias directas al tope, frente o final de la estructura, sin necesidad de recorrer todos los nodos.

Por ejemplo, peek() presentó un tiempo de 0.000347 milisegundos tanto con 1,000 elementos como con 100,000 elementos.

Los resultados son consistentes con el comportamiento teórico de O(1).

### 10.5. Análisis de complejidad O(n)

La operación mostrar() necesita recorrer todos los nodos para obtener los elementos almacenados.

Por lo tanto, su complejidad temporal es lineal.

En PilaEnlazada, el tiempo aumentó de 0.352862 milisegundos con 1,000 elementos a 34.489210 milisegundos con 100,000 elementos.

El crecimiento observado es aproximadamente proporcional a la cantidad de elementos.

### 10.6. Comparación con un arreglo tradicional

Se comparó el rendimiento de ColaEnlazada con un arreglo tradicional que utiliza push() y shift().

Con 100,000 elementos se obtuvieron los siguientes resultados:

| Estructura | Operaciones | Tiempo promedio |
|---|---|---:|
| ColaEnlazada | enqueue() + dequeue() | 0.001284 ms |
| Arreglo tradicional | push() + shift() | 3.545692 ms |

En esta ejecución, el par de operaciones del arreglo tardó aproximadamente 2,761 veces más que el par de operaciones de la cola enlazada.

La diferencia se explica porque la cola enlazada actualiza directamente sus referencias, mientras que shift() puede requerir reorganizar los elementos restantes del arreglo.

El rendimiento de los arreglos puede variar según las optimizaciones del motor de JavaScript.

La función shift() se utilizó únicamente con fines experimentales, no como parte de la implementación de ColaEnlazada.

### 10.7. Gráfica de resultados

La siguiente evidencia presenta la gráfica generada por la aplicación para comparar los tiempos de recorrido de PilaEnlazada y ColaEnlazada.

![Gráfica del experimento Big O](../evidencias/big_o/CAP_04.jpeg)

Los detalles adicionales del experimento se encuentran en el siguiente documento:

[Experimento Big O](../EXPERIMENTO_BIG_O.md)

### 10.8. Conclusión del experimento

Los resultados obtenidos son consistentes con las complejidades teóricas O(1) y O(n).

Las operaciones de acceso directo, inserción y eliminación en los extremos implementados presentan tiempos relativamente constantes.

Los recorridos completos aumentan su tiempo de ejecución conforme crece la cantidad de elementos.

Los tiempos pueden variar según el dispositivo, el motor de JavaScript, la memoria disponible y otros procesos del sistema.

## 11. Pruebas funcionales del módulo

Para comprobar el funcionamiento de la aplicación se utilizaron dos archivos de intercambio con una ruta de ocho pedidos y veinte cajas.

El archivo entregas.txt contenía ocho cajas entregadas, correspondientes a cuatro pedidos completos.

### 11.1. Estado inicial

| Indicador | Resultado |
|---|---:|
| Total de paradas | 8 |
| Total de cajas | 20 |
| Pedidos entregados | 4 |
| Pedidos pendientes | 4 |
| Cajas entregadas | 8 |
| Cajas pendientes | 12 |
| Progreso inicial de la ruta | 50% |

### 11.2. Estado de los pedidos después de la importación

| Pedido | Tienda | Cajas entregadas | Estado |
|---|---|---:|---|
| P001 | Pulperia La Esperanza | 3/3 | Entregado |
| P002 | Mini Super El Ahorro | 2/2 | Entregado |
| P004 | Comercial Los Pinos | 2/2 | Entregado |
| P007 | Pulperia El Carmen | 1/1 | Entregado |
| P003 | Pulperia San Jose | 0/4 | Pendiente |
| P006 | Mini Super La Familia | 0/2 | Pendiente |
| P005 | Pulperia Mi Bendicion | 0/3 | Pendiente |
| P008 | Comercial El Progreso | 0/3 | Pendiente |

### 11.3. Seguimiento del pedido P008

Se seleccionó el pedido P008, correspondiente a Comercial El Progreso, para comprobar la generación automática de avisos.

Inicialmente, el pedido ocupaba la cuarta posición de la cola de paradas pendientes.

| Acción | Progreso esperado | Paradas anteriores a P008 | Aviso correspondiente |
|---|---:|---:|---|
| Importación inicial | 50% | 3 | Tu pedido salió |
| Entregar P003 | 63% | 2 | El camión va a dos paradas |
| Entregar P006 | 75% | 1 | Sin aviso adicional |
| Entregar P005 | 88% | 0 | Sin aviso adicional |
| Entregar P008 | 100% | 0 | Entregado |

Las capturas obtenidas muestran el estado inicial del pedido, la generación del aviso de dos paradas y el estado final entregado.

### 11.4. Estado final

| Indicador | Resultado |
|---|---:|
| Paradas pendientes | 0 |
| Entregas realizadas | 8 |
| Cajas del pedido P008 entregadas | 3 de 3 |
| Progreso de la ruta | 100% |
| Avisos generados para P008 | 3 |

## 12. Evidencias de funcionamiento

### 12.1. Importación exitosa

La aplicación procesa correctamente los archivos ruta.txt y entregas.txt.

![Importación exitosa](../evidencias/avance3/01_importacion.png)

*Figura 1. Confirmación de la importación de los archivos de intercambio.*

### 12.2. Progreso inicial de la ruta

Se muestran cuatro entregas realizadas, cuatro pendientes y un progreso del 50%.

![Progreso inicial](../evidencias/avance3/02_progreso_inicial.png)

*Figura 2. Panel inicial del repartidor después de la importación.*

### 12.3. Seguimiento del pedido

El tendero correspondiente al pedido P008 consulta tres cajas solicitadas, ninguna entregada y tres paradas anteriores pendientes.

![Seguimiento del pedido](../evidencias/avance3/03_seguimiento.png)

*Figura 3. Información inicial del pedido P008.*

### 12.4. Aviso automático de dos paradas

Después de avanzar en la ruta, la bandeja del pedido P008 presenta el aviso El camión va a dos paradas.

![Aviso de dos paradas](../evidencias/avance3/04_aviso_dos_paradas.png)

*Figura 4. Generación automática del aviso de proximidad.*

### 12.5. Pedido entregado

La aplicación muestra que las tres cajas solicitadas fueron entregadas, actualizando el estado del pedido y mostrando la hora de entrega.

![Pedido entregado](../evidencias/avance3/05_pedido_entregado.png)

*Figura 5. Pedido P008 completamente entregado.*

### 12.6. Bandeja de avisos FIFO

La bandeja presenta los tres avisos en el orden en que fueron generados.

![Avisos FIFO](../evidencias/avance3/06_avisos_fifo.png)

*Figura 6. Visualización de los elementos de la ColaEnlazada de avisos.*

### 12.7. Ruta completada

El repartidor finaliza las ocho entregas y el indicador de progreso alcanza el 100%.

![Ruta completada](../evidencias/avance3/07_ruta_completada.png)

*Figura 7. Finalización completa de la ruta.*

### 12.8. Historial de entregas

La aplicación presenta un total de ocho entregas realizadas.

![Historial de entregas](../evidencias/avance3/08_historial_entregas.png)

*Figura 8. Historial de pedidos entregados.*

## 13. Diseño de la interfaz gráfica

Se implementó una identidad visual uniforme utilizando una paleta de colores verdes, blancos y grises.

La interfaz incorpora:

- Tarjetas de información.
- Iconos de navegación.
- Indicadores de progreso.
- Selectores de pedidos.
- Mensajes de confirmación y error.
- Indicadores visuales del estado de los pedidos.
- Componentes y estilos reutilizables.
- Áreas seguras para dispositivos móviles.

El diseño busca facilitar la utilización de la aplicación tanto para el repartidor como para el tendero.

## 14. Limitaciones y mejoras futuras

El módulo fue desarrollado conforme al alcance académico del proyecto RutaFresca.

Actualmente presenta las siguientes limitaciones:

- La comunicación entre módulos se realiza mediante archivos de texto.
- La información se conserva durante la sesión de la aplicación, pero no después de cerrarla completamente.
- Los avisos se generan dentro de la aplicación y no corresponden a notificaciones push entre dispositivos.
- El seguimiento utiliza el orden de las paradas y no la ubicación GPS del camión.
- La selección de pedidos permite simular diferentes tenderos, sin implementar autenticación de usuarios.
- Una nueva importación reemplaza los datos y las bandejas de avisos de la sesión anterior.
- Las entregas confirmadas localmente no modifican el archivo entregas.txt original.

Como mejoras futuras se podrían implementar:

- Persistencia de datos.
- Autenticación de usuarios.
- Comunicación mediante una API.
- Notificaciones push.
- Seguimiento GPS.
- Administración de múltiples repartidores.
- Reportes de rendimiento de las entregas.

Estas funcionalidades no forman parte de los requisitos obligatorios establecidos para el presente módulo.

## 15. Estado de integración

Se comprobó el funcionamiento del módulo mediante archivos de intercambio que respetan el formato acordado por el equipo.

Las pruebas permitieron validar la importación, la sincronización de entregas, el seguimiento de pedidos y la generación automática de avisos.

La verificación definitiva de la integración de los cuatro módulos deberá realizarse utilizando los archivos producidos por los programas de los demás integrantes y siguiendo el escenario completo establecido en la guía del proyecto.

## 16. Conclusiones

El desarrollo del Rol 4 del proyecto RutaFresca permitió aplicar los conocimientos adquiridos durante la asignatura de Estructuras de Datos en una aplicación relacionada con la logística y la distribución de productos.

La implementación de PilaEnlazada permitió gestionar la navegación entre pantallas aplicando el principio LIFO, mientras que ColaEnlazada permitió organizar las paradas pendientes y los avisos del tendero mediante el principio FIFO.

La utilización de referencias directas al tope, frente y final permitió implementar operaciones de complejidad temporal constante. Los recorridos completos presentaron un comportamiento consistente con una complejidad lineal.

Las pruebas de casos límite permitieron verificar el funcionamiento de las estructuras implementadas y detectar errores durante el desarrollo.

Asimismo, las pruebas funcionales demostraron que la aplicación puede importar información, identificar los pedidos entregados, actualizar el progreso de la ruta y generar avisos automáticamente.

La experiencia de desarrollo permitió comprender la importancia de seleccionar una estructura de datos adecuada según las necesidades del problema, así como la utilidad de separar la lógica de negocio, las estructuras y la interfaz gráfica.

Finalmente, RutaFresca representa una aplicación práctica de los conceptos estudiados durante la asignatura y constituye una base para el desarrollo futuro de soluciones tecnológicas orientadas a la distribución de productos.

## 17. Repositorio del proyecto

- **Repositorio:** https://github.com/noel-fr/RutaFresca
- **Rama de desarrollo:** rol4-app-cliente
- **Módulo:** rol4_app_cliente/

## 18. Referencias

- CEUTEC. (2026). Proyecto final de la asignatura Estructuras de Datos. Documento de instrucciones y rúbrica de evaluación.
- React Native. Documentación oficial. https://reactnative.dev/docs/getting-started
- Expo. Documentación oficial. https://docs.expo.dev/
- React. Documentación de useState. https://react.dev/reference/react/useState
- React. Documentación de useRef. https://react.dev/reference/react/useRef
- MDN Web Docs. Referencia de JavaScript. https://developer.mozilla.org/es/docs/Web/JavaScript
- Lucide. Documentación de Lucide React Native. https://lucide.dev/guide/packages/lucide-react-native
