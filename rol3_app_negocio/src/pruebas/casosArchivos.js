import { ListaEnlazada } from "../estructuras/ListaEnlazada";
import { construirLista } from "../utils/parsearRuta";
import { parsearPedidos, armarRutaPorZonas, exportarRuta, exportarOrdenCarga } from "../utils/archivos";
import { PEDIDOS_EJEMPLO } from "../datos/pedidosEjemplo";
import { RUTA_EJEMPLO } from "../datos/rutaEjemplo";

const ZONAS = ["Norte", "Este", "Sur", "Oeste"];

// Copia de datos/ejemplo/orden_carga.txt
const ORDEN_CARGA_EJEMPLO = `# orden_carga|id_caja|id_pedido|tienda
1|C001|P008|Comercial El Progreso
2|C002|P008|Comercial El Progreso
3|C003|P008|Comercial El Progreso
4|C004|P005|Pulperia Mi Bendicion
5|C005|P005|Pulperia Mi Bendicion
6|C006|P005|Pulperia Mi Bendicion
7|C007|P006|Mini Super La Familia
8|C008|P006|Mini Super La Familia
9|C009|P003|Pulperia San Jose
10|C010|P003|Pulperia San Jose
11|C011|P003|Pulperia San Jose
12|C012|P003|Pulperia San Jose
13|C013|P007|Pulperia El Carmen
14|C014|P004|Comercial Los Pinos
15|C015|P004|Comercial Los Pinos
16|C016|P002|Mini Super El Ahorro
17|C017|P002|Mini Super El Ahorro
18|C018|P001|Pulperia La Esperanza
19|C019|P001|Pulperia La Esperanza
20|C020|P001|Pulperia La Esperanza`;

const rutaDePedidos = () => armarRutaPorZonas(parsearPedidos(PEDIDOS_EJEMPLO), ZONAS);

const CASOS = [
  // ----- Importar pedidos_despachados.txt -----
  { grupo: "Importar pedidos", nombre: "parsea los 8 registros del archivo de ejemplo", esperado: 8, correr: () => parsearPedidos(PEDIDOS_EJEMPLO).length },
  { grupo: "Importar pedidos", nombre: "texto con saltos de línea de Windows (\\r\\n)", esperado: [1, 2], correr: () => { const p = parsearPedidos("# h\r\nP1|Tienda|Norte|2\r\n"); return [p.length, p[0].cantidadCajas]; } },
  { grupo: "Importar pedidos", nombre: "texto vacío", esperado: 0, correr: () => parsearPedidos("").length },
  { grupo: "Importar pedidos", nombre: "línea incompleta se ignora", esperado: 1, correr: () => parsearPedidos("P1|Tienda\nP2|T2|Sur|3\n").length },
  { grupo: "Importar pedidos", nombre: "cajas inválidas se ignoran", esperado: 0, correr: () => parsearPedidos("P1|Tienda|Norte|abc").length },

  // ----- Armar la ruta -----
  { grupo: "Armar ruta", nombre: "agrupa por zona: Norte, Este, Sur, Oeste", esperado: ["P001", "P002", "P004", "P007", "P003", "P006", "P005", "P008"], correr: () => rutaDePedidos().mostrar().map((p) => p.idPedido) },
  { grupo: "Armar ruta", nombre: "una zona fuera de la lista queda al final", esperado: ["P3", "P1", "P2"], correr: () => armarRutaPorZonas(parsearPedidos("P1|T1|Norte|1\nP2|T2|Centro|1\nP3|T3|Sur|1"), ["Sur", "Norte"]).mostrar().map((p) => p.idPedido) },
  { grupo: "Armar ruta", nombre: "contarRecursivo() = 20 cajas", esperado: 20, correr: () => rutaDePedidos().contarRecursivo() },

  // ----- Exportar -----
  { grupo: "Exportar", nombre: "ruta.txt exportado = datos/ejemplo/ruta.txt", esperado: true, correr: () => exportarRuta(rutaDePedidos()) === RUTA_EJEMPLO },
  { grupo: "Exportar", nombre: "orden_carga.txt exportado = datos/ejemplo/orden_carga.txt", esperado: true, correr: () => exportarOrdenCarga(rutaDePedidos()) === ORDEN_CARGA_EJEMPLO },
  { grupo: "Exportar", nombre: "ruta vacía: ruta.txt solo trae el encabezado", esperado: "# orden_parada|id_pedido|tienda|zona|cantidad_cajas", correr: () => exportarRuta(new ListaEnlazada()) },
  { grupo: "Exportar", nombre: "ruta vacía: orden_carga.txt solo trae el encabezado", esperado: "# orden_carga|id_caja|id_pedido|tienda", correr: () => exportarOrdenCarga(new ListaEnlazada()) },
  { grupo: "Exportar", nombre: "tras insertarDespuesDe, ruta.txt renumera las paradas", esperado: "3|P009|Tienda Nueva|Norte|2", correr: () => { const l = construirLista(RUTA_EJEMPLO); l.insertarDespuesDe("P002", { ordenParada: 9, idPedido: "P009", tienda: "Tienda Nueva", zona: "Norte", cantidadCajas: 2 }); return exportarRuta(l).split("\n")[3]; } },
  { grupo: "Exportar", nombre: "líneas de orden_carga.txt = cajas de la ruta", esperado: 20, correr: () => exportarOrdenCarga(rutaDePedidos()).split("\n").length - 1 },
];

// Ejecuta todos los casos y devuelve el resultado de cada uno.
export function ejecutarPruebasArchivos() {
  return CASOS.map((caso) => {
    let obtenido;
    try {
      obtenido = caso.correr();
    } catch (error) {
      obtenido = "ERROR: " + error.message;
    }
    const esperadoTexto = JSON.stringify(caso.esperado);
    const obtenidoTexto = JSON.stringify(obtenido);
    return {
      grupo: caso.grupo,
      nombre: caso.nombre,
      esperado: esperadoTexto,
      obtenido: obtenidoTexto === undefined ? "undefined" : obtenidoTexto,
      ok: esperadoTexto === obtenidoTexto,
    };
  });
}