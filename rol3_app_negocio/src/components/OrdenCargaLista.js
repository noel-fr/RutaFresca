import { View, Text, StyleSheet } from "react-native";
import { COLORES } from "../tema";

// Lista corta con el orden de carga del camión (resultado de mostrarAlReves).
// - alReves: paradas en orden de carga (lista.mostrarAlReves())
// - ruta: paradas en orden de ruta (lista.mostrar()), para saber el número de parada
export default function OrdenCargaLista({ alReves, ruta }) {
  if (alReves.length === 0) return null;

  return (
    <View style={estilos.caja}>
      <Text style={estilos.titulo}>Orden de carga del camión</Text>
      <Text style={estilos.nota}>La última parada de la ruta se carga primero.</Text>
      {alReves.map((p, i) => (
        <View key={p.idPedido} style={estilos.fila}>
          <Text style={estilos.numero}>{i + 1}</Text>
          <Text style={estilos.texto}>
            {p.idPedido} · {p.tienda} · parada {ruta.indexOf(p) + 1} · {p.cantidadCajas} cajas
          </Text>
        </View>
      ))}
    </View>
  );
}

const estilos = StyleSheet.create({
  caja: {
    marginTop: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: COLORES.borde,
    borderRadius: 6,
    backgroundColor: COLORES.blanco,
  },
  titulo: { fontWeight: "bold", color: COLORES.texto },
  nota: { color: COLORES.textoSuave, fontSize: 12, marginBottom: 6 },
  fila: { flexDirection: "row", gap: 8, paddingVertical: 2 },
  numero: { width: 22, fontWeight: "bold", color: COLORES.verde, textAlign: "center" },
  texto: { flex: 1, color: COLORES.texto, fontSize: 13 },
});