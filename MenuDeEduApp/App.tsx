import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>EDUAPP</Text>
      <Text>Menú principal</Text>
      <Button title="mandar saludo"
        onPress={() => Alert.alert('Cursos', 'Aquí estarán tus cursos')} />
      <Button title="mandar plata"
        onPress={() => Alert.alert('Tareas', 'Aquí estarán tus tareas')} />
      <Button title="mandar otro dia"
        onPress={() => Alert.alert('Perfil', 'Aquí estará tu perfil')} />
    </View>
  );
}