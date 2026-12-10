
import { useState, useRef } from "react";
import { View, Button, StyleSheet,Pressable,Text } from "react-native";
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
import { prepararImportacion } from "./src/datos/procesarArchivos";
import BigOScreen from "./src/screens/BigOScreen";
import ImportarScreen from "./src/screens/ImportarScreen";
import { obtenerSeguimiento } from "./src/datos/seguimientoPedido";
import { crearBandejas, generarAvisos } from "./src/datos/gestorAvisos";
import { colores } from "./src/tema/colores";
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

    // Conserva las bandejas individuales de los pedidos.
    const bandejasAvisos = useRef(new Map());

    // Información de la bandeja que se muestra en pantalla.
    const [bandejaVisible, setBandejaVisible] = useState({
        avisos: [],
        cantidad: 0,
        siguienteAviso: null,
        ultimoAviso: null,
    });

    // Cola independiente para las paradas del repartidor.
    const colaParadas = useRef(null);

    // Carga las paradas una sola vez.
    if (colaParadas.current === null) {
        colaParadas.current = new ColaEnlazada();
    }

    // Estados de la ruta y las entregas.
    const [paradas, setParadas] = useState([]);
    const [entregas, setEntregas] = useState([]);

    // Información completa recibida de los otros módulos.
    const [datosImportados, setDatosImportados] = useState({
        ruta: [],
        cajasEntregadas: [],
    });

    // Identificador del pedido seleccionado por el tendero.
    const [pedidoSeleccionado, setPedidoSeleccionado] = useState(null);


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

    // Actualiza la bandeja visible del pedido seleccionado.
    function actualizarBandeja(idPedido) {

        const bandeja = bandejasAvisos.current.get(idPedido);

        setBandejaVisible({
            avisos: bandeja?.cola.mostrar() ?? [],
            cantidad: bandeja?.cola.tamano() ?? 0,
            siguienteAviso: bandeja?.cola.front() ?? null,
            ultimoAviso: bandeja?.ultimoAviso ?? null,
        });
    }

    // Lee el primer aviso del pedido seleccionado.
    function leerAviso() {

        const bandeja = bandejasAvisos.current.get(
            pedidoSeleccionado
        );

        if (!bandeja || bandeja.cola.estaVacia()) {
            return;
        }

        // Retira el aviso respetando el principio FIFO.
        bandeja.ultimoAviso = bandeja.cola.dequeue();

        actualizarBandeja(pedidoSeleccionado);
    }

    // Completa la primera parada pendiente.
    function marcarEntregado() {

        if (colaParadas.current.estaVacia()) {
            return;
        }

        // Retira la primera parada.
        const parada = colaParadas.current.dequeue();

        // Registra el pedido como entregado.
        const entrega = {
            ...parada,
            estado: "Entregado",
            cajasEntregadas: parada.cantidadCajas,
            horaEntrega: new Date().toLocaleTimeString(),
        };

        setEntregas(anteriores => [
            ...anteriores,
            entrega
        ]);

        // Obtiene las nuevas paradas pendientes.
        const nuevasParadas = colaParadas.current.mostrar();

        setParadas(nuevasParadas);

        // Genera los avisos correspondientes.
        generarAvisos(
            bandejasAvisos.current,
            nuevasParadas,
            [entrega]
        );

        // Actualiza la bandeja del tendero seleccionado.
        actualizarBandeja(pedidoSeleccionado);
    }


    // Importa y sincroniza los archivos de intercambio.
    function importarDatos(textoRuta, textoEntregas) {

        const datos = prepararImportacion(
            textoRuta,
            textoEntregas
        );

        // Construye la cola de paradas pendientes.
        const nuevaCola = new ColaEnlazada();

        for (const parada of datos.pendientes) {
            nuevaCola.enqueue(parada);
        }

        colaParadas.current = nuevaCola;

        setParadas(nuevaCola.mostrar());
        setEntregas(datos.completadas);

        // Conserva la información importada.
        setDatosImportados({
            ruta: datos.ruta,
            cajasEntregadas: datos.cajasEntregadas,
        });

        // Crea una bandeja para cada pedido.
        bandejasAvisos.current = crearBandejas(datos.ruta);

        // Genera los avisos iniciales.
        generarAvisos(
            bandejasAvisos.current,
            datos.pendientes,
            datos.completadas
        );

        // Selecciona el primer pedido pendiente.
        const idInicial =
            datos.pendientes[0]?.idPedido ??
            datos.ruta[0]?.idPedido ??
            null;

        setPedidoSeleccionado(idInicial);

        actualizarBandeja(idInicial);
    }



    // Cambia el pedido que consulta el tendero.
    function seleccionarPedido(idPedido) {

        setPedidoSeleccionado(idPedido);
        actualizarBandeja(idPedido);
    }

    // Selecciona la pantalla que se mostrará.
    function mostrarPantalla() {
        switch (pantalla) {
            case "Inicio":
                return <InicioScreen navegar={navegar} />;

            case "Repartidor":
                return (
                    <RepartidorScreen
                        navegar={navegar}
                        pendientes={paradas.length}
                        completadas={entregas.length}
                    />
                );

            case "Paradas":
                return (
                    <ParadasScreen
                        paradas={paradas}
                        cantidad={colaParadas.current.tamano()}
                        siguienteParada={colaParadas.current.front()}
                        marcarEntregado={marcarEntregado}
                        rutaCargada={datosImportados.ruta.length > 0}
                    />
                );

            case "Entregas":
                return (<EntregasScreen entregas={entregas} />);

            case "Tendero":
                return (
                    <TenderoScreen
                        navegar={navegar}
                        pedidoSeleccionado={pedidoSeleccionado}
                        cantidadAvisos={bandejaVisible.cantidad}
                    />
                );

            case "Pedido":
                return (
                    <PedidoScreen
                        ruta={datosImportados.ruta}
                        pedidoSeleccionado={pedidoSeleccionado}
                        seleccionarPedido={seleccionarPedido}
                        seguimiento={obtenerSeguimiento(
                            pedidoSeleccionado,
                            datosImportados.ruta,
                            paradas,
                            entregas
                        )}
                    />
                );

            case "Avisos":
                return (
                    <AvisosScreen
                        pedidoSeleccionado={pedidoSeleccionado}
                        avisos={bandejaVisible.avisos}
                        cantidad={bandejaVisible.cantidad}
                        siguienteAviso={bandejaVisible.siguienteAviso}
                        ultimoAviso={bandejaVisible.ultimoAviso}
                        leerAviso={leerAviso}
                    />
                );

            case "Pruebas":
                return <PruebasScreen />;

            case "BigO":
                return <BigOScreen />;

            case "Importar":
                return (
                    <ImportarScreen
                        importarDatos={importarDatos}
                    />
                );

            default:
                return <InicioScreen navegar={navegar} />;
        }
    }

    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.container}>

                {pantalla !== "Inicio" && (
                    <View style={styles.barraNavegacion}>

                        <Pressable
                            style={styles.botonAtras}
                            onPress={atras}
                        >
                            <Text style={styles.textoAtras}>
                                ← Atrás
                            </Text>
                        </Pressable>

                        <Text style={styles.marca}>
                            RutaFresca
                        </Text>

                    </View>
                )}

                <View style={styles.contenido}>
                    {mostrarPantalla()}
                </View>

            </SafeAreaView>
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colores.fondo,
    },
    contenido: {
        flex: 1,
    },
    barraNavegacion: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: colores.blanco,
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: colores.borde,
    },
    botonAtras: {
        backgroundColor: colores.verdeClaro,
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 10,
    },
    textoAtras: {
        color: colores.primario,
        fontSize: 15,
        fontWeight: "bold",
    },
    marca: {
        color: colores.primario,
        fontSize: 19,
        fontWeight: "bold",
    },
});