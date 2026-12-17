import React from 'react';
import { StyleSheet, Text, View, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Unidad Educativa Técnico Salesiano</Text>
      <Text style={styles.texto}>¡Bienvenidos a mi aplicación!</Text>

      <View style={styles.boton}>
        <Button
          title="Oferta académica"
          onPress={() => Alert.alert('Oferta académica', 'Bachillerato Técnico en Informática.')}
        />
      </View>

      <View style={styles.boton}>
        <Button
          title="Horarios"
          onPress={() => Alert.alert('Horarios', 'Lunes a viernes de 07:00 a 13:00.')}
        />
      </View>

      <View style={styles.boton}>
        <Button
          title="Contacto"
          onPress={() => Alert.alert('Contacto', 'Cuenca, Ecuador - info@uets.edu.ec')}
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
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  texto: {
    fontSize: 16,
    marginBottom: 20,
  },
  boton: {
    marginVertical: 8,
    width: 200,
  },
});