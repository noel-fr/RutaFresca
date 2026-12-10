import { useState } from "react";
import { ScrollView, View, Text, TextInput, Pressable, StyleSheet } from "react-native";
import ListaDibujada from "../components/ListaDibujada";
import OrdenCargaLista from "../components/OrdenCargaLista";
import { ListaEnlazada } from "../estructuras/ListaEnlazada";
import { construirLista } from "../utils/parsearRuta";
import { RUTA_EJEMPLO } from "../datos/rutaEjemplo";
import { COLORES } from "../tema";

// Botón sencillo reutilizado en toda la pantalla.
function Boton({ texto, onPress, tipo = "normal" }) {
  const peligro = tipo === "peligro";
  return (
    <Pressable onPress={onPress} style={[estilos.boton, peligro && estilos.botonPeligro]}>
      <Text style={[estilos.botonTexto, peligro && { color: COLORES.rojo }]}>{texto}</Text>
    </Pressable>
  );
}

// Pantalla de la ruta del día: dibuja la lista enlazada y permite
// agregar, insertar, buscar y eliminar paradas.
export default function Ruta({ lista, refrescar, reemplazar }) {
  const [idPedido, setIdPedido] = useState("");
  const [tienda, setTienda] = useState("");
  const [zona, setZona] = useState("");
  const [cajas, setCajas] = useState("");
  const [referencia, setReferencia] = useState("");
  const [textoPegado, setTextoPegado] = useState("");
  const [mensaje, setMensaje] = useState(null); // { texto, tipo: "ok" | "error" }
  const [resaltado, setResaltado] = useState({ id: null, tipo: "nuevo" });

  const paradas = lista.mostrar();

  function avisar(texto, tipo = "ok") {
    setMensaje({ texto, tipo });
  }

  // Lee y valida el formulario; devuelve la parada o null si hay un error.
  function leerParada() {
    const id = idPedido.trim();
    const nombre = tienda.trim();
    const n = Number(cajas);
    if (id === "" || nombre === "") {
      avisar("Escribe el ID del pedido y la tienda.", "error");
      return null;
    }
    if (!Number.isInteger(n) || n <= 0) {
      avisar("La cantidad de cajas debe ser un número entero mayor que 0.", "error");
      return null;
    }
    if (paradas.some((p) => p.idPedido === id)) {
      avisar("Ya existe una parada con el pedido " + id + ".", "error");
      return null;
    }
    return {
      ordenParada: lista.tamano() + 1,
      idPedido: id,
      tienda: nombre,
      zona: zona.trim() === "" ? "-" : zona.trim(),
      cantidadCajas: n,
    };
  }

  function limpiarFormulario() {
    setIdPedido("");
    setTienda("");
    setZona("");
    setCajas("");
  }

  function agregarAlInicio() {
    const p = leerParada();
    if (!p) return;
    lista.agregarAlInicio(p);
    setResaltado({ id: p.idPedido, tipo: "nuevo" });
    avisar("Se agregó " + p.idPedido + " al inicio de la ruta.");
    limpiarFormulario();
    refrescar();
  }

  function agregarAlFinal() {
    const p = leerParada();
    if (!p) return;
    lista.agregarAlFinal(p);
    setResaltado({ id: p.idPedido, tipo: "nuevo" });
    avisar("Se agregó " + p.idPedido + " al final de la ruta.");
    limpiarFormulario();
    refrescar();
  }

  function insertarDespuesDe() {
    const ref = referencia.trim();
    if (ref === "") {
      avisar("Escribe la referencia (ID de pedido o tienda) después de la cual insertar.", "error");
      return;
    }
    const p = leerParada();
    if (!p) return;
    if (!lista.insertarDespuesDe(ref, p)) {
      avisar("No existe la referencia \"" + ref + "\". No se insertó nada.", "error");
      return;
    }
    setResaltado({ id: p.idPedido, tipo: "nuevo" });
    avisar("Se insertó " + p.idPedido + " después de \"" + ref + "\".");
    limpiarFormulario();
    refrescar();
  }

  function buscar() {
    const ref = referencia.trim();
    if (ref === "") {
      avisar("Escribe el ID de pedido o la tienda a buscar.", "error");
      return;
    }
    const encontrada = lista.buscar(ref);
    if (encontrada === null) {
      setResaltado({ id: null, tipo: "nuevo" });
      avisar("No se encontró \"" + ref + "\".", "error");
      return;
    }
    setResaltado({ id: encontrada.idPedido, tipo: "encontrado" });
    avisar("Encontrada: " + encontrada.idPedido + " (" + encontrada.tienda + ").");
  }

  function eliminar() {
    const ref = referencia.trim();
    if (ref === "") {
      avisar("Escribe el ID de pedido o la tienda a eliminar.", "error");
      return;
    }
    const encontrada = lista.buscar(ref);
    if (!lista.eliminar(ref)) {
      avisar("No existe \"" + ref + "\". No se eliminó nada.", "error");
      return;
    }
    setResaltado({ id: null, tipo: "nuevo" });
    avisar("Se eliminó " + encontrada.idPedido + " (" + encontrada.tienda + ").", "error");
    setReferencia("");
    refrescar();
  }

  function cargarEjemplo() {
    reemplazar(construirLista(RUTA_EJEMPLO));
    setResaltado({ id: null, tipo: "nuevo" });
    avisar("Se cargaron los datos de ejemplo.");
  }

  function cargarTextoPegado() {
    const nueva = construirLista(textoPegado);
    if (nueva.estaVacia()) {
      avisar("No se encontraron paradas válidas en el texto pegado.", "error");
      return;
    }
    reemplazar(nueva);
    setResaltado({ id: null, tipo: "nuevo" });
    avisar("Se cargaron " + nueva.tamano() + " paradas del texto pegado.");
  }

  function vaciar() {
    reemplazar(new ListaEnlazada());
    setResaltado({ id: null, tipo: "nuevo" });
    avisar("La ruta quedó vacía.");
  }

  return (
    <ScrollView style={estilos.pantalla} contentContainerStyle={estilos.contenido} keyboardShouldPersistTaps="handled">
      <Text style={estilos.titulo}>Ruta del día</Text>
      <Text style={estilos.resumen}>
        Paradas: {lista.tamano()}   |   Cajas totales: {lista.contarRecursivo()}
      </Text>

      <ListaDibujada paradas={paradas} resaltadoId={resaltado.id} tipoResaltado={resaltado.tipo} />

      {mensaje && (
        <View style={[estilos.mensaje, mensaje.tipo === "error" && estilos.mensajeError]}>
          <Text style={{ color: mensaje.tipo === "error" ? COLORES.rojo : COLORES.verde }}>{mensaje.texto}</Text>
        </View>
      )}

      <OrdenCargaLista alReves={lista.mostrarAlReves()} ruta={paradas} />
      <Text style={estilos.seccion}>Nueva parada</Text>
      <TextInput style={estilos.input} placeholder="ID del pedido (ej. P009)" value={idPedido} onChangeText={setIdPedido} autoCapitalize="characters" />
      <TextInput style={estilos.input} placeholder="Tienda" value={tienda} onChangeText={setTienda} />
      <TextInput style={estilos.input} placeholder="Zona (opcional)" value={zona} onChangeText={setZona} />
      <TextInput style={estilos.input} placeholder="Cantidad de cajas" value={cajas} onChangeText={setCajas} keyboardType="number-pad" />
      <View style={estilos.fila}>
        <Boton texto="Agregar al inicio" onPress={agregarAlInicio} />
        <Boton texto="Agregar al final" onPress={agregarAlFinal} />
      </View>

      <Text style={estilos.seccion}>Referencia (ID de pedido o tienda)</Text>
      <TextInput style={estilos.input} placeholder="Ej. P002 o Mini Super El Ahorro" value={referencia} onChangeText={setReferencia} />
      <View style={estilos.fila}>
        <Boton texto="Insertar después de" onPress={insertarDespuesDe} />
        <Boton texto="Buscar" onPress={buscar} />
        <Boton texto="Eliminar" onPress={eliminar} tipo="peligro" />
      </View>

      <Text style={estilos.seccion}>Datos</Text>
      <View style={estilos.fila}>
        <Boton texto="Cargar datos de ejemplo" onPress={cargarEjemplo} />
        <Boton texto="Vaciar ruta" onPress={vaciar} tipo="peligro" />
      </View>
      <TextInput
        style={[estilos.input, { height: 90, textAlignVertical: "top" }]}
        placeholder="Pega aquí el contenido de ruta.txt"
        value={textoPegado}
        onChangeText={setTextoPegado}
        multiline
      />
      <Boton texto="Cargar texto pegado" onPress={cargarTextoPegado} />
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: COLORES.fondo },
  contenido: { padding: 14, paddingBottom: 40 },
  titulo: { fontSize: 20, fontWeight: "bold", color: COLORES.texto },
  resumen: { color: COLORES.textoSuave, marginVertical: 6 },
  seccion: { fontWeight: "bold", color: COLORES.texto, marginTop: 18, marginBottom: 6 },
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
  botonPeligro: { backgroundColor: COLORES.rojoClaro, borderColor: COLORES.rojo },
  botonTexto: { color: COLORES.verde, fontWeight: "600" },
  mensaje: {
    backgroundColor: COLORES.verdeClaro,
    borderRadius: 6,
    padding: 10,
    marginTop: 10,
  },
  mensajeError: { backgroundColor: COLORES.rojoClaro },
});