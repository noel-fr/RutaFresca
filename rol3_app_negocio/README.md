# RutaFresca – App del negocio y planificador de ruta (Rol 3)

## 1. Información general

- **Proyecto:** RutaFresca
- **Grupo:** 2
- **Rol:** 3 – App del negocio y planificador de ruta (`rol3_app_negocio`)
- **Responsable:** Jorge Alejandro Paz Arita
- **Asignatura:** Estructuras de Datos
- **Universidad:** CEUTEC
- **Tecnologías:** React Native, Expo y JavaScript
- **Versión:** 3.0
- **Estado:** Desarrollo individual completado – Avance 3

---

## 2. Descripción del proyecto

RutaFresca es una solución tecnológica orientada a optimizar la logística y distribución de productos hacia pulperías y minisúperes, resolviendo el problema de cargar los camiones sin orden.

El módulo del **Rol 3** consiste en la aplicación móvil del negocio / planificador de ruta. Permite importar los pedidos despachados desde bodega (`pedidos_despachados.txt`), agrupar las entregas por zona geográfica, administrar dinámicamente las paradas mediante una **`ListaEnlazada`** implementada desde cero, dibujar los nodos en pantalla y calcular de forma recursiva tanto la carga total (`contarRecursivo`) como el orden inverso de estiba (`mostrarAlReves`) para exportar **`ruta.txt`** y **`orden_carga.txt`**.

---

## 3. Tecnologías utilizadas

| Tecnología | Propósito |
|---|---|
| JavaScript (ES2022+) | Lenguaje principal de programación y soporte nativo de atributos privados (`#`). |
| React Native | Desarrollo de la aplicación móvil multiplataforma. |
| Expo | Ejecución, emulación y pruebas en dispositivo móvil. |
| React Hooks (`useState`) | Administración del estado reactivo de la ruta y sincronización visual. |
| Git y GitHub | Control de versiones y repositorio colaborativo del Grupo 2. |
| Visual Studio Code | Editor de código fuente. |

---

## 4. Funcionalidades principales

### 4.1. Planificación dinámica con `ListaEnlazada`
- Visualización gráfica de los nodos enlazados como tarjetas con flechas (`->`), identificando `cabeza`.
- Inserción de paradas al inicio (`agregarAlInicio`) o al final (`agregarAlFinal`) de la ruta.
- Búsqueda de paradas por pedido o tienda (`buscar`).
- Inserción relativa de una tienda intermedia después de una parada existente (`insertarDespuesDe`), resaltando visualmente el nodo agregado.
- Eliminación de paradas cerradas o canceladas (`eliminar`) con reconexión automática de punteros.

### 4.2. Recursividad aplicada al negocio (`OrdenCarga.js`)
- Cálculo recursivo del total de cajas de la ruta mediante `contarRecursivo()`.
- Generación del orden inverso de carga del camión mediante `mostrarAlReves()`, permitiendo recorrer paso a paso la pila de llamadas recursivas hasta el caso base `null`.

### 4.3. Intercambio de archivos entre módulos (`Archivos.js`)
- Importación del contenido de `pedidos_despachados.txt` (generado por el Rol 1) y agrupación automática por zonas (`Norte, Este, Sur, Oeste`).
- Exportación y compartido de **`ruta.txt`** (para el Rol 4) y **`orden_carga.txt`** (para el Rol 2) con columnas delimitadas por barra vertical (`|`).

### 4.4. Herramientas académicas y pruebas (`Pruebas.js`)
- Pantalla de pruebas automatizadas con **44 casos de prueba** (comparando salida esperada vs. obtenida para lista vacía, un elemento, valor inexistente, casos normales, recursividad, volumen de 500 nodos y archivos).
- Experimento de complejidad temporal **Big O** documentado en `EXPERIMENTO_BIG_O.md`.

---

## 5. Estructuras de datos implementadas

Todas las estructuras fueron desarrolladas manualmente desde cero mediante clases, nodos y atributos privados (`#`), sin utilizar librerías externas de estructuras de datos.

### 5.1. `Nodo` (`src/estructuras/Nodo.js`)

Representa la unidad básica de memoria dinámica en la ruta.

Atributos privados:
- `#dato`: almacena la información de la parada (`idPedido`, `tienda`, `zona`, `cantidadCajas`).
- `#siguiente`: referencia al siguiente nodo enlazado (o `null`).

### 5.2. `ListaEnlazada` (`src/estructuras/ListaEnlazada.js`)

Estructura central del planificador de ruta con referencias directas a ambos extremos.

Atributos privados:
- `#cabeza`: referencia al primer nodo de la ruta.
- `#cola`: referencia al último nodo de la ruta.
- `#tamano`: contador de nodos almacenados.

| Operación | Descripción | Big O |
|---|---|---|
| `agregarAlInicio(x)` | Inserta una parada al inicio de la ruta y actualiza `#cabeza`. | O(1) |
| `agregarAlFinal(x)` | Agrega una parada al final de la ruta usando `#cola`. | O(1) |
| `insertarDespuesDe(ref, x)` | Busca `ref` e inserta la nueva parada inmediatamente después. | O(n) |
| `buscar(x)` | Recorre la lista hasta encontrar el nodo que coincide con `x`. | O(n) |
| `eliminar(x)` | Desenlaza el nodo coincidente y actualiza `#cabeza` o `#cola` si corresponde. | O(n) |
| `estaVacia()` | Comprueba si `#cabeza === null`. | O(1) |
| `tamano()` | Devuelve el total de paradas (`#tamano`). | O(1) |
| `mostrar()` | Recorre todos los nodos desde `#cabeza` hasta `null`. | O(n) |
| `contarRecursivo()` | Suma recursivamente las cajas totales de la ruta hasta el caso base `null`. | O(n) |
| `mostrarAlReves()` | Recorre recursivamente hasta el final para devolver el orden inverso de carga. | O(n) |

Ejemplo de estructura de paradas en la ruta:

    Cabeza                                              Cola
      |                                                  |
      v                                                  v
    [P001 | Norte] -> [P002 | Norte] -> [P004 | Este] -> [P007 | Este] -> null

---

## 6. Pantallas de la aplicación

| Pantalla | Archivo | Propósito |
|---|---|---|
| Ruta | `src/screens/Ruta.js` | Dibuja los nodos enlazados, muestra `contarRecursivo()` y permite insertar/eliminar paradas. |
| Carga | `src/screens/OrdenCarga.js` | Visualiza paso a paso la pila de llamadas recursivas de `mostrarAlReves()`. |
| Archivos | `src/screens/Archivos.js` | Importa `pedidos_despachados.txt` y genera/comparte `ruta.txt` y `orden_carga.txt`. |
| Pruebas | `src/screens/Pruebas.js` | Ejecuta las 44 pruebas unitarias de casos límite y muestra Esperado vs. Obtenido. |

---

## 7. Archivos de intercambio

La integración entre los módulos del Grupo 2 se realiza mediante archivos de texto plano separados por salto de línea (`\n`) y barra vertical (`|`).

| Archivo | Dirección | Módulo relacionado | Formato de columnas |
|---|---|---|---|
| `pedidos_despachados.txt` | Entrada (Lee) | Rol 1 – Bodega de pedidos | `# id_pedido\|tienda\|zona\|cantidad_cajas` |
| `ruta.txt` | Salida (Escribe) | Rol 4 – App repartidor y tendero | `# orden_parada\|id_pedido\|tienda\|zona\|cantidad_cajas` |
| `orden_carga.txt` | Salida (Escribe) | Rol 2 – Carga del camión | `# orden_carga\|id_caja\|id_pedido\|tienda` |

### 7.1. Ejemplo de `ruta.txt` generado

    # orden_parada|id_pedido|tienda|zona|cantidad_cajas
    1|P001|Pulperia La Esperanza|Norte|3
    2|P002|Mini Super El Ahorro|Norte|2
    3|P004|Comercial Los Pinos|Este|2
    4|P007|Pulperia El Carmen|Este|1
    5|P003|Pulperia San Jose|Sur|4
    6|P006|Mini Super La Familia|Sur|2
    7|P005|Pulperia Mi Bendicion|Oeste|3
    8|P008|Comercial El Progreso|Oeste|3

### 7.2. Ejemplo de `orden_carga.txt` generado

    # orden_carga|id_caja|id_pedido|tienda
    1|C001|P008|Comercial El Progreso
    2|C002|P008|Comercial El Progreso
    3|C003|P008|Comercial El Progreso
    ...

---

## 8. Estructura del módulo

    rol3_app_negocio/
    ├── assets/
    ├── docs/
    │   └── INFORME_TECNICO_AVANCE3.md
    ├── evidencias/
    │   ├── avance3/
    │   └── big_o/
    ├── src/
    │   ├── components/
    │   │   ├── ListaDibujada.js
    │   │   └── OrdenCargaLista.js
    │   ├── datos/
    │   │   ├── pedidosEjemplo.js
    │   │   └── rutaEjemplo.js
    │   ├── estructuras/
    │   │   ├── Nodo.js
    │   │   └── ListaEnlazada.js
    │   ├── pruebas/
    │   │   ├── casosArchivos.js
    │   │   └── casosLista.js
    │   ├── screens/
    │   │   ├── Ruta.js
    │   │   ├── OrdenCarga.js
    │   │   ├── Archivos.js
    │   │   └── Pruebas.js
    │   ├── utils/
    │   │   ├── archivos.js
    │   │   └── parsearRuta.js
    │   └── tema.js
    ├── App.js
    ├── app.json
    ├── EXPERIMENTO_BIG_O.md
    ├── package.json
    └── README.md

---

## 9. Instalación y ejecución

1. Clonar el repositorio:
   `git clone https://github.com/noel-fr/RutaFresca.git`
2. Acceder al módulo:
   `cd RutaFresca/rol3_app_negocio`
3. Instalar dependencias:
   `npm install`
4. Iniciar la aplicación:
   `npx expo start`

---

## 10. Pruebas y experimento Big O

- **Pruebas unitarias:** 44 de 44 pruebas aprobadas (cubriendo lista vacía, un solo elemento, valor inexistente, casos normales, métodos recursivos, volumen de 500 nodos y parseo/exportación de archivos).
- **Complejidad temporal:** Validada con `n = 1,000`, `n = 10,000` y `n = 100,000` nodos, confirmando complejidad O(1) en `agregarAlInicio()` y `agregarAlFinal()`, y complejidad O(n) en `buscar()`, `eliminar()`, `mostrar()`, `contarRecursivo()` y `mostrarAlReves()`.

---

## 11. Documentación y evidencias

- [Informe técnico individual – Rol 3](./docs/INFORME_TECNICO_AVANCE3.md)
- [Experimento Big O](./EXPERIMENTO_BIG_O.md)
- [Evidencias de funcionamiento (Avance 3)](./evidencias/avance3/)
- [Evidencias Big O](./evidencias/big_o/)

---

## 12. Autor

**Jorge Alejandro Paz Arita**  
Estudiante de Ingeniería en Informática.  
CEUTEC – Estructuras de Datos.  
Grupo 2 – RutaFresca.  
Responsable del Rol 3 – App del negocio y planificador de ruta.
