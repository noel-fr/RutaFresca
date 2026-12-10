
import { View, Text, Button, ScrollView, StyleSheet, } from "react-native";
import { Bell } from "lucide-react-native";
import { estilosPantalla as styles } from "../tema/estilosPantalla";
import BotonPrimario from "../componentes/BotonPrimario";


export default function AvisosScreen({
    pedidoSeleccionado,
    avisos,
    cantidad,
    siguienteAviso,
    ultimoAviso,
    leerAviso,
}) {

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contenido}>

            <Text style={styles.titulo}>
                Bandeja de avisos
            </Text>

            {pedidoSeleccionado === null ? (
                <Text>
                    Primero debes importar una ruta
                    y seleccionar un pedido.
                </Text>
            ) : (
                <>
                    <Text style={styles.subtitulo}>
                        Pedido: {pedidoSeleccionado}
                    </Text>

                    <View style={styles.resumen}>

                        <Text>Avisos pendientes</Text>

                        <Text style={styles.cantidad}>
                            {cantidad}
                        </Text>

                        <Text>Próximo aviso:</Text>

                        <Text style={styles.negrita}>
                            {siguienteAviso ?? "Sin avisos"}
                        </Text>

                    </View>

                    <Text style={styles.subtitulo}>
                        Avisos en espera
                    </Text>

                    {avisos.length === 0 && (
                        <Text>
                            No hay avisos pendientes.
                        </Text>
                    )}

                    {/* Muestra los avisos en orden FIFO */}
                    {avisos.map((aviso, indice) => (
                        <View
                            key={indice}
                            style={styles.tarjeta}
                        >
                            <Text style={styles.negrita}>
                                {aviso}
                            </Text>

                            {indice === 0 && (
                                <Text style={styles.frente}>
                                    Frente de la cola
                                </Text>
                            )}
                        </View>
                    ))}

                    <View style={styles.boton}>
                        <Button
                            title="Leer siguiente aviso"
                            icono={Bell}
                            onPress={leerAviso}
                            disabled={cantidad === 0}
                        />
                    </View>

                    {ultimoAviso !== null && (
                        <View style={styles.resumen}>
                            <Text style={styles.negrita}>
                                Último aviso leído
                            </Text>

                            <Text>{ultimoAviso}</Text>
                        </View>
                    )}
                </>
            )}

        </ScrollView>
    );
}

