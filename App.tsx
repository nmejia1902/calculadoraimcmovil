import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { ImcProvider, useImc } from "./src/context/ImcContext";
import ResultadoImc from "./src/components/ResultadoImc";

function Contenido() {
  const {
    peso,
    altura,
    subirPeso,
    bajarPeso,
    subirAltura,
    bajarAltura,
  } = useImc();

  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Calculadora IMC</Text>

      <Text style={styles.label}>Peso (kg)</Text>
      <Text>{peso}</Text>

      <View style={styles.fila}>
        <TouchableOpacity style={styles.boton} onPress={bajarPeso}>
          <Text>- 1 kg</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.boton} onPress={subirPeso}>
          <Text>+ 1 kg</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.label}>Altura (m)</Text>
      <Text>{altura}</Text>

      <View style={styles.fila}>
        <TouchableOpacity style={styles.boton} onPress={bajarAltura}>
          <Text>- 1 cm</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.boton} onPress={subirAltura}>
          <Text>+ 1 cm</Text>
        </TouchableOpacity>
      </View>

      <ResultadoImc />
    </View>
  );
}

export default function App() {
  return (
    <ImcProvider>
      <Contenido />
    </ImcProvider>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  titulo: {
    fontSize: 22,
    marginBottom: 20,
  },
  label: {
    marginTop: 15,
    fontSize: 16,
  },
  fila: {
    flexDirection: "row",
    gap: 10,
    marginTop: 10,
  },
  boton: {
      paddingVertical: 26,
      paddingHorizontal: 36,
      borderRadius: 6,
    backgroundColor: "#5d8ae6",
  },
});
