
import { useState } from "react";
import { View, Button, StyleSheet } from "react-native";

import InicioScreen from "./src/screens/InicioScreen";
import RepartidorScreen from "./src/screens/RepartidorScreen";
import ParadasScreen from "./src/screens/ParadasScreen";
import EntregasScreen from "./src/screens/EntregasScreen";
import TenderoScreen from "./src/screens/TenderoScreen";
import PedidoScreen from "./src/screens/PedidoScreen";
import AvisosScreen from "./src/screens/AvisosScreen";

export default function App() {

    // Control provisional de la pantalla actual.
    const [pantalla, setPantalla] = useState("Inicio");

    // Permite cambiar de pantalla.
    // En el Avance 2 se utilizará PilaEnlazada.
    function navegar(destino) {
        setPantalla(destino);
    }

    // Selecciona la pantalla que se mostrará.
    function mostrarPantalla() {
        switch (pantalla) {
            case "Inicio":
                return <InicioScreen navegar={navegar} />;

            case "Repartidor":
                return <RepartidorScreen navegar={navegar} />;

            case "Paradas":
                return <ParadasScreen />;

            case "Entregas":
                return <EntregasScreen />;

            case "Tendero":
                return <TenderoScreen navegar={navegar} />;

            case "Pedido":
                return <PedidoScreen />;

            case "Avisos":
                return <AvisosScreen />;

            default:
                return <InicioScreen navegar={navegar} />;
        }
    }

    return (
        <View style={styles.container}>

            {mostrarPantalla()}

            {pantalla !== "Inicio" && (
                <Button
                    title="Volver al inicio"
                    onPress={() => navegar("Inicio")}
                />
            )}

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        padding: 24,
        backgroundColor: "#FFFFFF",
    },
});

