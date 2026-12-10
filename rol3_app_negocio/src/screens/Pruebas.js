import { useState } from "react";
import { ScrollView, View, Text, Pressable, StyleSheet } from "react-native";
import { ejecutarPruebas } from "../pruebas/casosLista";
import { ejecutarPruebasArchivos } from "../pruebas/casosArchivos";
import { COLORES } from "../tema";

// Pantalla de pruebas de casos límite: muestra la salida esperada al lado de la obtenida.
export default function Pruebas() {
  const [corrida, setCorrida] = useState(0);
  const resultados = [...ejecutarPruebas(), ...ejecutarPruebasArchivos()]; // se vuelve a ejecutar en cada render / corrida
  const correctas = resultados.filter((r) => r.ok).length;
  const todasOk = correctas === resultados.length;

  let grupoAnterior = null;

  return (
    <ScrollView style={estilos.pantalla} contentContainerStyle={estilos.contenido}>
      <Text style={estilos.titulo}>Pruebas de ListaEnlazada</Text>
      <View style={[estilos.resumen, { backgroundColor: todasOk ? COLORES.verdeClaro : COLORES.rojoClaro }]}>
        <Text style={{ color: todasOk ? COLORES.verde : COLORES.rojo, fontWeight: "bold" }}>
          {correctas} de {resultados.length} pruebas correctas
        </Text>
      </View>
      <Pressable style={estilos.boton} onPress={() => setCorrida(corrida + 1)}>
        <Text style={estilos.botonTexto}>Ejecutar de nuevo</Text>
      </Pressable>

      {resultados.map((r, i) => {
        const nuevoGrupo = r.grupo !== grupoAnterior;
        grupoAnterior = r.grupo;
        return (
          <View key={i}>
            {nuevoGrupo && (
              <View>
                <Text style={estilos.grupo}>{r.grupo}</Text>
                {r.grupo === "Llena" && (
                  <Text style={estilos.nota}>
                    La lista enlazada no tiene capacidad fija, así que nunca se llena; se prueba con 500 nodos.
                  </Text>
                )}
              </View>
            )}
            <View style={[estilos.caso, !r.ok && estilos.casoMal]}>
              <Text style={estilos.nombre}>{r.ok ? "✔ " : "✘ "}{r.nombre}</Text>
              <View style={estilos.columnas}>
                <View style={estilos.columna}>
                  <Text style={estilos.encabezado}>Esperado</Text>
                  <Text style={estilos.valor}>{r.esperado}</Text>
                </View>
                <View style={estilos.columna}>
                  <Text style={estilos.encabezado}>Obtenido</Text>
                  <Text style={[estilos.valor, !r.ok && { color: COLORES.rojo }]}>{r.obtenido}</Text>
                </View>
              </View>
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: COLORES.fondo },
  contenido: { padding: 14, paddingBottom: 40 },
  titulo: { fontSize: 20, fontWeight: "bold", color: COLORES.texto, marginBottom: 8 },
  resumen: { borderRadius: 6, padding: 10, marginBottom: 8 },
  boton: {
    backgroundColor: COLORES.verdeClaro,
    borderWidth: 1,
    borderColor: COLORES.verde,
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignSelf: "flex-start",
  },
  botonTexto: { color: COLORES.verde, fontWeight: "600" },
  grupo: { fontWeight: "bold", fontSize: 16, color: COLORES.verde, marginTop: 18, marginBottom: 6 },
  nota: { color: COLORES.textoSuave, fontSize: 12, marginBottom: 6 },
  caso: {
    backgroundColor: COLORES.blanco,
    borderWidth: 1,
    borderColor: COLORES.borde,
    borderRadius: 6,
    padding: 8,
    marginBottom: 6,
  },
  casoMal: { borderColor: COLORES.rojo, backgroundColor: COLORES.rojoClaro },
  nombre: { color: COLORES.texto, fontWeight: "600", marginBottom: 4 },
  columnas: { flexDirection: "row", gap: 8 },
  columna: { flex: 1 },
  encabezado: { color: COLORES.textoSuave, fontSize: 11 },
  valor: { color: COLORES.texto, fontSize: 12 },
});