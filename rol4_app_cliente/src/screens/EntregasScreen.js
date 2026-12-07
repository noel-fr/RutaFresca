
import { View, Text, ScrollView, StyleSheet, } from "react-native";

export default function EntregasScreen({entregas}) {
    return (
        <ScrollView style={styles.container}>

            <Text style={styles.titulo}>
                Entregas realizadas
            </Text>

            <Text style={styles.resumen}>
                Total de entregas: {entregas.length}
            </Text>

            {entregas.length === 0 && (
                <Text>
                    Todavía no hay entregas realizadas.
                </Text>
            )}

            {entregas.map(entrega => (
                <View
                    key={entrega.idPedido}
                    style={styles.tarjeta}
                >
                    <Text style={styles.negrita}>
                        {entrega.tienda}
                    </Text>

                    <Text>
                        Pedido: {entrega.idPedido}
                    </Text>

                    <Text>
                        Cajas: {entrega.cantidadCajas}
                    </Text>

                    <Text>
                        Hora: {entrega.horaEntrega}
                    </Text>

                    <Text style={styles.estado}>
                        {entrega.estado}
                    </Text>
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