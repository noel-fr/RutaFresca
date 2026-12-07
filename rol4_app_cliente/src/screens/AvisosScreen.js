
import { View, Text, Button, ScrollView, StyleSheet, } from "react-native";

export default function AvisosScreen({
    avisos,
    cantidad,
    siguienteAviso,
    ultimoAviso,
    recibirAviso,
    leerAviso,
}) {


    return (
         <ScrollView style={styles.container}>

            <Text style={styles.titulo}>
                Bandeja de avisos
            </Text>

            {/* Información de la cola */}
            <View style={styles.resumen}>
                <Text>
                    Avisos pendientes: {cantidad}
                </Text>

                <Text>
                    Próximo aviso:
                </Text>

                <Text style={styles.negrita}>
                    {siguienteAviso ?? "Sin avisos"}
                </Text>
            </View>

            {/* Simulación de recepción de avisos */}
            <Text style={styles.subtitulo}>
                Simular recepción de avisos
            </Text>

            <View style={styles.boton}>
                <Button
                    title="Tu pedido salió"
                    onPress={() =>
                        recibirAviso("Tu pedido salió")
                    }
                />
            </View>

            <View style={styles.boton}>
                <Button
                    title="El camión va a dos paradas"
                    onPress={() =>
                        recibirAviso(
                            "El camión va a dos paradas"
                        )
                    }
                />
            </View>

            <View style={styles.boton}>
                <Button
                    title="Entregado"
                    onPress={() =>
                        recibirAviso("Entregado")
                    }
                />
            </View>

            {/* Elementos pendientes de la cola */}
            <Text style={styles.subtitulo}>
                Avisos en espera
            </Text>

            {avisos.length === 0 && (
                <Text>No hay avisos pendientes.</Text>
            )}

            {avisos.map((aviso, indice) => (
                <View
                    key={indice}
                    style={styles.tarjeta}
                >
                    <Text>
                        {indice + 1}. {aviso}
                    </Text>

                    {indice === 0 && (
                        <Text style={styles.frente}>
                            Frente de la cola
                        </Text>
                    )}
                </View>
            ))}

            {/* Retira el primer aviso */}
            <View style={styles.boton}>
                <Button
                    title="Leer siguiente aviso"
                    onPress={leerAviso}
                    disabled={cantidad === 0}
                    color="#166534"
                />
            </View>

            {/* Último aviso procesado */}
            {ultimoAviso !== null && (
                <View style={styles.resumen}>
                    <Text style={styles.negrita}>
                        Último aviso leído
                    </Text>

                    <Text>{ultimoAviso}</Text>
                </View>
            )}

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
        marginBottom: 20,
    },
    subtitulo: {
        fontSize: 18,
        fontWeight: "bold",
        marginVertical: 15,
    },
    resumen: {
        backgroundColor: "#DCFCE7",
        padding: 15,
        borderRadius: 8,
        marginVertical: 10,
        gap: 6,
    },
    negrita: {
        fontWeight: "bold",
    },
    boton: {
        marginVertical: 5,
    },
    tarjeta: {
        backgroundColor: "#F2F2F2",
        padding: 15,
        borderRadius: 8,
        marginBottom: 8,
    },
    frente: {
        color: "#166534",
        fontSize: 12,
        marginTop: 5,
    },
});
