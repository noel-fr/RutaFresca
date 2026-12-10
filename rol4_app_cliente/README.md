
# RutaFresca – App del repartidor y tendero

## 1. Información general

- **Proyecto:** RutaFresca
- **Grupo:** 2
- **Rol:** 4 – App del repartidor y tendero
- **Responsable:** Faustino Noel Fajardo Ramírez
- **Asignatura:** Estructuras de Datos
- **Universidad:** CEUTEC
- **Tecnologías:** React Native, Expo y JavaScript
- **Versión:** 3.0
- **Estado:** Desarrollo individual completado – Avance 3

## 2. Descripción del proyecto

RutaFresca es una solución tecnológica orientada a mejorar la logística y distribución de productos hacia pequeños y medianos negocios.

El módulo del Rol 4 consiste en una aplicación móvil que permite al repartidor gestionar las paradas pendientes de su ruta y registrar las entregas realizadas. También permite al tendero consultar el estado de su pedido y recibir avisos automáticos relacionados con el avance de la entrega.

La aplicación utiliza estructuras de datos enlazadas implementadas desde cero, aplicando los principios LIFO y FIFO en funcionalidades reales de negocio.

## 3. Tecnologías utilizadas

| Tecnología | Propósito |
|---|---|
| JavaScript | Lenguaje principal de programación. |
| React Native | Desarrollo de la aplicación móvil. |
| Expo | Ejecución y pruebas de la aplicación. |
| React Hooks | Administración del estado de la aplicación. |
| Lucide React Native | Iconos de la interfaz gráfica. |
| react-native-svg | Renderización de iconos vectoriales. |
| Git | Control de versiones. |
| GitHub | Repositorio colaborativo. |
| SourceTree | Administración de ramas y cambios del repositorio. |
| Visual Studio Code | Editor de código fuente. |

## 4. Funcionalidades principales

### 4.1. Modo repartidor

- Consulta de las paradas pendientes.
- Visualización de la siguiente parada.
- Confirmación de entregas mediante ColaEnlazada.
- Registro de entregas realizadas.
- Consulta del historial de entregas.
- Indicador de progreso de la ruta.
- Visualización de pedidos pendientes y completados.
- Identificación de la finalización de la ruta.

### 4.2. Modo tendero

- Selección de pedidos mediante un selector desplegable.
- Consulta de información del pedido.
- Visualización de cajas solicitadas y entregadas.
- Consulta del estado de entrega.
- Seguimiento de las paradas anteriores pendientes.
- Visualización de la hora de entrega.
- Bandeja individual de avisos.
- Lectura de avisos siguiendo el principio FIFO.

### 4.3. Importación de datos

- Importación del contenido de ruta.txt.
- Importación del contenido de entregas.txt.
- Validación del formato de los registros.
- Identificación de pedidos entregados.
- Identificación de entregas parciales.
- Control de registros duplicados.
- Construcción automática de la cola de paradas pendientes.
- Sincronización de la información importada.

### 4.4. Navegación personalizada

- Navegación mediante PilaEnlazada.
- Botón Atrás propio.
- Conservación del historial durante la sesión.
- Protección de la pantalla inicial.
- Navegación sin utilizar React Navigation.

### 4.5. Herramientas académicas

- Pantalla de pruebas de casos límite.
- Visualización de resultados esperados y obtenidos.
- Experimento de complejidad Big O.
- Comparación entre ColaEnlazada y arreglo tradicional.
- Gráfica de resultados experimentales.

## 5. Estructuras de datos implementadas

Todas las estructuras enlazadas fueron desarrolladas manualmente mediante clases, nodos y atributos privados.

### 5.1. Nodo

Representa la unidad básica de las estructuras enlazadas.

Atributos privados:

- `#dato`: almacena la información.
- `#siguiente`: referencia al siguiente nodo.

### 5.2. PilaEnlazada

Se utiliza para gestionar la navegación entre pantallas mediante el principio LIFO: último en entrar, primero en salir.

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
| mostrar() | Recorre todos los nodos. | O(n) |

Ejemplo de navegación:

```text
Tope
  |
  v
Paradas
  |
  v
Repartidor
  |
  v
Inicio
  |
  v
null
```

Al presionar Atrás, se ejecuta pop() y posteriormente peek() para mostrar la pantalla anterior.

### 5.3. ColaEnlazada

Se utiliza para administrar las paradas pendientes del repartidor y las bandejas individuales de avisos de los tenderos.

Aplica el principio FIFO: primero en entrar, primero en salir.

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
| mostrar() | Recorre todos los nodos. | O(n) |

Ejemplo de cola de paradas pendientes:

```text
Frente                        Final
  |                             |
  v                             v
[P003] -> [P006] -> [P005] -> [P008] -> null
```

Al marcar la primera parada como entregada, se ejecuta dequeue() y se consulta la siguiente mediante front().

### 5.4. Estructuras auxiliares

Se utilizan Map y Set como estructuras auxiliares para organizar la información.

| Estructura | Propósito |
|---|---|
| Map | Asociar cada pedido con su bandeja individual de avisos. |
| Set | Evitar que un mismo aviso se genere más de una vez por pedido. |
| Array | Representar los datos para su visualización y procesamiento. |

Estas estructuras auxiliares no reemplazan las implementaciones propias de PilaEnlazada y ColaEnlazada.

## 6. Avisos automáticos

| Aviso | Condición de generación |
|---|---|
| Tu pedido salió | El pedido se encuentra incluido en la ruta importada. |
| El camión va a dos paradas | Existen exactamente dos paradas pendientes antes del pedido. |
| Entregado | Se completa la entrega del pedido. |

Cada pedido dispone de una ColaEnlazada independiente.

Los avisos se agregan mediante enqueue() y se leen mediante dequeue().

El registro de avisos generados evita que los mensajes aparezcan nuevamente después de haber sido leídos.

## 7. Pantallas de la aplicación

| Pantalla | Archivo | Estado |
|---|---|---|
| Inicio | InicioScreen.js | Funcional |
| Modo repartidor | RepartidorScreen.js | Funcional |
| Paradas pendientes | ParadasScreen.js | Funcional |
| Entregas realizadas | EntregasScreen.js | Funcional |
| Modo tendero | TenderoScreen.js | Funcional |
| Mi pedido | PedidoScreen.js | Funcional |
| Bandeja de avisos | AvisosScreen.js | Funcional |
| Importar datos | ImportarScreen.js | Funcional |
| Pruebas de estructuras | PruebasScreen.js | Funcional |
| Experimento Big O | BigOScreen.js | Funcional |

## 8. Archivos de intercambio

La comunicación entre los módulos de RutaFresca se realiza mediante archivos de texto.

| Archivo | Procedencia | Propósito |
|---|---|---|
| ruta.txt | Rol 3 – Planificador de ruta | Obtener las paradas y el orden de distribución. |
| entregas.txt | Rol 2 – Carga del camión | Obtener las cajas entregadas por pedido. |

Los registros se separan por líneas y las columnas mediante una barra vertical.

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

Los registros anteriores corresponden a los datos utilizados durante las pruebas individuales del módulo.

### 8.3. Procedimiento de importación

1. Abrir los archivos de intercambio generados por los módulos correspondientes.
2. Copiar el contenido completo de ruta.txt.
3. Abrir RutaFresca.
4. Seleccionar Importar datos.
5. Pegar el contenido de ruta.txt en el primer campo.
6. Copiar y pegar el contenido de entregas.txt en el segundo campo.
7. Presionar Importar datos.
8. Verificar el mensaje de importación exitosa.

El contenido se procesa mediante split("\n") y split("|"), siguiendo el mecanismo de comunicación establecido en la guía del proyecto.

Si todavía no existen entregas registradas, el campo correspondiente a entregas.txt puede dejarse vacío.

### 8.4. Validaciones implementadas

- Cantidad incorrecta de columnas.
- Valores numéricos inválidos.
- Ruta sin paradas.
- Pedidos duplicados.
- Órdenes de parada duplicados.
- Identificadores de caja vacíos.
- Pedidos desconocidos en los registros entregados.
- Cajas asociadas a pedidos diferentes.
- Cantidad de cajas entregadas superior a la solicitada.
- Control de cajas entregadas duplicadas.

Si la validación falla, se muestra un mensaje de error sin reemplazar la información que ya estaba cargada.

## 9. Estructura del módulo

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
├── package-lock.json
├── EXPERIMENTO_BIG_O.md
└── README.md
```

### 9.1. Organización del código

| Archivo o carpeta | Responsabilidad |
|---|---|
| App.js | Navegación, estado general y coordinación de funcionalidades. |
| estructuras/ | Implementación de los tipos de datos abstractos. |
| datos/ | Procesamiento de archivos y lógica de negocio. |
| screens/ | Pantallas de la aplicación. |
| componentes/ | Componentes reutilizables de la interfaz. |
| tema/ | Colores y estilos compartidos. |
| pruebas/ | Pruebas de estructuras y experimento Big O. |
| evidencias/ | Capturas de funcionamiento. |

## 10. Instalación y ejecución

### 10.1. Requisitos

- Node.js.
- npm.
- Visual Studio Code u otro editor de código.
- Expo Go instalado en un dispositivo móvil o un emulador compatible.

### 10.2. Clonar el repositorio

```bash
git clone https://github.com/noel-fr/RutaFresca.git
```

### 10.3. Acceder al módulo

```bash
cd RutaFresca/rol4_app_cliente
```

### 10.4. Instalar dependencias

```bash
npm install
```

### 10.5. Iniciar la aplicación

```bash
npx expo start
```

Escanear el código QR utilizando Expo Go o ejecutar la aplicación en un emulador compatible.

Si existen problemas relacionados con la caché de Expo, ejecutar:

```bash
npx expo start --clear
```

## 11. Pruebas de casos límite

Se implementaron 28 pruebas automatizadas para verificar el funcionamiento de las estructuras enlazadas.

| Estructura | Pruebas realizadas | Aprobadas | Fallidas |
|---|---:|---:|---:|
| PilaEnlazada | 14 | 14 | 0 |
| ColaEnlazada | 14 | 14 | 0 |
| **Total** | **28** | **28** | **0** |

### 11.1. Casos evaluados

- Estructura inicialmente vacía.
- Consulta de una estructura vacía.
- Eliminación de una estructura vacía.
- Inserción de un solo elemento.
- Eliminación del único elemento.
- Inserción de múltiples elementos.
- Comportamiento LIFO.
- Comportamiento FIFO.
- Actualización del tamaño.
- Vaciado completo.
- Reinserción después de vaciar la estructura.

La capacidad máxima fija y la búsqueda de valores inexistentes no corresponden directamente a las operaciones obligatorias de estas estructuras enlazadas.

La pantalla de pruebas permite comparar los resultados esperados y obtenidos.

## 12. Experimento Big O

El experimento se realizó utilizando performance.now() para medir el tiempo promedio de ejecución de las operaciones.

Se evaluaron tres tamaños de entrada:

- 1,000 elementos.
- 10,000 elementos.
- 100,000 elementos.

### 12.1. Resultados experimentales

Tiempos promedio expresados en milisegundos por operación o par de operaciones.

| Operación | n = 1,000 | n = 10,000 | n = 100,000 |
|---|---:|---:|---:|
| Peek | 0.000347 | 0.000339 | 0.000347 |
| Push + Pop | 0.001226 | 0.001200 | 0.001211 |
| Mostrar pila | 0.352862 | 3.331756 | 34.489210 |
| Front | 0.000350 | 0.000336 | 0.000337 |
| Enqueue + Dequeue | 0.001316 | 0.001285 | 0.001284 |
| Mostrar cola | 0.329446 | 3.315797 | 34.426164 |
| Push + Shift | 0.035743 | 0.357654 | 3.545692 |

### 12.2. Conclusión

Las operaciones de acceso directo, inserción y eliminación en los extremos implementados mantuvieron tiempos relativamente constantes, consistentes con la complejidad O(1).

El método mostrar() presentó un crecimiento aproximadamente proporcional a la cantidad de elementos, consistente con la complejidad O(n).

La comparación con un arreglo tradicional mostró un mejor rendimiento de la cola enlazada en las operaciones evaluadas.

Los valores corresponden a una ejecución experimental y pueden variar según el dispositivo y el motor de JavaScript.

La metodología, los resultados y el análisis detallado se encuentran en:

[Documento del experimento Big O](./EXPERIMENTO_BIG_O.md)

## 13. Prueba funcional del Avance 3

Se utilizaron archivos de intercambio con ocho pedidos y veinte cajas.

Inicialmente, cuatro pedidos estaban completamente entregados y cuatro permanecían pendientes.

### 13.1. Resultados iniciales y finales

| Indicador | Estado inicial | Estado final |
|---|---:|---:|
| Total de paradas | 8 | 8 |
| Paradas pendientes | 4 | 0 |
| Entregas realizadas | 4 | 8 |
| Progreso de la ruta | 50% | 100% |
| Cajas del pedido P008 entregadas | 0 de 3 | 3 de 3 |

### 13.2. Seguimiento del pedido P008

Se seleccionó el pedido P008, correspondiente a Comercial El Progreso, para comprobar el seguimiento y la generación automática de avisos.

| Acción | Progreso de la ruta | Paradas anteriores a P008 | Aviso |
|---|---:|---:|---|
| Importación inicial | 50% | 3 | Tu pedido salió |
| Entregar P003 | 63% | 2 | El camión va a dos paradas |
| Entregar P006 | 75% | 1 | Sin aviso adicional |
| Entregar P005 | 88% | 0 | Sin aviso adicional |
| Entregar P008 | 100% | 0 | Entregado |

Al finalizar la ruta, la bandeja del pedido P008 contiene los tres avisos en el orden en que fueron generados.

La prueba permitió comprobar el funcionamiento de la importación, el seguimiento de pedidos, la cola de paradas pendientes y la generación automática de avisos.

## 14. Evidencias de funcionamiento

### 14.1. Importación exitosa

![Importación exitosa](./evidencias/avance3/01_importacion.png)

### 14.2. Panel inicial del repartidor

![Progreso inicial](./evidencias/avance3/02_progreso_inicial.png)

### 14.3. Seguimiento del pedido

![Seguimiento del pedido](./evidencias/avance3/03_seguimiento.png)

### 14.4. Aviso automático de dos paradas

![Aviso de dos paradas](./evidencias/avance3/04_aviso_dos_paradas.png)

### 14.5. Pedido completamente entregado

![Pedido entregado](./evidencias/avance3/05_pedido_entregado.png)

### 14.6. Bandeja de avisos FIFO

![Avisos FIFO](./evidencias/avance3/06_avisos_fifo.png)

### 14.7. Ruta completada

![Ruta completada](./evidencias/avance3/07_ruta_completada.png)

### 14.8. Historial de entregas

![Historial de entregas](./evidencias/avance3/08_historial_entregas.png)

## 15. Diseño de la aplicación

RutaFresca incorpora una identidad visual relacionada con la distribución y logística de productos.

Características:

- Paleta de colores verdes, blancos y grises.
- Tarjetas de información.
- Iconos vectoriales.
- Selector desplegable de pedidos.
- Indicadores de progreso.
- Estados visuales de los pedidos.
- Componentes reutilizables.
- Estilos centralizados.
- Barra de navegación personalizada.
- Adaptación a las áreas seguras del dispositivo móvil.

## 16. Limitaciones actuales

El módulo fue desarrollado de acuerdo con el alcance académico del proyecto.

- La información se conserva durante la sesión de la aplicación.
- No se utiliza una base de datos.
- No se implementa autenticación de usuarios.
- No existe comunicación directa entre dispositivos.
- Los avisos se generan localmente dentro de la aplicación.
- El seguimiento se basa en el orden de las paradas y no en ubicación GPS.
- Una nueva importación reemplaza la información de la sesión anterior.
- Las entregas confirmadas localmente no modifican el archivo entregas.txt original.

Estas funcionalidades podrían ampliarse en una versión comercial futura.

## 17. Documentación

La documentación técnica del módulo se encuentra disponible en los siguientes archivos:

- [Informe técnico individual – Rol 4](./docs/informe_rol4.md)
- [Experimento Big O](./EXPERIMENTO_BIG_O.md)
- [Evidencias del Avance 2](./evidencias/big_o/)
- [Evidencias del Avance 3](./evidencias/avance3/)

## 18. Estado de los avances

### Avance 1 – Completado

- [x] Creación del proyecto React Native con Expo.
- [x] Ejecución de la aplicación en un dispositivo móvil.
- [x] Esqueleto de la clase Nodo.
- [x] Esqueleto de PilaEnlazada.
- [x] Esqueleto de ColaEnlazada.
- [x] Creación de las pantallas iniciales.
- [x] Documentación de las pantallas.
- [x] Documentación de los avisos.

### Avance 2 – Completado

- [x] Implementación completa de Nodo.
- [x] Implementación completa de PilaEnlazada.
- [x] Implementación completa de ColaEnlazada.
- [x] Pruebas de casos límite.
- [x] Navegación personalizada.
- [x] Botón Atrás mediante PilaEnlazada.
- [x] Bandeja de avisos mediante ColaEnlazada.
- [x] Gestión de paradas pendientes.
- [x] Registro de entregas realizadas.
- [x] Experimento Big O.
- [x] Documentación y evidencias.

### Avance 3 – Desarrollo individual completado

- [x] Procesamiento y validación de archivos.
- [x] Pantalla de importación de datos.
- [x] Importación del contenido de ruta.txt.
- [x] Importación del contenido de entregas.txt.
- [x] Sincronización de paradas y entregas.
- [x] Implementación de la pantalla Mi pedido.
- [x] Selección de pedidos.
- [x] Seguimiento del estado de entrega.
- [x] Generación automática de avisos.
- [x] Bandejas individuales por pedido.
- [x] Control de avisos duplicados.
- [x] Diseño uniforme de la aplicación.
- [x] Componentes visuales reutilizables.
- [x] Pruebas funcionales con archivos de intercambio.
- [x] Capturas de evidencias.
- [x] Informe técnico individual.
- [x] Actualización del README.

### Actividades finales de integración

- [ ] Verificar los archivos generados directamente por los demás módulos.
- [ ] Integrar los cambios definitivos en la rama main.
- [ ] Ejecutar el escenario completo de demostración grupal.
- [ ] Integrar las secciones del informe técnico del equipo.
- [ ] Realizar la presentación de negocio.
- [ ] Realizar la defensa oral individual.

## 19. Control de versiones

| Versión | Avance | Descripción |
|---|---|---|
| 1.0 | Avance 1 | Creación del proyecto, pantallas iniciales y esqueletos de estructuras. |
| 2.0 | Avance 2 | Estructuras enlazadas, navegación, avisos, paradas, pruebas y experimento Big O. |
| 3.0 | Avance 3 | Importación, sincronización, seguimiento de pedidos, avisos automáticos, diseño definitivo y documentación. |

## 20. Autor

**Faustino Noel Fajardo Ramírez**

Estudiante de Ingeniería en Informática.

CEUTEC – Estructuras de Datos.

Grupo 2 – RutaFresca.

Responsable del Rol 4 – App del repartidor y tendero.

---

RutaFresca – Conectando negocios y entregas.
