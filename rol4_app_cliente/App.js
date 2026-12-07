
import { useState, useRef } from "react";
import { View, Button, StyleSheet } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import InicioScreen from "./src/screens/InicioScreen";
import RepartidorScreen from "./src/screens/RepartidorScreen";
import ParadasScreen from "./src/screens/ParadasScreen";
import EntregasScreen from "./src/screens/EntregasScreen";
import TenderoScreen from "./src/screens/TenderoScreen";
import PedidoScreen from "./src/screens/PedidoScreen";
import AvisosScreen from "./src/screens/AvisosScreen";
import PilaEnlazada from "./src/estructuras/PilaEnlazada";
import ColaEnlazada from "./src/estructuras/ColaEnlazada";
import rutaEjemplo, { procesarRuta } from "./src/datos/rutaEjemplo";
import BigOScreen from "./src/screens/BigOScreen";
import PruebasScreen from "./src/screens/PruebasScreen";

export default function App() {

    // Control provisional de la pantalla actual.
    const [pantalla, setPantalla] = useState("Inicio");

    // Conserva la misma instancia de la pila.
    const historial = useRef(null);

    // Inicializa la pila una sola vez.
    if (historial.current === null) {
        historial.current = new PilaEnlazada();
        historial.current.push("Inicio");
    }

    // Conserva la cola de avisos durante la navegación.
    const colaAvisos = useRef(null);

    if (colaAvisos.current === null) {
        colaAvisos.current = new ColaEnlazada();
    }

    // Estados para actualizar la interfaz.
    const [avisos, setAvisos] = useState([]);
    const [ultimoAviso, setUltimoAviso] = useState(null);

    // Cola independiente para las paradas del repartidor.
    const colaParadas = useRef(null);

    // Carga las paradas una sola vez.
    if (colaParadas.current === null) {

        colaParadas.current = new ColaEnlazada();

        const datos = procesarRuta(rutaEjemplo);

        for (let i = 0; i < datos.length; i++) {
            colaParadas.current.enqueue(datos[i]);
        }
    }

    // Estados utilizados por la interfaz.
    const [paradas, setParadas] = useState(
        () => colaParadas.current.mostrar()
    );

    const [entregas, setEntregas] = useState([]);

    //Abre una pantalla y la agrega al historial.
    function navegar(destino) {
        // Evita agregar dos veces seguidas la misma pantalla.
        if (historial.current.peek() === destino) {
            return;
        }

        historial.current.push(destino);

        setPantalla(historial.current.peek());
    }

    // Regresa a la pantalla anterior utilizando la pila.
    function atras() {

        // Protege la pantalla inicial.
        if (historial.current.tamano() > 1) {

            // Retira la pantalla actual.
            historial.current.pop();

            // Muestra la pantalla anterior.
            setPantalla(historial.current.peek());
        }
    }

    // Agrega un nuevo aviso a la cola.
    function recibirAviso(mensaje) {
        colaAvisos.current.enqueue(mensaje);

        setAvisos(colaAvisos.current.mostrar());
    }

    // Lee y retira el primer aviso pendiente.
    function leerAviso() {

        if (colaAvisos.current.estaVacia()) {
            return;
        }

        const mensaje = colaAvisos.current.dequeue();

        setUltimoAviso(mensaje);
        setAvisos(colaAvisos.current.mostrar());
    }

    // Completa la primera parada pendiente.
    function marcarEntregado() {

        if (colaParadas.current.estaVacia()) {
            return;
        }

        // Retira la primera parada de la cola.
        const parada = colaParadas.current.dequeue();

        // Registra la entrega realizada.
        const entrega = {
            ...parada,
            estado: "Entregado",
            horaEntrega: new Date().toLocaleTimeString(),
        };

        // Actualiza el historial de entregas.
        setEntregas(anteriores => [
            ...anteriores,
            entrega
        ]);

        // Actualiza las paradas pendientes.
        setParadas(colaParadas.current.mostrar());
    }

    // Selecciona la pantalla que se mostrará.
    function mostrarPantalla() {
        switch (pantalla) {
            case "Inicio":
                return <InicioScreen navegar={navegar} />;

            case "Repartidor":
                return <RepartidorScreen navegar={navegar} />;

            case "Paradas":
                return (
                    <ParadasScreen
                        paradas={paradas}
                        cantidad={colaParadas.current.tamano()}
                        siguienteParada={colaParadas.current.front()}
                        marcarEntregado={marcarEntregado}
                    />
                );

            case "Entregas":
                return (<EntregasScreen entregas={entregas} />);

            case "Tendero":
                return <TenderoScreen navegar={navegar} />;

            case "Pedido":
                return <PedidoScreen />;

            case "Avisos":
                return (
                    <AvisosScreen
                        avisos={avisos}
                        cantidad={colaAvisos.current.tamano()}
                        siguienteAviso={colaAvisos.current.front()}
                        ultimoAviso={ultimoAviso}
                        recibirAviso={recibirAviso}
                        leerAviso={leerAviso}
                    />
                );

            case "Pruebas":
                return <PruebasScreen />;

            case "BigO":
                return <BigOScreen />;

            default:
                return <InicioScreen navegar={navegar} />;
        }
    }

    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.container}>



                {pantalla !== "Inicio" && (
                    <View style={styles.barraNavegacion}>
                        <Button
                            title="Atras"
                            onPress={atras}
                        />
                    </View>
                )}

                {mostrarPantalla()}

            </SafeAreaView>
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        paddingHorizontal: 24,
        paddingVertical: 12,
        backgroundColor: "#FFFFFF",
    },

    barraNavegacion: {
        marginBottom: 20,
    },
});

