# Rol 2 – Carga del camión

Módulo C++ de RutaFresca. Lee el orden de cajas producido por el Rol 3 y genera el archivo de entregas para el Rol 4.

## Compilar desde la raíz del repositorio

```bash
g++ -std=c++17 -Wall -Wextra -pedantic rol2_cpp_pila/main.cpp -o rol2_cpp_pila/rutafresca_rol2
```

## Ejecutar

Pila estática (predeterminada), archivo de ejemplo y salida acordada:

```bash
./rol2_cpp_pila/rutafresca_rol2
```

Pila enlazada:

```bash
./rol2_cpp_pila/rutafresca_rol2 datos/ejemplo/orden_carga.txt datos/entregas.txt enlazada datos/ejemplo/pedidos_despachados.txt
```

Argumentos: `[archivo_orden] [archivo_salida] [estatica|enlazada] [archivo_pedidos_despachados]`. El último archivo valida que cada caja corresponda a un pedido y tienda registrados por el Rol 1.

## Ejecutar pruebas

```bash
g++ -std=c++17 -Wall -Wextra -pedantic rol2_cpp_pila/Prueba.cpp -o rol2_cpp_pila/pruebas_rol2
./rol2_cpp_pila/pruebas_rol2
```

Resultado verificado durante el Avance 3: **33 de 33 pruebas correctas**. Evidencias en `evidencias/` e informe en `docs/informe_rol2.md`.
