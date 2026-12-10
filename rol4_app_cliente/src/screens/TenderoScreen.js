
import {
    View,
    Text,
    StyleSheet,
} from "react-native";

import MenuScreen from "../componentes/MenuScreen";
import { colores } from "../tema/colores";

export default function TenderoScreen({
    navegar,
    pedidoSeleccionado,
    cantidadAvisos,
}) {

    const opciones = [
        {
            simbolo: "P",
            titulo: "Mi pedido",
            descripcion: "Consulta el estado de tu entrega",
            destino: "Pedido",
        },
        {
            simbolo: "A",
            titulo: "Mis avisos",
            descripcion: `${cantidadAvisos} avisos pendientes`,
            destino: "Avisos",
        },
    ];

    return (
        <MenuScreen
            etiqueta="MODO TENDERO"
            titulo="Mi negocio"
            subtitulo="Mantente informado sobre tus pedidos"
            opciones={opciones}
            navegar={navegar}
        >
            <View style={styles.tarjeta}>

                <Text style={styles.etiqueta}>
                    Pedido seleccionado
                </Text>

                <Text style={styles.pedido}>
                    {pedidoSeleccionado ?? "Sin pedido"}
                </Text>

                <Text style={styles.descripcion}>
                    {pedidoSeleccionado
                        ? "Consulta el seguimiento de tu entrega."
                        : "Importa una ruta para comenzar."}
                </Text>

            </View>
        </MenuScreen>
    );
}

const styles = StyleSheet.create({
    tarjeta: {
        backgroundColor: colores.blanco,
        borderRadius: 14,
        padding: 20,
        gap: 8,
    },
    etiqueta: {
        color: colores.textoSecundario,
        fontSize: 13,
    },
    pedido: {
        color: colores.primario,
        fontSize: 26,
        fontWeight: "bold",
    },
    descripcion: {
        color: colores.textoSecundario,
        fontSize: 14,
    },
});
