
import { View, Text, Pressable, ScrollView } from "react-native";
import { Package, ChevronDown, ChevronUp } from "lucide-react-native";
import { useState } from "react";
import { estilosPantalla as styles } from "../tema/estilosPantalla";
import { colores } from "../tema/colores";


export default function PedidoScreen({
    ruta,
    pedidoSeleccionado,
    seleccionarPedido,
    seguimiento,
}) {
    // Controla si el selector está desplegado.
    const [mostrarPedidos, setMostrarPedidos] =
        useState(false);

    const pedidoActual = ruta.find(
        p => p.idPedido === pedidoSeleccionado
    );

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contenido}>

            <Text style={styles.titulo}>
                Mi pedido
            </Text>

            {ruta.length === 0 && (
                <Text>
                    Primero debes importar los datos
                    de la ruta desde el menú principal.
                </Text>
            )}


            {ruta.length > 0 && (
                <>
                    <Text style={styles.subtitulo}>
                        Pedido seleccionado
                    </Text>

                    <Pressable
                        style={styles.opcion}
                        onPress={() =>
                            setMostrarPedidos(!mostrarPedidos)
                        }
                    >
                        <View style={{
                            flexDirection: "row",
                            alignItems: "center",
                            gap: 12,
                        }}>
                            <Package
                                size={28}
                                color={colores.secundario}
                            />

                            <View style={{ flex: 1 }}>
                                <Text style={styles.negrita}>
                                    {pedidoActual?.idPedido ??
                                        "Seleccionar pedido"}
                                </Text>

                                <Text>
                                    {pedidoActual?.tienda}
                                </Text>
                            </View>

                            {mostrarPedidos ? (
                                <ChevronUp
                                    color={colores.secundario}
                                />
                            ) : (
                                <ChevronDown
                                    color={colores.secundario}
                                />
                            )}
                        </View>
                    </Pressable>

                    {mostrarPedidos && ruta.map(pedido => (
                        <Pressable
                            key={pedido.idPedido}
                            style={[
                                styles.opcion,
                                pedidoSeleccionado ===
                                pedido.idPedido &&
                                styles.seleccionado,
                            ]}
                            onPress={() => {
                                seleccionarPedido(pedido.idPedido);
                                setMostrarPedidos(false);
                            }}
                        >
                            <Text style={styles.negrita}>
                                {pedido.idPedido}
                            </Text>

                            <Text>{pedido.tienda}</Text>
                        </Pressable>
                    ))}
                </>
            )}


            {/* Información del pedido seleccionado */}
            {seguimiento !== null && (
                <View style={styles.tarjeta}>

                    <Text style={styles.subtitulo}>
                        Información del pedido
                    </Text>

                    <Text>
                        Pedido: {seguimiento.idPedido}
                    </Text>

                    <Text>
                        Tienda: {seguimiento.tienda}
                    </Text>

                    <Text>
                        Zona: {seguimiento.zona}
                    </Text>

                    <Text>
                        Cajas solicitadas: {
                            seguimiento.cantidadCajas
                        }
                    </Text>

                    <Text>
                        Cajas entregadas: {
                            seguimiento.cajasEntregadas
                        }
                    </Text>

                    {/* Barra de progreso de las cajas */}
                    <View style={styles.fondoBarra}>
                        <View
                            style={[
                                styles.barra,
                                {
                                    width: `${seguimiento.cajasEntregadas /
                                        seguimiento.cantidadCajas *
                                        100
                                        }%`
                                }
                            ]}
                        />
                    </View>

                    <Text style={
                        seguimiento.estado === "Entregado"
                            ? styles.estado
                            : styles.estadoPendiente
                    }
                    >
                        {seguimiento.estado}
                    </Text>

                    {seguimiento.estado !==
                        "Entregado" && (
                            <>
                                <Text>
                                    Paradas anteriores pendientes: {
                                        seguimiento.paradasRestantes
                                    }
                                </Text>

                                {seguimiento.paradasRestantes
                                    === 0 && (
                                        <Text style={styles.estado}>
                                            Eres la siguiente parada.
                                        </Text>
                                    )}
                            </>
                        )}

                    {seguimiento.estado ===
                        "Entregado" && (
                            <Text>
                                Hora de entrega: {
                                    seguimiento.horaEntrega
                                }
                            </Text>
                        )}

                </View>
            )}

        </ScrollView>
    );
}


