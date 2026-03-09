import { StyleSheet, View, Text, Button } from "react-native";
import { useState, useEffect } from "react";

export default function HomeScreen({ navigation }) {
  // primer Hook: manejo de estado
  // params contador
  const [contador, setContador] = useState(0);
  // segundo Hook: ciclo de vida del componente
  useEffect(() => {
    console.log("Pantalla cargada");
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Contador: {contador}</Text>

      <View style={styles.buttonContainer}>
        <Button title="Incrementar" onPress={() => setContador(contador + 1)} />

        <Button
          title="Ir a detalles"
          // Uso de Params Se envía 'contador' entre pantallas.
          onPress={() => navigation.navigate("Detail", { valor: contador })}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 10,
  },
  text: {
    fontSize: 16,
    marginVertical: 10,
  },
});
