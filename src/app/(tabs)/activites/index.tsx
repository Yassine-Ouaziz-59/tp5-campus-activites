import { router, useLocalSearchParams } from "expo-router";
import { FlatList, StyleSheet, Text, View } from "react-native";
import CarteActivite from "../../../components/CarteActivite";
import { activites } from "../../../data/activites";

export default function ActivitesScreen() {
  // كنقراو الفلاتر من الرابط
  const params = useLocalSearchParams<{ categorie?: string; disponibles?: string }>();
  const categorie = typeof params.categorie === "string" ? params.categorie : undefined;
  const disponibles = typeof params.disponibles === "string" ? params.disponibles : undefined;

  // كنصفيو نسخة من الليست بلا مانبدلو الأصل
  const activitesFiltrees = activites.filter((item) => {
    const placesRestantes = item.capacite - item.inscrits;

    if (categorie && item.categorie !== categorie) {
      return false;
    }

    if (disponibles === "1" && placesRestantes === 0) {
      return false;
    }

    return true;
  });

  return (
    <View style={styles.page}>
      <Text style={styles.titre}>Liste des activités</Text>
      <Text style={styles.sousTitre}>
        {activitesFiltrees.length} activité{activitesFiltrees.length > 1 ? "s" : ""} affichée
        {activitesFiltrees.length > 1 ? "s" : ""}
      </Text>

      <FlatList
        data={activitesFiltrees}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.liste}
        renderItem={({ item }) => (
          <CarteActivite
            activite={item}
            onPress={() => router.push(`/activites/${item.id}`)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.vide}>
            <Text style={styles.videTitre}>Aucune activité trouvée</Text>
            <Text style={styles.videTexte}>
              Aucun résultat pour ce filtre. Essaie un autre choix.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#F3F7FB",
    padding: 16,
  },
  titre: {
    fontSize: 24,
    fontWeight: "800",
    color: "#16324F",
    marginBottom: 4,
  },
  sousTitre: {
    fontSize: 14,
    color: "#5A6D7D",
    marginBottom: 14,
  },
  liste: {
    paddingBottom: 24,
  },
  vide: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 20,
    borderWidth: 1,
    borderColor: "#DCE6F2",
    marginTop: 20,
  },
  videTitre: {
    fontSize: 17,
    fontWeight: "700",
    color: "#16324F",
    marginBottom: 6,
  },
  videTexte: {
    fontSize: 14,
    color: "#5A6D7D",
    lineHeight: 20,
  },
});
