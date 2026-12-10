
// Obtiene el estado actualizado de un pedido.
export function obtenerSeguimiento(
    idPedido,
    ruta,
    paradas,
    entregas
) {

    // Busca el pedido en la ruta original.
    const pedido = ruta.find(
        p => p.idPedido === idPedido
    );

    if (!pedido) {
        return null;
    }

    // Comprueba si el pedido ya fue entregado.
    const entrega = entregas.find(
        e => e.idPedido === idPedido
    );

    if (entrega) {
        return {
            ...pedido,
            estado: "Entregado",
            cajasEntregadas: pedido.cantidadCajas,
            paradasRestantes: 0,
            horaEntrega: entrega.horaEntrega,
        };
    }

    // Busca su posición entre las paradas pendientes.
    const indice = paradas.findIndex(
        p => p.idPedido === idPedido
    );

    if (indice === -1) {
        return null;
    }

    const parada = paradas[indice];

    const cajasEntregadas =
        parada.cajasEntregadas ?? 0;

    return {
        ...pedido,
        estado: cajasEntregadas > 0
            ? "Entrega parcial"
            : "Pendiente de entrega",
        cajasEntregadas: cajasEntregadas,
        paradasRestantes: indice,
        horaEntrega: null,
    };
}
