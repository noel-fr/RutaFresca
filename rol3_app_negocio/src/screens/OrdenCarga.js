import { useState } from "react";
import { ScrollView, View, Text, Pressable, StyleSheet } from "react-native";
import { COLORES } from "../tema";

function etiqueta(valor) {
  return valor === null ? "null" : valor.idPedido;
}

// Reconstruye cómo estaba la pila de llamadas después de aplicar 'paso' eventos
// de la traza que dejó lista.mostrarAlReves(traza).
function estadoEnPaso(traza, paso) {
  const pila = [];
  const salida = [];
  let mensaje = "Pulsa Siguiente para ver cómo se apila cada llamada recursiva.";

  for (let i = 0; i < paso; i++) {
    const e = traza[i];
    if (e.accion === "llamar") {
      pila.push({ nivel: e.nivel, valor: e.valor });
      mensaje =
        e.valor === null
          ? "Llamada mostrarAlReves(null): ya no quedan nodos."
          : "Se llama mostrarAlReves(" + etiqueta(e.valor) + ") y se apila (nivel " + e.nivel + ").";
    } else if (e.accion === "base") {
      mensaje = "Caso base: el nodo es null, devuelve una lista vacía. Ahora empieza a regresar.";
    } else if (e.accion === "emitir") {
      salida.push(e.valor);
      mensaje = "Al regresar, " + etiqueta(e.valor) + " se agrega al resultado (va en la posición " + salida.length + ").";
    } else if (e.accion === "retornar") {
      pila.pop();
      mensaje = "Termina la llamada del nivel " + e.nivel + " y se desapila.";
    }
  }
  if (paso === traza.length && traza.length > 0) {
    mensaje = "Listo: la pila quedó vacía y el resultado es el orden de carga del camión.";
  }
  return { pila, salida, mensaje };
}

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

// Pantalla del orden de carga: usa lista.mostrarAlReves() y dibuja su pila de llamadas.
export default function OrdenCarga({ lista }) {
  const [paso, setPaso] = useState(0);

  const traza = [];
  const orden = lista.mostrarAlReves(traza);
  const total = traza.length;
  const pasoActual = Math.min(paso, total);
  const { pila, salida, mensaje } = estadoEnPaso(traza, pasoActual);
  const framesDeArribaAbajo = pila.slice().reverse(); // el tope se dibuja arriba
  const ruta = lista.mostrar();

  return (
    <ScrollView style={estilos.pantalla} contentContainerStyle={estilos.contenido}>
      <Text style={estilos.titulo}>Orden de carga del camión</Text>
      <Text style={estilos.texto}>
        El camión es una pila: lo último que entra es lo primero que sale. Por eso la última parada de la ruta se carga
        primero. mostrarAlReves() lo calcula con recursividad.
      </Text>

      {lista.estaVacia() ? (
        <View style={estilos.vacia}>
          <Text style={estilos.texto}>La ruta está vacía. Agrega paradas en la pantalla Ruta.</Text>
        </View>
      ) : (
        <>
          <Text style={estilos.seccion}>Pila de llamadas de mostrarAlReves()</Text>
          <Text style={estilos.paso}>Paso {pasoActual} de {total}</Text>
          <View style={estilos.fila}>
            <Boton texto="Anterior" onPress={() => setPaso(Math.max(0, pasoActual - 1))} deshabilitado={pasoActual === 0} />
            <Boton texto="Siguiente" onPress={() => setPaso(Math.min(total, pasoActual + 1))} deshabilitado={pasoActual === total} />
            <Boton texto="Reiniciar" onPress={() => setPaso(0)} deshabilitado={pasoActual === 0} />
            <Boton texto="Ir al final" onPress={() => setPaso(total)} deshabilitado={pasoActual === total} />
          </View>

          <View style={estilos.mensaje}>
            <Text style={{ color: COLORES.texto }}>{mensaje}</Text>
          </View>

          <View style={estilos.pila}>
            {framesDeArribaAbajo.length === 0 ? (
              <Text style={estilos.textoSuave}>(pila vacía)</Text>
            ) : (
              framesDeArribaAbajo.map((f, i) => (
                <View key={f.nivel} style={[estilos.frame, i === 0 && estilos.frameTope]}>
                  <Text style={estilos.frameTitulo}>mostrarAlReves({etiqueta(f.valor)})</Text>
                  <Text style={estilos.frameDetalle}>
                    nivel {f.nivel}{f.valor !== null ? " · " + f.valor.tienda : " · caso base"}
                    {i === 0 ? "   ← tope" : ""}
                  </Text>
                </View>
              ))
            )}
          </View>

          <Text style={estilos.seccion}>Resultado hasta ahora</Text>
          <Text style={estilos.textoSuave}>
            {salida.length === 0 ? "(todavía vacío)" : salida.map((p) => p.idPedido).join("  →  ")}
          </Text>
        </>
      )}

      <Text style={estilos.seccion}>Orden de carga final</Text>
      {orden.map((p, i) => (
        <View key={p.idPedido} style={estilos.filaOrden}>
          <Text style={estilos.numero}>{i + 1}</Text>
          <View style={{ flex: 1 }}>
            <Text style={estilos.tienda}>{p.tienda}</Text>
            <Text style={estilos.textoSuave}>{p.idPedido} · parada {ruta.indexOf(p) + 1} · {p.cantidadCajas} cajas</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: COLORES.fondo },
  contenido: { padding: 14, paddingBottom: 40 },
  titulo: { fontSize: 20, fontWeight: "bold", color: COLORES.texto, marginBottom: 6 },
  texto: { color: COLORES.texto, lineHeight: 20 },
  textoSuave: { color: COLORES.textoSuave },
  seccion: { fontWeight: "bold", color: COLORES.texto, marginTop: 18, marginBottom: 6 },
  paso: { color: COLORES.textoSuave, marginBottom: 6 },
  fila: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 8 },
  boton: {
    backgroundColor: COLORES.verdeClaro,
    borderWidth: 1,
    borderColor: COLORES.verde,
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  botonOff: { backgroundColor: "#ECEFED", borderColor: COLORES.borde },
  botonTexto: { color: COLORES.verde, fontWeight: "600" },
  mensaje: { backgroundColor: COLORES.verdeClaro, borderRadius: 6, padding: 10, marginBottom: 10 },
  pila: {
    borderWidth: 2,
    borderTopWidth: 0,
    borderColor: COLORES.verde,
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
    padding: 8,
    minHeight: 60,
    backgroundColor: COLORES.blanco,
    gap: 6,
  },
  frame: { borderWidth: 1, borderColor: COLORES.borde, borderRadius: 6, padding: 8, backgroundColor: COLORES.fondo },
  frameTope: { borderColor: COLORES.ambar, borderWidth: 2, backgroundColor: COLORES.ambarClaro },
  frameTitulo: { fontWeight: "bold", color: COLORES.texto },
  frameDetalle: { color: COLORES.textoSuave, fontSize: 12, marginTop: 2 },
  vacia: { padding: 16, borderWidth: 1, borderStyle: "dashed", borderColor: COLORES.borde, borderRadius: 6, marginTop: 12 },
  filaOrden: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORES.borde,
  },
  numero: { width: 28, fontSize: 18, fontWeight: "bold", color: COLORES.verde, textAlign: "center" },
  tienda: { color: COLORES.texto, fontWeight: "600" },
});
