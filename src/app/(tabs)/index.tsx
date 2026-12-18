import { Link } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { activites } from "../../data/activites";

export default function AccueilScreen() {
  // كنحسبو الإحصائيات من ليستة الأنشطة
  const nombreActivites = activites.length;
  const activitesCompletes = activites.filter(
    (item) => item.capacite - item.inscrits === 0
  ).length;
  const activitesAvecPlaces = activites.filter(
    (item) => item.capacite - item.inscrits > 0
  ).length;
  const totalPlacesRestantes = activites.reduce(
    (total, item) => total + (item.capacite - item.inscrits),
    0
  );

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Text style={styles.surTitre}>FSA — Vie étudiante</Text>
      <Text style={styles.titre}>CampusActivités</Text>
      <Text style={styles.description}>
        Consulte le programme des activités du campus et ouvre le détail de chaque activité.
      </Text>

      <View style={styles.resume}>
        <View style={styles.ligneStat}>
          <Text style={styles.valeur}>{nombreActivites}</Text>
          <Text style={styles.libelle}>activités</Text>
        </View>
        <View style={styles.ligneStat}>
          <Text style={styles.valeur}>{activitesCompletes}</Text>
          <Text style={styles.libelle}>complète</Text>
        </View>
        <View style={styles.ligneStat}>
          <Text style={styles.valeur}>{activitesAvecPlaces}</Text>
          <Text style={styles.libelle}>avec des places</Text>
        </View>
        <View style={styles.ligneStat}>
          <Text style={styles.valeur}>{totalPlacesRestantes}</Text>
          <Text style={styles.libelle}>places restantes</Text>
        </View>
      </View>

      <Text style={styles.sectionTitre}>Accès rapide</Text>

      <Link href="/activites" asChild>
        <Pressable style={styles.boutonPrincipal}>
          <Text style={styles.boutonPrincipalTexte}>Toutes les activités</Text>
        </Pressable>
      </Link>

      <Link
        href={{ pathname: "/activites", params: { categorie: "atelier", disponibles: "1" } }}
        asChild
      >
        <Pressable style={styles.boutonSecondaire}>
          <Text style={styles.boutonSecondaireTexte}>Ateliers disponibles</Text>
        </Pressable>
      </Link>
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
  surTitre: {
    fontSize: 13,
    fontWeight: "700",
    color: "#1E5AA8",
    textTransform: "uppercase",
    marginBottom: 6,
  },
  titre: {
    fontSize: 32,
    fontWeight: "800",
    color: "#16324F",
    marginBottom: 10,
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    color: "#4F6272",
    marginBottom: 20,
  },
  resume: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: "#DCE6F2",
    marginBottom: 24,
  },
  ligneStat: {
    flexDirection: "row",
    alignItems: "baseline",
    marginBottom: 10,
  },
  valeur: {
    fontSize: 24,
    fontWeight: "800",
    color: "#1E5AA8",
    width: 48,
  },
  libelle: {
    fontSize: 16,
    color: "#2E3A45",
  },
  sectionTitre: {
    fontSize: 18,
    fontWeight: "700",
    color: "#16324F",
    marginBottom: 12,
  },
  boutonPrincipal: {
    backgroundColor: "#1E5AA8",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 12,
  },
  boutonPrincipalTexte: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  boutonSecondaire: {
    backgroundColor: "#E8F1FB",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#B9D3EE",
  },
  boutonSecondaireTexte: {
    color: "#1E5AA8",
    fontSize: 16,
    fontWeight: "700",
  },
});
