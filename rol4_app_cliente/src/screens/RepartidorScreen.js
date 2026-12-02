
import { View, Text, Button } from "react-native";

export default function RepartidorScreen({ navegar }) {
    return (
        <View>
            <Text>Modo repartidor</Text>

            <Button
                title="Paradas pendientes"
                onPress={() => navegar("Paradas")}
            />

            <Button
                title="Entregas"
                onPress={() => navegar("Entregas")}
            />
        </View>
    );
}
