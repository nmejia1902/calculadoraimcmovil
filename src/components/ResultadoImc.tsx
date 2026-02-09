import { View, Text, StyleSheet } from "react-native";
import { useImc } from "../context/ImcContext";

export default function ResultadoImc() {
  const { imc, clasificacion } = useImc();

  return (
    <View style={styles.contenedor}>
      <Text style={styles.texto}>Indice de Masa Corporal: {imc.toFixed(2)}</Text>
      <Text style={styles.texto}>{clasificacion}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    marginTop: 40,
    alignItems: "center",
  },
  texto: {
    fontSize: 30,
    fontWeight: "500",
  },
});
