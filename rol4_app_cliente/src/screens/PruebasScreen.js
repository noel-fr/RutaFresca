
import { useState } from "react";
import {
    View,
    Text,
    Button,
    ScrollView,
    StyleSheet,
} from "react-native";

import {
    probarPila,
    probarCola,
} from "../pruebas/pruebasEstructuras";

export default function PruebasScreen() {
    const [resultados, setResultados] = useState([]);
    const [estructura, setEstructura] = useState("");

    // Ejecuta las pruebas de la pila.
    function ejecutarPila() {
        setEstructura("PilaEnlazada");
        setResultados(probarPila());
    }

    // Ejecuta las pruebas de la cola.
    function ejecutarCola() {
        setEstructura("ColaEnlazada");
        setResultados(probarCola());
    }

    // Cuenta las pruebas aprobadas.
    const aprobadas = resultados.filter(
        (prueba) => prueba.aprobado
    ).length;

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.titulo}>
                Pruebas de casos límite
            </Text>

            <Button
                title="Probar pila enlazada"
                onPress={ejecutarPila}
            />

            <View style={styles.separacion} />

            <Button
                title="Probar cola enlazada"
                onPress={ejecutarCola}
            />

            <Text style={styles.subtitulo}>
                {estructura}
            </Text>

            <Text style={styles.resumen}>
                Aprobadas: {aprobadas}/{resultados.length}
            </Text>

            {resultados.map((prueba, indice) => (
                <View key={indice} style={styles.tarjeta}>
                    <Text style={styles.nombre}>
                        {prueba.nombre}
                    </Text>

                    <Text>
                        Esperado: {JSON.stringify(prueba.esperado)}
                    </Text>

                    <Text>
                        Obtenido: {JSON.stringify(prueba.obtenido)}
                    </Text>

                    <Text
                        style={{
                            color: prueba.aprobado
                                ? "green"
                                : "red",
                            fontWeight: "bold",
                        }}
                    >
                        {prueba.aprobado
                            ? "APROBADA"
                            : "FALLIDA"}
                    </Text>
                </View>
            ))}

            <Text style={styles.nota}>
                Capacidad máxima: no aplica, porque las
                estructuras son dinámicas.
            </Text>

            <Text style={styles.nota}>
                Valor no encontrado: no aplica, porque
                estos TDA no tienen método de búsqueda.
            </Text>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#FFFFFF",
        padding: 16,
    },
    titulo: {
        fontSize: 23,
        fontWeight: "bold",
        marginBottom: 20,
    },
    subtitulo: {
        fontSize: 20,
        fontWeight: "bold",
        marginTop: 20,
    },
    resumen: {
        fontSize: 16,
        marginVertical: 12,
    },
    tarjeta: {
        backgroundColor: "#F2F2F2",
        padding: 12,
        borderRadius: 8,
        marginBottom: 10,
    },
    nombre: {
        fontWeight: "bold",
        marginBottom: 6,
    },
    separacion: {
        height: 10,
    },
    nota: {
        color: "#555555",
        marginVertical: 8,
    },
});
