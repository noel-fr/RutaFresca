import { ScrollView, View, Text, StyleSheet } from "react-native";
import { COLORES } from "../tema";

// Dibuja la lista como cajitas (nodos) unidas con flechas.
// - paradas: arreglo con las paradas en orden (lista.mostrar())
// - resaltadoId: idPedido del nodo a resaltar (recién insertado o encontrado)
// - tipoResaltado: "nuevo" (ámbar) o "encontrado" (verde)
export default function ListaDibujada({ paradas, resaltadoId = null, tipoResaltado = "nuevo" }) {
  if (paradas.length === 0) {
    return (
      <View style={estilos.vacia}>
        <Text style={estilos.vaciaTexto}>La ruta está vacía. Agrega una parada o carga los datos de ejemplo.</Text>
      </View>
    );
  }

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator contentContainerStyle={estilos.fila}>
      {paradas.map((p, i) => {
        const esResaltado = p.idPedido === resaltadoId;
        const colorResaltado = tipoResaltado === "encontrado" ? COLORES.verde : COLORES.ambar;
        return (
          <View key={p.idPedido + "-" + i} style={estilos.nodoYFlecha}>
            <View style={estilos.columna}>
              <Text style={estilos.etiqueta}>{i === 0 ? "cabeza" : " "}</Text>
              <View
                style={[
                  estilos.nodo,
                  esResaltado && { borderColor: colorResaltado, backgroundColor: COLORES.ambarClaro, borderWidth: 3 },
                ]}
              >
                <Text style={estilos.id}>{p.idPedido}</Text>
                <Text style={estilos.tienda} numberOfLines={2}>{p.tienda}</Text>
                <Text style={estilos.detalle}>{p.zona}</Text>
                <Text style={estilos.cajas}>{p.cantidadCajas} cajas</Text>
              </View>
              <Text style={estilos.etiqueta}>{i === paradas.length - 1 ? "cola" : " "}</Text>
            </View>
            <Text style={estilos.flecha}>{i < paradas.length - 1 ? "→" : "→ null"}</Text>
          </View>
        );
      })}
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  fila: { alignItems: "center", paddingVertical: 8, paddingHorizontal: 4 },
  nodoYFlecha: { flexDirection: "row", alignItems: "center" },
  columna: { alignItems: "center" },
  nodo: {
    width: 118,
    padding: 8,
    borderWidth: 2,
    borderColor: COLORES.verde,
    borderRadius: 6,
    backgroundColor: COLORES.blanco,
  },
  id: { fontWeight: "bold", color: COLORES.verde, fontSize: 15 },
  tienda: { color: COLORES.texto, fontSize: 12, marginTop: 2, minHeight: 30 },
  detalle: { color: COLORES.textoSuave, fontSize: 11 },
  cajas: { color: COLORES.texto, fontSize: 12, fontWeight: "600", marginTop: 2 },
  etiqueta: { fontSize: 11, color: COLORES.textoSuave, height: 16 },
  flecha: { fontSize: 20, color: COLORES.verde, marginHorizontal: 6 },
  vacia: {
    padding: 16,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: COLORES.borde,
    borderRadius: 6,
  },
  vaciaTexto: { color: COLORES.textoSuave },
});
