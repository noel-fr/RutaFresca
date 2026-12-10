
import { View, Text, Button, ScrollView, StyleSheet, } from "react-native";
import { PackageCheck } from "lucide-react-native";
import { estilosPantalla as styles } from "../tema/estilosPantalla";
import BotonPrimario from "../componentes/BotonPrimario";

export default function ParadasScreen({
    paradas,
    cantidad,
    siguienteParada,
    marcarEntregado,
    rutaCargada,
}) {
    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contenido}>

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
                        icono={PackageCheck}
                        onPress={marcarEntregado}
                    />

                </View>
            ) : (
                <View style={styles.destacada}>
                    <Text style={styles.negrita}>
                        {rutaCargada
                            ? "Ruta completada"
                            : "Sin ruta cargada"}
                    </Text>

                    <Text>
                        {rutaCargada
                            ? "No hay paradas pendientes."
                            : "Primero debes importar una ruta."}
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

