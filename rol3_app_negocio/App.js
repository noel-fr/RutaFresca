import { useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import Ruta from "./src/screens/Ruta";
import OrdenCarga from "./src/screens/OrdenCarga";
import Pruebas from "./src/screens/Pruebas";

const PANTALLAS = { Ruta, OrdenCarga, Pruebas };

export default function App() {
  const [actual, setActual] = useState("Ruta");
  const Pantalla = PANTALLAS[actual];

  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>RutaFresca - Planificador</Text>
      <View style={styles.menu}>
        {Object.keys(PANTALLAS).map((nombre) => (
          <Pressable key={nombre} onPress={() => setActual(nombre)} style={styles.boton}>
            <Text style={actual === nombre ? styles.activo : undefined}>{nombre}</Text>
          </Pressable>
        ))}
      </View>
      <Pantalla />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, paddingTop: 50, backgroundColor: "#fff" },
  titulo: { fontSize: 20, fontWeight: "bold", textAlign: "center", marginBottom: 12 },
  menu: { flexDirection: "row", justifyContent: "space-around", marginBottom: 12 },
  boton: { padding: 8 },
  activo: { fontWeight: "bold" },
});