import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Presiona el botón para realizar una donación de $67,00</Text>
      <Button
        title="DONAR"
        onPress={() => Alert.alert('¡Hola!', 'Bienvenido a mi aplicación')}
      />
    </View>
  );
}