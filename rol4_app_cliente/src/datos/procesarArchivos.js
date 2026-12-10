
// Separa los registros de un archivo de texto.
function leerRegistros(texto, cantidadColumnas) {

    const registros = [];
    const lineas = texto.split("\n");

    for (let i = 0; i < lineas.length; i++) {

        const linea = lineas[i].trim();

        // Ignora encabezados y líneas vacías.
        if (linea === "" || linea.startsWith("#")) {
            continue;
        }

        const columnas = linea.split("|").map(
            columna => columna.trim()
        );

        // Valida la cantidad de columnas.
        if (columnas.length !== cantidadColumnas) {
            throw new Error(
                `Formato incorrecto en la línea ${i + 1}`
            );
        }

        registros.push(columnas);
    }

    return registros;
}


// Convierte los registros de la ruta en objetos.
export function procesarRuta(texto) {

    const registros = leerRegistros(texto, 5);

    return registros.map(columnas => {

        const orden = Number(columnas[0]);
        const cantidadCajas = Number(columnas[4]);

        // Valida los valores numéricos.
        if (
            !Number.isInteger(orden) ||
            orden <= 0 ||
            !Number.isInteger(cantidadCajas) ||
            cantidadCajas <= 0
        ) {
            throw new Error(
                "La ruta contiene valores incorrectos"
            );
        }

        return {
            orden: orden,
            idPedido: columnas[1],
            tienda: columnas[2],
            zona: columnas[3],
            cantidadCajas: cantidadCajas,
        };
    }).sort((a, b) => a.orden - b.orden);
}

// Convierte los registros de entregas en objetos.
export function procesarEntregas(texto) {

    const registros = leerRegistros(texto, 5);

    return registros.map(columnas => ({
        idPedido: columnas[0],
        idCaja: columnas[1],
        tienda: columnas[2],
        estado: columnas[3],
        horaEntrega: columnas[4],
    }));
}


// Clasifica los pedidos según sus cajas entregadas.
export function prepararImportacion(textoRuta, textoEntregas) {

    const ruta = procesarRuta(textoRuta);
    const registros = procesarEntregas(textoEntregas);

    if (ruta.length === 0) {
        throw new Error("La ruta no contiene paradas");
    }

    const pedidos = new Map();
    const ordenes = new Set();
    const cajasRegistradas = new Map();

    const pendientes = [];
    const completadas = [];

    // Registra los pedidos y valida que no estén duplicados.
    for (const parada of ruta) {

        if (
            !parada.idPedido ||
            !parada.tienda ||
            pedidos.has(parada.idPedido) ||
            ordenes.has(parada.orden)
        ) {
            throw new Error(
                "La ruta contiene datos vacíos o duplicados"
            );
        }

        pedidos.set(parada.idPedido, []);
        ordenes.add(parada.orden);
    }

    // Agrupa las cajas entregadas por pedido.
    for (const registro of registros) {

        if (registro.estado !== "Entregado") {
            continue;
        }

        if (!pedidos.has(registro.idPedido)) {
            throw new Error(
                `Pedido desconocido: ${registro.idPedido}`
            );
        }

        if (!registro.idCaja) {
            throw new Error("Existe una caja sin identificador");
        }

        // Evita contar dos veces la misma caja.
        if (cajasRegistradas.has(registro.idCaja)) {

            if (
                cajasRegistradas.get(registro.idCaja)
                !== registro.idPedido
            ) {
                throw new Error(
                    "Una caja pertenece a dos pedidos"
                );
            }

            continue;
        }

        cajasRegistradas.set(
            registro.idCaja,
            registro.idPedido
        );

        pedidos.get(registro.idPedido).push(registro);
    }

    // Determina cuáles paradas están completas.
    for (const parada of ruta) {

        const cajas = pedidos.get(parada.idPedido);

        if (cajas.length > parada.cantidadCajas) {
            throw new Error(
                `Exceso de cajas en ${parada.idPedido}`
            );
        }

        if (cajas.length === parada.cantidadCajas) {

            completadas.push({
                ...parada,
                estado: "Entregado",
                horaEntrega: cajas[cajas.length - 1].horaEntrega,
            });

        } else {

            pendientes.push({
                ...parada,
                cajasEntregadas: cajas.length,
            });
        }
    }

    return {
        ruta,
        pendientes,
        completadas,
        cajasEntregadas: [...pedidos.values()].flat(),
    };
}
