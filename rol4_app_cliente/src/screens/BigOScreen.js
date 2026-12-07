
import { useState } from "react";
import {
    View,
    Text,
    Button,
    ScrollView,
    StyleSheet,
} from "react-native";

import {
    ejecutarExperimento
} from "../pruebas/experimentoBigO";

// Convierte milisegundos a texto.
function formato(tiempo) {
    return tiempo.toFixed(6);
}

export default function BigOScreen() {

    const [resultados, setResultados] = useState([]);

    function ejecutar() {
        setResultados(ejecutarExperimento());
    }

    // Mayor tiempo para calcular las barras.
    const maximo = Math.max(
        0.000001,
        ...resultados.map(r => r.tiempoMostrarPila),
        ...resultados.map(r => r.tiempoMostrarCola)
    );

    return (
        <ScrollView style={styles.container}>

            <Text style={styles.titulo}>
                Experimento Big O
            </Text>

            <Text style={styles.descripcion}>
                Medición con 1,000, 10,000 y 100,000
                elementos.
            </Text>

            <Button
                title="Ejecutar experimento"
                onPress={ejecutar}
                color="#166534"
            />

            {resultados.map(r => (
                <View key={r.n} style={styles.tarjeta}>

                    <Text style={styles.subtitulo}>
                        n = {r.n}
                    </Text>

                    <Text style={styles.negrita}>
                        PilaEnlazada
                    </Text>

                    <Text>
                        Peek: {formato(r.tiempoPeek)} ms
                    </Text>

                    <Text>
                        Push + Pop: {formato(r.tiempoPila)} ms
                    </Text>

                    <Text>
                        Mostrar: {formato(r.tiempoMostrarPila)} ms
                    </Text>

                    <Text style={styles.negrita}>
                        ColaEnlazada
                    </Text>

                    <Text>
                        Front: {formato(r.tiempoFront)} ms
                    </Text>

                    <Text>
                        Enqueue + Dequeue: {formato(r.tiempoCola)} ms
                    </Text>

                    <Text>
                        Mostrar: {formato(r.tiempoMostrarCola)} ms
                    </Text>

                    <Text style={styles.negrita}>
                        Arreglo tradicional
                    </Text>

                    <Text>
                        Push + Shift: {formato(r.tiempoArreglo)} ms
                    </Text>

                </View>
            ))}

            {resultados.length > 0 && (
                <View>

                    <Text style={styles.subtitulo}>
                        Gráfica de recorridos O(n)
                    </Text>

                    {resultados.map(r => (
                        <View key={r.n} style={styles.tarjeta}>

                            <Text style={styles.negrita}>
                                n = {r.n}
                            </Text>

                            <Text>
                                Pila: {formato(r.tiempoMostrarPila)} ms
                            </Text>

                            <View style={styles.fondoBarra}>
                                <View
                                    style={[
                                        styles.barraPila,
                                        {
                                            width: `${
                                                r.tiempoMostrarPila /
                                                maximo * 100
                                            }%`
                                        }
                                    ]}
                                />
                            </View>

                            <Text>
                                Cola: {formato(r.tiempoMostrarCola)} ms
                            </Text>

                            <View style={styles.fondoBarra}>
                                <View
                                    style={[
                                        styles.barraCola,
                                        {
                                            width: `${
                                                r.tiempoMostrarCola /
                                                maximo * 100
                                            }%`
                                        }
                                    ]}
                                />
                            </View>

                        </View>
                    ))}

                    <Text style={styles.subtitulo}>
                        Conclusión teórica
                    </Text>

                    <Text style={styles.descripcion}>
                        Las inserciones, eliminaciones y
                        consultas directas son O(1).
                        Mostrar todos los elementos es O(n),
                        porque requiere recorrer los nodos.
                    </Text>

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
        marginBottom: 15,
    },
    subtitulo: {
        fontSize: 18,
        fontWeight: "bold",
        marginVertical: 10,
    },
    descripcion: {
        fontSize: 15,
        marginBottom: 15,
        lineHeight: 22,
    },
    tarjeta: {
        backgroundColor: "#F2F2F2",
        padding: 15,
        borderRadius: 8,
        marginVertical: 10,
        gap: 5,
    },
    negrita: {
        fontWeight: "bold",
        marginTop: 8,
    },
    fondoBarra: {
        height: 18,
        backgroundColor: "#DDDDDD",
        borderRadius: 4,
        overflow: "hidden",
        marginBottom: 10,
    },
    barraPila: {
        height: 18,
        backgroundColor: "#2563EB",
    },
    barraCola: {
        height: 18,
        backgroundColor: "#16A34A",
    },
});
