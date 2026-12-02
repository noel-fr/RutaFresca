
import { View, Text, Button } from "react-native";

export default function TenderoScreen({ navegar }) {
    return (
        <View>
            <Text>Modo tendero</Text>

            <Button
                title="Mi pedido"
                onPress={() => navegar("Pedido")}
            />

            <Button
                title="Mis avisos"
                onPress={() => navegar("Avisos")}
            />
        </View>
    );
}
