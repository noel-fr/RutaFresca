
import ColaEnlazada from "../estructuras/ColaEnlazada";

// Crea una bandeja independiente por cada pedido.
export function crearBandejas(ruta) {

    const bandejas = new Map();

    for (const pedido of ruta) {

        bandejas.set(pedido.idPedido, {
            cola: new ColaEnlazada(),
            enviados: new Set(),
            ultimoAviso: null,
        });
    }

    return bandejas;
}

// Agrega un aviso únicamente si no se ha generado antes.
function agregarAviso(bandejas, idPedido, mensaje) {

    const bandeja = bandejas.get(idPedido);

    if (!bandeja) {
        return;
    }

    if (!bandeja.enviados.has(mensaje)) {

        bandeja.cola.enqueue(mensaje);

        bandeja.enviados.add(mensaje);
    }
}

// Genera avisos según el avance de la ruta.
export function generarAvisos(
    bandejas,
    pendientes,
    completadas
) {

    // Revisa las paradas pendientes.
    for (let i = 0; i < pendientes.length; i++) {

        const pedido = pendientes[i];

        agregarAviso(
            bandejas,
            pedido.idPedido,
            "Tu pedido salió"
        );

        if (i === 2) {
            agregarAviso(
                bandejas,
                pedido.idPedido,
                "El camión va a dos paradas"
            );
        }
    }

    // Revisa los pedidos entregados.
    for (const pedido of completadas) {

        agregarAviso(
            bandejas,
            pedido.idPedido,
            "Tu pedido salió"
        );

        agregarAviso(
            bandejas,
            pedido.idPedido,
            "Entregado"
        );
    }
}
