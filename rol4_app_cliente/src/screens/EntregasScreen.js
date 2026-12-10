
import { View, Text, ScrollView, StyleSheet, } from "react-native";
import { estilosPantalla as styles } from "../tema/estilosPantalla";

export default function EntregasScreen({entregas}) {
    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contenido}>

            <Text style={styles.titulo}>
                Entregas realizadas
            </Text>

            <Text style={styles.resumenTexto}>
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


