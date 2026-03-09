import { StyleSheet, View, Text, Button } from "react-native";

export default function DetailScreen({ route }) {
  // Recepción del parámetro.
  const { valor } = route.params;

  return (
    <View style={styles.container}>
      {/* uso del parametro 'valor'*/}
      <Text style={styles.text}>Valor recibido: {valor}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 16,
  },
});
