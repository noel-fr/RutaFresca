
import {
    Pressable,
    Text,
    StyleSheet,
} from "react-native";

import { colores } from "../tema/colores";

export default function BotonPrimario({
    titulo,
    onPress,
    icono: Icono,
    disabled = false,
}) {
    return (
        <Pressable
            onPress={onPress}
            disabled={disabled}
            accessibilityRole="button"
            accessibilityState={{ disabled }}
            style={({ pressed }) => [
                styles.boton,
                disabled && styles.deshabilitado,
                pressed && styles.presionado,
            ]}
        >
            {Icono && (
                <Icono
                    size={21}
                    color={colores.blanco}
                />
            )}

            <Text style={styles.texto}>
                {titulo}
            </Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    boton: {
        backgroundColor: colores.secundario,
        paddingVertical: 16,
        paddingHorizontal: 20,
        borderRadius: 12,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
    },
    texto: {
        color: colores.blanco,
        fontSize: 15,
        fontWeight: "bold",
    },
    deshabilitado: {
        backgroundColor: colores.textoSecundario,
        opacity: 0.6,
    },
    presionado: {
        opacity: 0.8,
    },
});
