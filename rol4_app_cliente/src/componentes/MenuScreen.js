
import {
    View,
    Text,
    Pressable,
    ScrollView,
    StyleSheet,
} from "react-native";

import {
    Truck,
    Store,
    FileUp,
    ClipboardCheck,
    ChartBar,
    MapPin,
    PackageCheck,
    Package,
    Bell,
    ChevronRight,
} from "lucide-react-native";

import { colores } from "../tema/colores";

// Asocia cada pantalla con su icono.
const iconos = {
    Repartidor: Truck,
    Tendero: Store,
    Importar: FileUp,
    Pruebas: ClipboardCheck,
    BigO: ChartBar,
    Paradas: MapPin,
    Entregas: PackageCheck,
    Pedido: Package,
    Avisos: Bell,
};

// Tarjeta reutilizable de navegación.
function OpcionMenu({ opcion, navegar }) {

    const Icono = iconos[opcion.destino] ?? Package;

    return (
        <Pressable
            style={styles.opcion}
            onPress={() => navegar(opcion.destino)}
            accessibilityRole="button"
        >
            <View style={styles.simbolo}>
                <Icono
                    size={25}
                    color={colores.primario}
                    strokeWidth={2}
                />
            </View>

            <View style={styles.info}>
                <Text style={styles.nombre}>
                    {opcion.titulo}
                </Text>

                <Text style={styles.descripcion}>
                    {opcion.descripcion}
                </Text>
            </View>

            <ChevronRight
                size={23}
                color={colores.secundario}
            />
        </Pressable>
    );
}

export default function MenuScreen({
    etiqueta,
    titulo,
    subtitulo,
    opciones,
    herramientas = [],
    navegar,
    children,
}) {
    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.contenido}
        >
            <View style={styles.encabezado}>

                <Text style={styles.marca}>RF</Text>

                <Text style={styles.etiqueta}>
                    {etiqueta}
                </Text>

                <Text style={styles.titulo}>
                    {titulo}
                </Text>

                <Text style={styles.subtitulo}>
                    {subtitulo}
                </Text>

            </View>

            {/* Contenido adicional de cada menú */}
            {children}

            <Text style={styles.seccion}>
                Selecciona una opción
            </Text>

            {opciones.map(opcion => (
                <OpcionMenu
                    key={opcion.destino}
                    opcion={opcion}
                    navegar={navegar}
                />
            ))}

            {herramientas.length > 0 && (
                <>
                    <Text style={styles.seccion}>
                        Herramientas académicas
                    </Text>

                    {herramientas.map(opcion => (
                        <OpcionMenu
                            key={opcion.destino}
                            opcion={opcion}
                            navegar={navegar}
                        />
                    ))}
                </>
            )}

            <Text style={styles.pie}>
                RutaFresca · CEUTEC · Grupo 2
            </Text>

        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colores.fondo,
    },
    contenido: {
        padding: 16,
        paddingBottom: 30,
    },
    encabezado: {
        backgroundColor: colores.primario,
        padding: 24,
        borderRadius: 20,
        marginBottom: 20,
        gap: 8,
    },
    marca: {
        color: colores.primario,
        backgroundColor: colores.blanco,
        fontWeight: "bold",
        fontSize: 24,
        alignSelf: "flex-start",
        padding: 12,
        borderRadius: 12,
        marginBottom: 8,
    },
    etiqueta: {
        color: colores.verdeClaro,
        fontSize: 12,
        fontWeight: "bold",
        letterSpacing: 1,
    },
    titulo: {
        color: colores.blanco,
        fontSize: 30,
        fontWeight: "bold",
    },
    subtitulo: {
        color: colores.verdeClaro,
        fontSize: 15,
        lineHeight: 22,
    },
    seccion: {
        color: colores.texto,
        fontSize: 17,
        fontWeight: "bold",
        marginVertical: 14,
    },
    opcion: {
        backgroundColor: colores.blanco,
        flexDirection: "row",
        alignItems: "center",
        padding: 16,
        borderRadius: 14,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: colores.borde,
        elevation: 2,
        gap: 12,
    },
    simbolo: {
        backgroundColor: colores.verdeClaro,
        width: 48,
        height: 48,
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
    },
    letra: {
        color: colores.primario,
        fontWeight: "bold",
        fontSize: 19,
    },
    info: {
        flex: 1,
        gap: 4,
    },
    nombre: {
        color: colores.texto,
        fontWeight: "bold",
        fontSize: 16,
    },
    descripcion: {
        color: colores.textoSecundario,
        fontSize: 13,
    },
    flecha: {
        color: colores.secundario,
        fontSize: 30,
    },
    pie: {
        textAlign: "center",
        color: colores.textoSecundario,
        fontSize: 12,
        marginTop: 24,
    },
});
