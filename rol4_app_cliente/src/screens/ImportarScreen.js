
import { useState } from "react";
import { View, Text, TextInput, Button, ScrollView, Alert} from "react-native";
import { FileUp } from "lucide-react-native";
import { estilosPantalla as styles } from "../tema/estilosPantalla";
import BotonPrimario from "../componentes/BotonPrimario";


export default function ImportarScreen({ importarDatos }) {

    const [textoRuta, setTextoRuta] = useState("");
    const [textoEntregas, setTextoEntregas] = useState("");

    // Envía los textos al componente principal.
    function importar() {
        try {
            importarDatos(textoRuta, textoEntregas);

            Alert.alert(
                "Importación exitosa",
                "Los datos se cargaron correctamente."
            );

        } catch (error) {
            Alert.alert(
                "Error de importación",
                error.message
            );
        }
    }

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.contenido}
            keyboardShouldPersistTaps="handled"
        >
            <Text style={styles.titulo}>
                Importar datos
            </Text>

            <Text style={styles.descripcion}>
                Pega el contenido de los archivos
                generados por los otros módulos.
            </Text>

            <Text style={styles.etiqueta}>
                ruta.txt — Rol 3
            </Text>

            <TextInput
                style={styles.campo}
                multiline
                value={textoRuta}
                onChangeText={setTextoRuta}
                placeholder="Contenido de ruta.txt"
                autoCorrect={false}
                autoCapitalize="none"
            />

            <Text style={styles.etiqueta}>
                entregas.txt — Rol 2
            </Text>

            <TextInput
                style={styles.campo}
                multiline
                value={textoEntregas}
                onChangeText={setTextoEntregas}
                placeholder="Contenido de entregas.txt"
                autoCorrect={false}
                autoCapitalize="none"
            />

            <Text style={styles.descripcion}>
                La importación reemplazará la ruta,
                las entregas y los avisos actuales.
            </Text>

            <View style={styles.boton}>
                <Button
                    title="Importar datos"
                    icono={FileUp}
                    onPress={importar}
                    disabled={!textoRuta.trim()}
                />
            </View>

        </ScrollView>
    );
}

