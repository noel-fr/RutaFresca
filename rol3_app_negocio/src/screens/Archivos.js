import { useState } from "react";
import { ScrollView, View, Text, TextInput, Pressable, Share, StyleSheet } from "react-native";
import { parsearPedidos, armarRutaPorZonas, exportarRuta, exportarOrdenCarga } from "../utils/archivos";
import { PEDIDOS_EJEMPLO } from "../datos/pedidosEjemplo";
import { COLORES } from "../tema";

function Boton({ texto, onPress, deshabilitado = false }) {
  return (
    <Pressable
      onPress={deshabilitado ? undefined : onPress}
      style={[estilos.boton, deshabilitado && estilos.botonOff]}
    >
      <Text style={[estilos.botonTexto, deshabilitado && { color: COLORES.textoSuave }]}>{texto}</Text>
    </Pressable>
  );
}

// Pantalla de archivos: importa pedidos_despachados.txt y exporta ruta.txt y orden_carga.txt.
export default function Archivos({ lista, reemplazar }) {
  const [textoPedidos, setTextoPedidos] = useState("");
  const [zonas, setZonas] = useState("Norte, Este, Sur, Oeste");
  const [mensaje, setMensaje] = useState(null); // { texto, tipo: "ok" | "error" }

  function avisar(texto, tipo = "ok") {
    setMensaje({ texto, tipo });
  }

  // Lee los pedidos pegados y arma la ruta como lista enlazada.
  function armarRuta() {
    const pedidos = parsearPedidos(textoPedidos);
    if (pedidos.length === 0) {
      avisar("No se encontraron pedidos válidos. Pega el contenido de pedidos_despachados.txt.", "error");
      return;
    }
    const ordenZonas = zonas.split(",");
    const nueva = armarRutaPorZonas(pedidos, ordenZonas);
    reemplazar(nueva);
    avisar(
      "Ruta armada con " + nueva.tamano() + " paradas y " + nueva.contarRecursivo() +
        " cajas. Revísala en la pantalla Ruta."
    );
  }

  async function compartir(nombre, texto) {
    try {
      await Share.share({ title: nombre, message: texto });
    } catch (error) {
      avisar("No se pudo compartir " + nombre + ": " + error.message, "error");
    }
  }

  const vacia = lista.estaVacia();
  const textoRuta = exportarRuta(lista);
  const textoCarga = exportarOrdenCarga(lista);

  return (
    <ScrollView style={estilos.pantalla} contentContainerStyle={estilos.contenido} keyboardShouldPersistTaps="handled">
      <Text style={estilos.titulo}>Archivos de intercambio</Text>

      <Text style={estilos.seccion}>Importar pedidos_despachados.txt (del Rol 1)</Text>
      <Text style={estilos.nota}>
        Pega aquí el contenido del archivo que escribe la bodega. Las paradas se agrupan por zona en el
        orden que indiques.
      </Text>
      <TextInput
        style={[estilos.input, { height: 120, textAlignVertical: "top" }]}
        placeholder="# id_pedido|tienda|zona|cantidad_cajas"
        value={textoPedidos}
        onChangeText={setTextoPedidos}
        multiline
      />
      <TextInput
        style={estilos.input}
        placeholder="Orden de zonas, separadas por coma"
        value={zonas}
        onChangeText={setZonas}
      />
      <View style={estilos.fila}>
        <Boton texto="Usar pedidos de ejemplo" onPress={() => setTextoPedidos(PEDIDOS_EJEMPLO)} />
        <Boton texto="Armar ruta" onPress={armarRuta} />
      </View>

      {mensaje && (
        <View style={[estilos.mensaje, mensaje.tipo === "error" && estilos.mensajeError]}>
          <Text style={{ color: mensaje.tipo === "error" ? COLORES.rojo : COLORES.verde }}>{mensaje.texto}</Text>
        </View>
      )}

      <Text style={estilos.seccion}>Exportar ruta.txt (lo lee el Rol 4)</Text>
      {vacia ? (
        <Text style={estilos.nota}>La ruta está vacía. Arma o carga una ruta primero.</Text>
      ) : (
        <>
          <Text selectable style={estilos.codigo}>{textoRuta}</Text>
          <Boton texto="Compartir ruta.txt" onPress={() => compartir("ruta.txt", textoRuta)} />
        </>
      )}

      <Text style={estilos.seccion}>Exportar orden_carga.txt (lo lee el Rol 2)</Text>
      {vacia ? (
        <Text style={estilos.nota}>La ruta está vacía. Arma o carga una ruta primero.</Text>
      ) : (
        <>
          <Text selectable style={estilos.codigo}>{textoCarga}</Text>
          <Boton texto="Compartir orden_carga.txt" onPress={() => compartir("orden_carga.txt", textoCarga)} />
        </>
      )}
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: COLORES.fondo },
  contenido: { padding: 14, paddingBottom: 40 },
  titulo: { fontSize: 20, fontWeight: "bold", color: COLORES.texto },
  seccion: { fontWeight: "bold", color: COLORES.texto, marginTop: 18, marginBottom: 6 },
  nota: { color: COLORES.textoSuave, marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: COLORES.borde,
    borderRadius: 6,
    backgroundColor: COLORES.blanco,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 8,
  },
  fila: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 8 },
  boton: {
    backgroundColor: COLORES.verdeClaro,
    borderWidth: 1,
    borderColor: COLORES.verde,
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 9,
    alignSelf: "flex-start",
  },
  botonOff: { backgroundColor: "#ECEFED", borderColor: COLORES.borde },
  botonTexto: { color: COLORES.verde, fontWeight: "600" },
  mensaje: { backgroundColor: COLORES.verdeClaro, borderRadius: 6, padding: 10, marginTop: 4 },
  mensajeError: { backgroundColor: COLORES.rojoClaro },
  codigo: {
    fontFamily: "monospace",
    fontSize: 11,
    color: COLORES.texto,
    backgroundColor: COLORES.blanco,
    borderWidth: 1,
    borderColor: COLORES.borde,
    borderRadius: 6,
    padding: 8,
    marginBottom: 8,
  },
});