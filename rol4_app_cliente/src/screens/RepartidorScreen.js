
import {
    View,
    Text,
    StyleSheet,
} from "react-native";

import MenuScreen from "../componentes/MenuScreen";
import { colores } from "../tema/colores";

export default function RepartidorScreen({
    navegar,
    pendientes,
    completadas,
}) {

    const total = pendientes + completadas;

    // Evita dividir entre cero cuando no hay ruta.
    const progreso = total > 0
        ? Math.round(completadas / total * 100)
        : 0;

    const opciones = [
        {
            simbolo: "P",
            titulo: "Paradas pendientes",
            descripcion: "Consulta la siguiente entrega",
            destino: "Paradas",
        },
        {
            simbolo: "E",
            titulo: "Entregas realizadas",
            descripcion: "Consulta tu historial",
            destino: "Entregas",
        },
    ];

    return (
        <MenuScreen
            etiqueta="MODO REPARTIDOR"
            titulo="Mi ruta"
            subtitulo="Gestiona y completa tus entregas"
            opciones={opciones}
            navegar={navegar}
        >
            <View style={styles.fila}>

                <View style={styles.tarjeta}>
                    <Text style={styles.numero}>
                        {pendientes}
                    </Text>

                    <Text style={styles.etiqueta}>
                        Pendientes
                    </Text>
                </View>

                <View style={styles.tarjeta}>
                    <Text style={styles.numero}>
                        {completadas}
                    </Text>

                    <Text style={styles.etiqueta}>
                        Entregadas
                    </Text>
                </View>

            </View>

            <View style={styles.progreso}>

                <Text style={styles.titulo}>
                    Progreso de la ruta: {progreso}%
                </Text>

                <View style={styles.fondoBarra}>
                    <View
                        style={[
                            styles.barra,
                            { width: `${progreso}%` }
                        ]}
                    />
                </View>

                <Text style={styles.etiqueta}>
                    {completadas} de {total} paradas
                    completadas
                </Text>

                {total === 0 && (
                    <Text style={styles.etiqueta}>
                        Primero debes importar una ruta.
                    </Text>
                )}

            </View>

        </MenuScreen>
    );
}

const styles = StyleSheet.create({
    fila: {
        flexDirection: "row",
        gap: 12,
    },
    tarjeta: {
        flex: 1,
        backgroundColor: colores.blanco,
        padding: 18,
        borderRadius: 14,
    },
    numero: {
        color: colores.secundario,
        fontSize: 32,
        fontWeight: "bold",
    },
    etiqueta: {
        color: colores.textoSecundario,
        fontSize: 14,
    },
    progreso: {
        backgroundColor: colores.blanco,
        padding: 16,
        borderRadius: 14,
        marginTop: 12,
        gap: 10,
    },
    titulo: {
        color: colores.texto,
        fontWeight: "bold",
    },
    fondoBarra: {
        backgroundColor: colores.borde,
        height: 10,
        borderRadius: 8,
        overflow: "hidden",
    },
    barra: {
        backgroundColor: colores.exito,
        height: 10,
        borderRadius: 8,
    },
});
