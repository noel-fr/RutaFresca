import { useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { StatusBar } from "expo-status-bar";
import Ruta from "./src/screens/Ruta";
import OrdenCarga from "./src/screens/OrdenCarga";
import Archivos from "./src/screens/Archivos";
import Pruebas from "./src/screens/Pruebas";
import { construirLista } from "./src/utils/parsearRuta";
import { RUTA_EJEMPLO } from "./src/datos/rutaEjemplo";
import { COLORES } from "./src/tema";

const PANTALLAS = { Ruta, OrdenCarga, Archivos, Pruebas };
const NOMBRES = { Ruta: "Ruta", OrdenCarga: "Carga", Archivos: "Archivos", Pruebas: "Pruebas" };

export default function App() {
  const [actual, setActual] = useState("Ruta");
  // La lista de paradas es una sola y la comparten todas las pantallas.
  const [lista, setLista] = useState(() => construirLista(RUTA_EJEMPLO));
  const [version, setVersion] = useState(0);

  // La lista se modifica en el mismo objeto, así que se fuerza un nuevo render.
  const refrescar = () => setVersion((v) => v + 1);
  // Para cargar una lista completamente nueva.
  const reemplazar = (nueva) => {
    setLista(nueva);
    setVersion((v) => v + 1);
  };

  const Pantalla = PANTALLAS[actual];

  return (
    <View style={estilos.contenedor}>
      <StatusBar style="dark" />
      <Text style={estilos.titulo}>RutaFresca - Planificador</Text>
      <View style={estilos.menu}>
        {Object.keys(PANTALLAS).map((nombre) => (
          <Pressable key={nombre} onPress={() => setActual(nombre)} style={[estilos.boton, actual === nombre && estilos.botonActivo]}>
            <Text style={actual === nombre ? estilos.textoActivo : estilos.texto}>{NOMBRES[nombre]}</Text>
          </Pressable>
        ))}
      </View>
      <Pantalla lista={lista} version={version} refrescar={refrescar} reemplazar={reemplazar} />
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: { flex: 1, paddingTop: 50, backgroundColor: COLORES.fondo },
  titulo: { fontSize: 20, fontWeight: "bold", textAlign: "center", marginBottom: 10, color: COLORES.texto },
  menu: { flexDirection: "row", justifyContent: "space-around", marginBottom: 6, paddingHorizontal: 8 },
  boton: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 6 },
  botonActivo: { backgroundColor: COLORES.verde },
  texto: { color: COLORES.texto },
  textoActivo: { color: COLORES.blanco, fontWeight: "bold" },
});