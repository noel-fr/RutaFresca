import { ListaEnlazada } from "../estructuras/ListaEnlazada";

// Convierte el texto de ruta.txt en un arreglo de paradas.
// Formato: un registro por línea, columnas separadas por |, la línea del
// encabezado empieza con #.
// Columnas: orden_parada|id_pedido|tienda|zona|cantidad_cajas
export function parsearRuta(texto) {
  const paradas = [];
  const lineas = texto.split("\n");

  for (const linea of lineas) {
    const limpia = linea.trim();
    if (limpia === "" || limpia.startsWith("#")) continue;

    const c = limpia.split("|");
    if (c.length < 5) continue; // línea incompleta

    paradas.push({
      ordenParada: Number(c[0]),
      idPedido: c[1].trim(),
      tienda: c[2].trim(),
      zona: c[3].trim(),
      cantidadCajas: Number(c[4]),
    });
  }
  return paradas;
}

// Arma una ListaEnlazada con las paradas del texto, en el mismo orden.
export function construirLista(texto) {
  const lista = new ListaEnlazada();
  for (const parada of parsearRuta(texto)) {
    lista.agregarAlFinal(parada);
  }
  return lista;
}
