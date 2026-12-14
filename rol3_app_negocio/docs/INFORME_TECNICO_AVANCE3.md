# Informe técnico individual – Rol 3

## RutaFresca – App del negocio y planificador de ruta

## 1. Información general

- **Proyecto:** RutaFresca
- **Grupo:** 2
- **Rol:** 3 – App del negocio y planificador de ruta (`rol3_app_negocio`)
- **Responsable:** Jorge Alejandro Paz Arita
- **Asignatura:** Estructuras de Datos
- **Universidad:** CEUTEC
- **Tecnologías:** React Native, Expo y JavaScript
- **Entrega:** Avance 3

---

## 2. Introducción

El presente informe describe el desarrollo del módulo correspondiente al Rol 3 del proyecto RutaFresca, una aplicación móvil orientada al personal de operaciones de la distribuidora para planificar las rutas diarias de reparto y calcular automáticamente el orden inverso de carga de los camiones.

El módulo fue desarrollado utilizando React Native, Expo y JavaScript, aplicando los conceptos fundamentales de memoria dinámica y recursividad de la asignatura de Estructuras de Datos.

Se implementaron desde cero las clases `Nodo` y `ListaEnlazada` utilizando atributos privados (`#`), referencias a `cabeza` y `cola`, y algoritmos recursivos (`contarRecursivo` y `mostrarAlReves`) para transformar el orden de entrega en el plan exacto de carga física del camión.

---

## 3. Objetivos

### 3.1. Objetivo general

Desarrollar una aplicación móvil funcional para el personal del negocio que permita planificar la ruta diaria de entregas mediante una lista simplemente enlazada y generar de forma recursiva el orden inverso de carga del camión.

### 3.2. Objetivos específicos

- Implementar las clases `Nodo` y `ListaEnlazada` desde cero con encapsulamiento estricto (`#`).
- Mantener punteros directos a `#cabeza` y `#cola` para optimizar las inserciones en los extremos.
- Implementar operaciones de inserción relativa (`insertarDespuesDe`), búsqueda (`buscar`) y eliminación (`eliminar`) sobre la ruta en curso.
- Desarrollar los métodos recursivos `contarRecursivo()` y `mostrarAlReves()` para calcular la carga total y el orden inverso de estiba.
- Dibujar gráficamente en pantalla los nodos enlazados y la pila de llamadas recursivas.
- Importar el archivo `pedidos_despachados.txt` generado por bodega (Rol 1) y exportar `ruta.txt` y `orden_carga.txt` para carga (Rol 2) y reparto (Rol 4).
- Validar la estructura mediante una batería de 44 pruebas unitarias y de casos límite.
- Analizar experimentalmente la complejidad temporal (O(1) y O(n)) de las operaciones implementadas.

---

## 4. Tecnologías utilizadas

| Tecnología | Propósito |
|---|---|
| JavaScript (ES2022+) | Lenguaje principal de programación y soporte nativo de campos privados (`#`). |
| React Native | Desarrollo de la interfaz móvil multiplataforma. |
| Expo | Entorno de ejecución, emulación y pruebas en dispositivo físico. |
| React Hooks (`useState`) | Gestión del estado reactivo de la ruta y sincronización visual de los nodos. |
| Visual Studio Code | Editor de código fuente. |
| Git y GitHub | Control de versiones y colaboración en el repositorio del equipo. |

---

## 5. Estructuras de datos implementadas

### 5.1. Clase `Nodo`

La clase `Nodo` representa la unidad básica de almacenamiento dinámico de la ruta. Cada nodo encapsula la información de una parada (pedido, tienda, zona y cantidad de cajas) junto con la referencia al siguiente nodo.

#### Atributos privados

- `#dato`: almacena el objeto con los datos de la parada o valor de prueba.
- `#siguiente`: almacena la referencia en memoria hacia el nodo sucesor (o `null` si es el último).

#### Representación

    ┌───────────────────────┬─────────────┐
    │  Dato (Parada/Pedido) │  Siguiente  │
    └───────────────────────┴──────┬──────┘
                                   │
                                   ▼
                              Otro nodo

---

### 5.2. Clase `ListaEnlazada`

La clase `ListaEnlazada` gestiona la secuencia ordenada de tiendas que visitará el camión durante el día. Al contar con referencias directas tanto al inicio como al final, evita recorridos innecesarios al agregar paradas al cierre de la ruta.

#### Atributos privados

- `#cabeza`: referencia al primer nodo de la lista (primera parada de la ruta).
- `#cola`: referencia al último nodo de la lista (última parada de la ruta).
- `#tamano`: contador entero de nodos almacenados.

#### Operaciones implementadas

| Operación | Descripción | Complejidad temporal |
|---|---|---|
| `agregarAlInicio(x)` | Inserta una parada al inicio de la ruta y actualiza `#cabeza`. | O(1) |
| `agregarAlFinal(x)` | Inserta una parada al final de la ruta usando `#cola`. | O(1) |
| `insertarDespuesDe(ref, x)` | Busca el nodo `ref` e inserta la nueva parada inmediatamente después. | O(n) |
| `buscar(x)` | Recorre la lista hasta encontrar el nodo que coincide con `x`. | O(n) |
| `eliminar(x)` | Desenlaza el nodo coincidente y reconecta los punteros (actualizando `#cabeza` o `#cola` si aplica). | O(n) |
| `estaVacia()` | Verifica si `#cabeza === null`. | O(1) |
| `tamano()` | Retorna el valor de `#tamano`. | O(1) |
| `mostrar()` | Recorre secuencialmente todos los nodos desde `#cabeza` hasta `null`. | O(n) |
| `contarRecursivo()` | Suma recursivamente las cajas (o nodos) desde `#cabeza` hasta el caso base `null`. | O(n) |
| `mostrarAlReves()` | Recorre recursivamente hasta el final y construye el arreglo al retornar de la pila de llamadas. | O(n) |

#### Aplicación en la planificación e inserción en ruta

    Cabeza                                              Cola
      |                                                  |
      v                                                  v
    [P001: Esperanza] --> [P002: El Ahorro] --> [P004: Los Pinos] --> null

Al ejecutar `insertarDespuesDe("P001", P009)`:

    Cabeza                                                                Cola
      |                                                                    |
      v                                                                    v
    [P001: Esperanza] --> [P009: Zapotal] --> [P002: El Ahorro] --> [P004: Los Pinos] --> null

#### Aplicación recursiva para el orden de carga (`mostrarAlReves`)

Dado que el camión se comporta físicamente como una pila (LIFO), la última tienda de la ruta debe cargarse primero al fondo de la palangana. El método recursivo `mostrarAlReves(nodo)` avanza hasta `null` y agrega cada parada al regresar de la recursión:

    Llamadas recursivas:
    mostrarAlReves(P001) -> mostrarAlReves(P002) -> ... -> mostrarAlReves(P008) -> mostrarAlReves(null) [Caso base]

    Retorno (Orden de carga generado):
    [P008 (Parada 8)] -> [P005 (Parada 7)] -> ... -> [P002 (Parada 2)] -> [P001 (Parada 1)]

---

## 6. Arquitectura y organización del código

El proyecto está estructurado separando las estructuras de datos puras, las utilidades de parseo de archivos, los componentes visuales y las pantallas de negocio y pruebas:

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

### 6.1. Responsabilidad de las carpetas

| Carpeta | Responsabilidad |
|---|---|
| `estructuras/` | Implementación pura desde cero de `Nodo` y `ListaEnlazada` con campos privados (`#`). |
| `screens/` | Pantallas principales: planificación de ruta, traza recursiva de carga, intercambio de archivos y pruebas. |
| `components/` | Renderizado gráfico de nodos enlazados con flechas (`ListaDibujada`) y listas de carga. |
| `utils/` | Parseo de líneas (`split("\n")`) y columnas (`split("\|")`), validaciones y generación de `.txt`. |
| `pruebas/` | Batería automatizada de 44 pruebas unitarias de estructura y archivos. |
| `datos/` | Datos iniciales precargados para pruebas locales sin conexión. |
| `evidencias/` | Capturas de pantalla del funcionamiento (Avance 3) y del experimento Big O. |

---

## 7. Funcionalidades de negocio

### 7.1. Planificador de Ruta (`Ruta.js`)

Permite visualizar la ruta del día como una cadena gráfica de tarjetas conectadas mediante flechas (`->`), identificando explícitamente el nodo `cabeza`, el total de paradas y la suma total de cajas obtenida mediante `contarRecursivo()`. Desde esta pantalla el operador puede:

- Agregar nuevas paradas al inicio o al final.
- Insertar una parada de emergencia inmediatamente después de una tienda específica (`insertarDespuesDe`), resaltando visualmente el nodo recién creado.
- Eliminar paradas cerradas o canceladas (`eliminar`), reconectando automáticamente los punteros y actualizando `#cabeza` o `#cola` si corresponde.

### 7.2. Visualizador Recursivo de Carga (`OrdenCarga.js`)

Muestra paso a paso la ejecución de `mostrarAlReves()`, permitiendo navegar por cada nivel de la pila de llamadas recursivas hasta alcanzar el caso base `mostrarAlReves(null)` y observar cómo se construye el orden inverso de carga del camión.

### 7.3. Intercambio de Archivos (`Archivos.js`)

Gestiona la comunicación entre módulos mediante texto plano delimitado por barra vertical (`|`):

- **Importación (`pedidos_despachados.txt`):** Lee los pedidos aprobados por bodega (Rol 1) y los agrupa automáticamente según el orden de zonas configurado (`Norte, Este, Sur, Oeste`).
- **Exportación (`ruta.txt`):** Genera el itinerario ordenado para la app del repartidor y tendero (Rol 4).
- **Exportación (`orden_carga.txt`):** Genera el desglose caja por caja en orden inverso para que el operador de carga (Rol 2) estibe el camión correctamente.

---

## 8. Comunicación mediante archivos de intercambio

| Archivo | Dirección | Módulo relacionado | Formato de columnas |
|---|---|---|---|
| `pedidos_despachados.txt` | Entrada (Lee) | Rol 1 – Bodega de pedidos | `# id_pedido\|tienda\|zona\|cantidad_cajas` |
| `ruta.txt` | Salida (Escribe) | Rol 4 – App repartidor y tendero | `# orden_parada\|id_pedido\|tienda\|zona\|cantidad_cajas` |
| `orden_carga.txt` | Salida (Escribe) | Rol 2 – Carga del camión | `# orden_carga\|id_caja\|id_pedido\|tienda` |

### 8.1. Ejemplo de `ruta.txt` generado

    # orden_parada|id_pedido|tienda|zona|cantidad_cajas
    1|P001|Pulperia La Esperanza|Norte|3
    2|P002|Mini Super El Ahorro|Norte|2
    3|P004|Comercial Los Pinos|Este|2
    4|P007|Pulperia El Carmen|Este|1
    5|P003|Pulperia San Jose|Sur|4
    6|P006|Mini Super La Familia|Sur|2
    7|P005|Pulperia Mi Bendicion|Oeste|3
    8|P008|Comercial El Progreso|Oeste|3

### 8.2. Validaciones implementadas

- Ignorado automático de líneas vacías y encabezados que inician con `#`.
- Compatibilidad con saltos de línea de Windows (`\r\n`) y Unix (`\n`).
- Descarte de registros con columnas incompletas o cantidades de cajas no numéricas/menores o iguales a cero.
- Exportación limpia con solo la línea de encabezado cuando la ruta está vacía.

---

## 9. Pruebas de casos límite (`Pruebas.js`)

Se implementó una pantalla dedicada de pruebas automatizadas que compara la **salida esperada** frente a la **salida obtenida** en **44 casos de prueba**:

### 9.1. Casos evaluados

- **Lista vacía:** `estaVacia()`, `tamano()`, `mostrar()`, `buscar()`, `eliminar()`, `insertarDespuesDe()`, `contarRecursivo()` y `mostrarAlReves()` sin nodos.
- **Un solo elemento:** Inserción y eliminación del único nodo verificando que `#cabeza` y `#cola` regresen a `null` y permitan reinsertar después.
- **Valor que no existe:** Verificación de que `buscar()` retorne `null` y que `eliminar()` e `insertarDespuesDe()` retornen `false` sin alterar la lista.
- **Casos normales:** Inserciones y eliminaciones al inicio, en medio y al final verificando la integridad de `#cola`.
- **Métodos recursivos:** Validación de suma de cajas con `contarRecursivo()` y verificación de que `mostrarAlReves()` invierta el resultado sin mutar la lista original.
- **Lista "llena" (volumen):** Inserción y conteo recursivo sobre 500 nodos dinámicos.
- **Parseo y exportación de archivos:** Validación de importación, agrupación por zonas y formato de salida.

### 9.2. Resumen de resultados

| Categoría de prueba | Pruebas ejecutadas | Aprobadas | Fallidas |
|---|---:|---:|---:|
| Lista vacía | 8 | 8 | 0 |
| Un solo elemento | 5 | 5 | 0 |
| Valor inexistente | 3 | 3 | 0 |
| Operaciones normales | 9 | 9 | 0 |
| Métodos recursivos y volumen (500 nodos) | 5 | 5 | 0 |
| Importación, agrupación y exportación | 14 | 14 | 0 |
| **Total** | **44** | **44** | **0** |

---

## 10. Experimento de complejidad Big O

### 10.1. Metodología

Se evaluó el rendimiento temporal de las operaciones principales de `ListaEnlazada` en JavaScript (Node.js / React Native) utilizando `performance.now()` sobre tres tamaños de entrada: **n = 1,000**, **n = 10,000** y **n = 100,000** nodos.

### 10.2. Resultados experimentales

Los tiempos promedio se expresan en milisegundos (`ms`):

| Operación | Complejidad teórica | n = 1,000 (ms) | n = 10,000 (ms) | n = 100,000 (ms) |
|---|---|---:|---:|---:|
| `agregarAlInicio()` | O(1) | 0.004400 | 0.003500 | 0.003600 |
| `agregarAlFinal()` | O(1) | 0.004400 | 0.003500 | 0.003600 |
| `buscar()` / `eliminar()` / `mostrar()` | O(n) | 0.071900 | 0.161000 | 3.320500 |

### 10.3. Análisis de complejidad O(1) vs. O(n)

- **Operaciones en tiempo constante O(1):** `agregarAlInicio()` y `agregarAlFinal()` mantienen un tiempo prácticamente invariable (~0.0035 a 0.0044 ms) incluso al crecer cien veces el tamaño de la lista, debido a que acceden directamente a `#cabeza` y `#cola` sin recorrer nodos intermedios.
- **Operaciones en tiempo lineal O(n):** `buscar()`, `eliminar()`, `mostrar()`, `insertarDespuesDe()`, `contarRecursivo()` y `mostrarAlReves()` incrementan su tiempo de ejecución de forma proporcional al tamaño `n` (pasando de 0.0719 ms con 1,000 nodos a 3.3205 ms con 100,000 nodos), ya que requieren avanzar secuencialmente mediante los punteros `#siguiente`.

### 10.4. Evidencias y gráfica de resultados

![Dashboard comparativo del experimento Big O](../evidencias/big_o/CAP_01.jpeg)

*Figura 1. Dashboard comparativo de tiempos de ejecución para operaciones O(1) y O(n) en `ListaEnlazada`.*

![Ejecución experimental en consola](../evidencias/big_o/CAP_02.jpeg)

*Figura 2. Salida de ejecución del experimento Big O mediante `performance.now()` en consola.*

Los detalles completos del experimento se encuentran documentados en [EXPERIMENTO_BIG_O.md](../EXPERIMENTO_BIG_O.md).

---

## 11. Evidencias de funcionamiento

### 11.1. Planificación de ruta y conteo recursivo

![Ruta del día con nodos dibujados](../evidencias/avance3/01_ruta_nodos_dibujados.jpeg)

*Figura 3. Visualización gráfica de los nodos enlazados de la ruta (8 paradas, 20 cajas).*

### 11.2. Inserción relativa (`insertarDespuesDe`)

![Inserción después de un nodo existente](../evidencias/avance3/02_insertar_despues_de.jpeg)

*Figura 4. Inserción del pedido P009 después de P001 con resaltado visual del nuevo nodo.*

### 11.3. Eliminación de parada (`eliminar`)

![Eliminación de parada de la ruta](../evidencias/avance3/03_eliminar_parada.jpeg)

*Figura 5. Eliminación de P009 y reconexión automática de los punteros de la lista.*

### 11.4. Traza recursiva del orden de carga (`mostrarAlReves`)

![Pila de llamadas recursivas](../evidencias/avance3/04_recursividad_orden_carga.jpeg)

*Figura 6. Ejecución paso a paso de `mostrarAlReves()` alcanzando el caso base `null`.*

### 11.5. Pruebas de casos límite: lista vacía y un solo elemento

![Pruebas de lista vacía](../evidencias/avance3/05_pruebas_lista_vacia.jpeg)

*Figura 7. Resultados esperado vs. obtenido para operaciones sobre una lista vacía.*

![Pruebas de un solo elemento](../evidencias/avance3/06_pruebas_un_elemento.jpeg)

*Figura 8. Validación de inserción y eliminación con un único nodo en la lista.*

### 11.6. Pruebas de casos límite: valor inexistente y casos normales

![Pruebas de valor inexistente](../evidencias/avance3/07_pruebas_no_existe.jpeg)

*Figura 9. Comportamiento controlado ante búsquedas y eliminaciones de elementos inexistentes.*

![Pruebas de casos normales](../evidencias/avance3/08_pruebas_normales.jpeg)

*Figura 10. Validación de inserciones y eliminaciones al inicio, medio y final.*

### 11.7. Pruebas de recursividad, volumen e intercambio de archivos

![Pruebas de recursividad y volumen](../evidencias/avance3/09_pruebas_recursivos_y_llena.jpeg)

*Figura 11. Ejecución de métodos recursivos y prueba de carga con 500 nodos.*

![Pruebas de importación de pedidos](../evidencias/avance3/10_pruebas_importar_pedidos.jpeg)

*Figura 12. Validación de parseo de líneas y agrupación geográfica por zonas.*

![Pruebas de exportación de archivos](../evidencias/avance3/11_pruebas_exportar_archivos.jpeg)

*Figura 13. Verificación del formato de salida con delimitador `|` para `ruta.txt` y `orden_carga.txt`.*

### 11.8. Pantalla de intercambio de archivos en operación

![Pantalla de importación y exportación](../evidencias/avance3/12_importacion.jpeg)

*Figura 14. Importación real desde bodega y generación de archivos para carga y reparto.*

---

## 12. Limitaciones y mejoras futuras

- **Persistencia local:** El intercambio entre módulos se realiza mediante archivos de texto plano sin base de datos remota, manteniendo los datos en memoria durante la sesión activa.
- **Mejoras futuras:** Integración con mapas y geolocalización en tiempo real para optimizar automáticamente el orden de visitas dentro de cada zona, y sincronización directa mediante API REST.

---

## 13. Conclusiones

El desarrollo del Rol 3 permitió aplicar de forma práctica las listas simplemente enlazadas y la recursividad para resolver un problema logístico real. El uso de punteros privados `#cabeza` y `#cola` garantizó inserciones en O(1), mientras que el método recursivo `mostrarAlReves()` tradujo de manera natural el itinerario de entregas en el orden inverso requerido para cargar el camión sin retrabajos.

---

## 14. Repositorio del proyecto

- **Repositorio:** https://github.com/noel-fr/RutaFresca
- **Módulo:** `rol3_app_negocio/`
