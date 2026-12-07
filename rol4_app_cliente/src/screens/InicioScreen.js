
import { View, Text, Button } from "react-native";

export default function InicioScreen({ navegar }) {
    return (
        <View>
            <Text>RutaFresca</Text>
            <Text>Selecciona tu modo de acceso</Text>

            <Button
                title="Modo repartidor"
                onPress={() => navegar("Repartidor")}
            />

            <Button
                title="Modo tendero"
                onPress={() => navegar("Tendero")}
            />

            <Button
                title="Pruebas de estructuras"
                onPress={() => navegar("Pruebas")}
            />

            <Button
                title="Experimento Big O"
                onPress={() => navegar("BigO")}
            />
        </View>
    );
}
