
import { StyleSheet } from "react-native";
import { colores } from "./colores";

// Estilos compartidos de las pantallas de RutaFresca.
export const estilosPantalla = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: colores.fondo,
    },

    contenido: {
        padding: 16,
        paddingBottom: 30,
    },

    titulo: {
        fontSize: 28,
        fontWeight: "bold",
        color: colores.primario,
        marginBottom: 16,
    },

    subtitulo: {
        fontSize: 18,
        fontWeight: "bold",
        color: colores.texto,
        marginVertical: 12,
    },

    descripcion: {
        color: colores.textoSecundario,
        fontSize: 15,
        lineHeight: 22,
        marginBottom: 15,
    },

    tarjeta: {
        backgroundColor: colores.blanco,
        padding: 18,
        borderRadius: 14,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: colores.borde,
        elevation: 2,
        gap: 8,
    },

    destacada: {
        backgroundColor: colores.verdeClaro,
        padding: 20,
        borderRadius: 16,
        marginBottom: 16,
        gap: 10,
    },

    resumen: {
        backgroundColor: colores.verdeClaro,
        padding: 20,
        borderRadius: 16,
        marginVertical: 10,
        gap: 8,
    },

    resumenTexto: {
        backgroundColor: colores.verdeClaro,
        color: colores.primario,
        fontSize: 18,
        fontWeight: "bold",
        padding: 20,
        borderRadius: 14,
        marginBottom: 16,
    },

    negrita: {
        fontWeight: "bold",
        fontSize: 16,
        color: colores.texto,
    },

    cantidad: {
        fontSize: 36,
        color: colores.primario,
        fontWeight: "bold",
    },

    frente: {
        color: colores.secundario,
        fontSize: 12,
        fontWeight: "bold",
        backgroundColor: colores.verdeClaro,
        padding: 6,
        borderRadius: 6,
        alignSelf: "flex-start",
    },

    estado: {
        color: colores.secundario,
        fontWeight: "bold",
        fontSize: 16,
    },

    estadoPendiente: {
        color: colores.advertencia,
        fontWeight: "bold",
        fontSize: 16,
    },

    boton: {
        marginVertical: 12,
    },

    opcion: {
        backgroundColor: colores.blanco,
        padding: 16,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: colores.borde,
        marginBottom: 10,
        gap: 5,
    },

    seleccionado: {
        backgroundColor: colores.verdeClaro,
        borderColor: colores.secundario,
    },

    fondoBarra: {
        height: 12,
        backgroundColor: colores.borde,
        borderRadius: 8,
        overflow: "hidden",
    },

    barra: {
        height: 12,
        backgroundColor: colores.exito,
    },

    etiqueta: {
        color: colores.texto,
        fontSize: 16,
        fontWeight: "bold",
        marginBottom: 8,
    },

    campo: {
        backgroundColor: colores.blanco,
        color: colores.texto,
        borderWidth: 1,
        borderColor: colores.borde,
        borderRadius: 12,
        padding: 16,
        minHeight: 150,
        textAlignVertical: "top",
        marginBottom: 20,
        fontSize: 14,
    },
});
