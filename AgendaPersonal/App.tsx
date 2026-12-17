import React from 'react';
import { StyleSheet, Text, View, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Mi agenda</Text>
      <Text style={styles.nombre}>Paula Mendoza</Text>

      <View style={styles.boton}>
        <Button
          title="Clases"
          onPress={() =>
            Alert.alert('Clases', 'Hoy tengo Física, Matemática e Informática.')
          }
        />
      </View>

      <View style={styles.boton}>
        <Button
          title="Actividades"
          onPress={() =>
            Alert.alert('Actividades', 'Entrenar en el gym y terminar los retos de React Native.')
          }
        />
      </View>

      <View style={styles.boton}>
        <Button
          title="Recordatorios"
          onPress={() =>
            Alert.alert('Recordatorios', 'Subir las tareas a la plataforma antes de la noche.')
          }
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  nombre: {
    fontSize: 18,
    marginBottom: 24,
    color: '#555',
  },
  boton: {
    marginVertical: 8,
    width: 200,
  },
});