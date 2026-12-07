
import { View, Text, Button, ScrollView, StyleSheet,} from "react-native";

export default function ParadasScreen({
    paradas,
    cantidad,
    siguienteParada,
    marcarEntregado,
}) {
    return (
        <ScrollView style={styles.container}>

            <Text style={styles.titulo}>
                Paradas pendientes
            </Text>

            <Text style={styles.subtitulo}>
                Pendientes: {cantidad}
            </Text>

            {/* Primera parada de la cola */}
            {siguienteParada !== null ? (
                <View style={styles.destacada}>

                    <Text style={styles.subtitulo}>
                        Siguiente parada
                    </Text>

                    <Text style={styles.negrita}>
                        {siguienteParada.tienda}
                    </Text>

                    <Text>
                        Pedido: {siguienteParada.idPedido}
                    </Text>

                    <Text>
                        Zona: {siguienteParada.zona}
                    </Text>

                    <Text>
                        Cajas: {siguienteParada.cantidadCajas}
                    </Text>

                    <Button
                        title="Marcar entregado"
                        onPress={marcarEntregado}
                        color="#166534"
                    />

                </View>
            ) : (
                <View style={styles.destacada}>
                    <Text style={styles.negrita}>
                        Ruta completada
                    </Text>

                    <Text>
                        No hay paradas pendientes.
                    </Text>
                </View>
            )}

            <Text style={styles.subtitulo}>
                Orden de las paradas
            </Text>

            {/* Visualización de la cola */}
            {paradas.map((parada, indice) => (
                <View
                    key={parada.idPedido}
                    style={styles.tarjeta}
                >
                    <Text style={styles.negrita}>
                        {parada.orden}. {parada.tienda}
                    </Text>

                    <Text>
                        Pedido: {parada.idPedido}
                    </Text>

                    <Text>
                        Cajas: {parada.cantidadCajas}
                    </Text>

                    {indice === 0 && (
                        <Text style={styles.frente}>
                            Frente de la cola
                        </Text>
                    )}
                </View>
            ))}

        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#FFFFFF",
    },
    titulo: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 15,
    },
    resumen: {
        fontSize: 16,
        marginBottom: 15,
    },
    tarjeta: {
        backgroundColor: "#DCFCE7",
        padding: 15,
        borderRadius: 8,
        marginBottom: 10,
        gap: 5,
    },
    negrita: {
        fontWeight: "bold",
    },
    estado: {
        color: "#166534",
        fontWeight: "bold",
    },
});