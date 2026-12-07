// Datos de ejemplo del planificador de ruta.
const rutaEjemplo = `# orden_parada|id_pedido|tienda|zona|cantidad_cajas
1|P001|Pulperia La Esperanza|Norte|3
2|P002|Mini Super El Ahorro|Norte|2
3|P004|Comercial Los Pinos|Este|2
4|P007|Pulperia El Carmen|Este|1
5|P003|Pulperia San Jose|Sur|4
6|P006|Mini Super La Familia|Sur|2
7|P005|Pulperia Mi Bendicion|Oeste|3
8|P008|Comercial El Progreso|Oeste|3`;


// Convierte el texto de la ruta en objetos JavaScript.
export function procesarRuta(texto) {

    const paradas = [];
    const lineas = texto.split("\n");

    for (let i = 0; i < lineas.length; i++) {

        const linea = lineas[i].trim();

        // Ignora encabezados y líneas vacías.
        if (linea.startsWith("#") || linea === "") {
            continue;
        }

        const columnas = linea.split("|");

        const parada = {
            orden: Number(columnas[0]),
            idPedido: columnas[1],
            tienda: columnas[2],
            zona: columnas[3],
            cantidadCajas: Number(columnas[4]),
        };

        paradas.push(parada);
    }

    return paradas;
}

export default rutaEjemplo;