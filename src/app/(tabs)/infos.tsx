import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function InfosScreen() {
  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Text style={styles.titre}>Informations</Text>

      <View style={styles.carte}>
        <Text style={styles.label}>Établissement</Text>
        <Text style={styles.valeur}>Faculté des Sciences Appliquées — Ouarzazate</Text>
      </View>

      <View style={styles.carte}>
        <Text style={styles.label}>Module</Text>
        <Text style={styles.valeur}>IAIL S5 — Développement mobile</Text>
      </View>

      <View style={styles.carte}>
        <Text style={styles.label}>Application</Text>
        <Text style={styles.valeur}>CampusActivités</Text>
      </View>

      <View style={styles.note}>
        <Text style={styles.noteTitre}>Rappel</Text>
        <Text style={styles.noteTexte}>
          Les données de cette application sont locales. Aucun service externe n&apos;est utilisé.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    padding: 20,
    paddingBottom: 40,
    backgroundColor: "#F3F7FB",
    flexGrow: 1,
  },
  titre: {
    fontSize: 28,
    fontWeight: "800",
    color: "#16324F",
    marginBottom: 20,
  },
  carte: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: "#DCE6F2",
    marginBottom: 12,
  },
  label: {
    fontSize: 13,
    fontWeight: "700",
    color: "#5A6D7D",
    textTransform: "uppercase",
    marginBottom: 4,
  },
  valeur: {
    fontSize: 16,
    color: "#1F2D3A",
    lineHeight: 22,
  },
  note: {
    marginTop: 10,
    backgroundColor: "#E8F1FB",
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: "#B9D3EE",
  },
  noteTitre: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1E5AA8",
    marginBottom: 6,
  },
  noteTexte: {
    fontSize: 14,
    color: "#334A5E",
    lineHeight: 21,
  },
});
