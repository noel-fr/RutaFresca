import { ListaEnlazada } from "../estructuras/ListaEnlazada";

export const ENCABEZADO_RUTA = "# orden_parada|id_pedido|tienda|zona|cantidad_cajas";
export const ENCABEZADO_ORDEN_CARGA = "# orden_carga|id_caja|id_pedido|tienda";

// IMPORTAR: convierte el texto de pedidos_despachados.txt (lo escribe el Rol 1)
// en un arreglo de pedidos.
// Columnas: id_pedido|tienda|zona|cantidad_cajas
export function parsearPedidos(texto) {
  const pedidos = [];
  for (const linea of texto.split("\n")) {
    const limpia = linea.trim(); // quita también el \r de Windows
    if (limpia === "" || limpia.startsWith("#")) continue;

    const c = limpia.split("|");
    if (c.length < 4) continue; // línea incompleta

    const cajas = Number(c[3]);
    if (!Number.isInteger(cajas) || cajas <= 0) continue; // cajas inválidas

    pedidos.push({
      idPedido: c[0].trim(),
      tienda: c[1].trim(),
      zona: c[2].trim(),
      cantidadCajas: cajas,
    });
  }
  return pedidos;
}

// ARMAR LA RUTA: crea una ListaEnlazada con una parada por pedido, agrupando
// las paradas por zona en el orden que indique 'ordenZonas'.
// Las zonas que no estén en 'ordenZonas' quedan al final, en el orden en que aparecen.
export function armarRutaPorZonas(pedidos, ordenZonas) {
  const norm = (s) => s.trim().toLowerCase();

  const zonas = ordenZonas.map((z) => z.trim()).filter((z) => z !== "");
  for (const p of pedidos) {
    if (!zonas.some((z) => norm(z) === norm(p.zona))) zonas.push(p.zona);
  }

  const lista = new ListaEnlazada();
  for (const zona of zonas) {
    for (const p of pedidos) {
      if (norm(p.zona) === norm(zona)) {
        lista.agregarAlFinal({
          ordenParada: lista.tamano() + 1,
          idPedido: p.idPedido,
          tienda: p.tienda,
          zona: p.zona,
          cantidadCajas: p.cantidadCajas,
        });
      }
    }
  }
  return lista;
}

// EXPORTAR ruta.txt (lo lee el Rol 4).
// Columnas: orden_parada|id_pedido|tienda|zona|cantidad_cajas
// El orden_parada se numera de nuevo según la posición actual en la lista.
export function exportarRuta(lista) {
  const lineas = [ENCABEZADO_RUTA];
  lista.mostrar().forEach((p, i) => {
    lineas.push([i + 1, p.idPedido, p.tienda, p.zona, p.cantidadCajas].join("|"));
  });
  return lineas.join("\n");
}

// EXPORTAR orden_carga.txt (lo lee el Rol 2).
// Columnas: orden_carga|id_caja|id_pedido|tienda
// Una línea por caja. Se recorre la ruta al revés (mostrarAlReves, recursivo):
// la última parada se carga primero. Las cajas se numeran C001, C002... en el
// orden en que se cargan.
export function exportarOrdenCarga(lista) {
  const lineas = [ENCABEZADO_ORDEN_CARGA];
  let n = 0;
  for (const p of lista.mostrarAlReves()) {
    for (let k = 0; k < p.cantidadCajas; k++) {
      n++;
      lineas.push([n, "C" + String(n).padStart(3, "0"), p.idPedido, p.tienda].join("|"));
    }
  }
  return lineas.join("\n");
}