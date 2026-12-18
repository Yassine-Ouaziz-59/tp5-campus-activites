import { Stack, router, useLocalSearchParams } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { activites } from "../../../data/activites";

export default function DetailActiviteScreen() {
  // كنقراو id من الرابط
  const { id } = useLocalSearchParams<{ id: string }>();
  const activite = activites.find((item) => item.id === id);

  // هاد الوظيفة كتخلي زر الرجوع يخدم حتى إلا دخلنا مباشرة
  const handleRetour = () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }
    router.replace("/activites");
  };

  if (!activite) {
    return (
      <View style={styles.page}>
        <Stack.Screen
          options={{
            title: "Activité introuvable",
            headerLeft: () => (
              <Pressable onPress={handleRetour} style={styles.retourBouton}>
                <Text style={styles.retourTexte}>Retour</Text>
              </Pressable>
            ),
          }}
        />
        <View style={styles.erreurBox}>
          <Text style={styles.erreurTitre}>Activité introuvable</Text>
          <Text style={styles.erreurTexte}>
            Aucun résultat pour l&apos;identifiant &quot;{id}&quot;. Vérifie le lien ou reviens à la liste.
          </Text>
          <Pressable style={styles.bouton} onPress={handleRetour}>
            <Text style={styles.boutonTexte}>Retour à la liste</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  const placesRestantes = activite.capacite - activite.inscrits;
  const estComplet = placesRestantes === 0;

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Stack.Screen
        options={{
          title: activite.titre,
          headerLeft: () => (
            <Pressable onPress={handleRetour} style={styles.retourBouton}>
              <Text style={styles.retourTexte}>Retour</Text>
            </Pressable>
          ),
        }}
      />

      <Text style={styles.categorie}>{activite.categorie}</Text>
      <Text style={styles.titre}>{activite.titre}</Text>

      <View style={[styles.statutBox, estComplet ? styles.statutComplet : styles.statutLibre]}>
        <Text style={[styles.statutTexte, estComplet ? styles.statutCompletTexte : styles.statutLibreTexte]}>
          {estComplet ? "Complet" : `${placesRestantes} place${placesRestantes > 1 ? "s" : ""} libre${placesRestantes > 1 ? "s" : ""}`}
        </Text>
      </View>

      <View style={styles.carte}>
        <View style={styles.ligne}>
          <Text style={styles.label}>Lieu</Text>
          <Text style={styles.valeur}>{activite.lieu}</Text>
        </View>
        <View style={styles.ligne}>
          <Text style={styles.label}>Description</Text>
          <Text style={styles.valeur}>{activite.description}</Text>
        </View>
        <View style={styles.ligne}>
          <Text style={styles.label}>Capacité</Text>
          <Text style={styles.valeur}>{activite.capacite} personnes</Text>
        </View>
        <View style={styles.ligne}>
          <Text style={styles.label}>Inscrits</Text>
          <Text style={styles.valeur}>{activite.inscrits}</Text>
        </View>
        <View style={[styles.ligne, styles.ligneDerniere]}>
          <Text style={styles.label}>Places restantes</Text>
          <Text style={styles.valeur}>{placesRestantes}</Text>
        </View>
      </View>

      <Pressable style={styles.bouton} onPress={handleRetour}>
        <Text style={styles.boutonTexte}>Retour à la liste</Text>
      </Pressable>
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
  retourBouton: {
    paddingVertical: 6,
    paddingRight: 10,
  },
  retourTexte: {
    color: "#1E5AA8",
    fontSize: 16,
    fontWeight: "600",
  },
  categorie: {
    fontSize: 13,
    fontWeight: "700",
    color: "#1E5AA8",
    textTransform: "uppercase",
    marginBottom: 6,
  },
  titre: {
    fontSize: 30,
    fontWeight: "800",
    color: "#16324F",
    marginBottom: 14,
  },
  statutBox: {
    alignSelf: "flex-start",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    marginBottom: 20,
  },
  statutLibre: {
    backgroundColor: "#DDF7E7",
  },
  statutComplet: {
    backgroundColor: "#FDE2E2",
  },
  statutTexte: {
    fontSize: 14,
    fontWeight: "700",
  },
  statutLibreTexte: {
    color: "#1E7A45",
  },
  statutCompletTexte: {
    color: "#B42318",
  },
  carte: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#DCE6F2",
    marginBottom: 20,
  },
  ligne: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#EDF1F5",
  },
  ligneDerniere: {
    borderBottomWidth: 0,
    paddingBottom: 0,
  },
  label: {
    fontSize: 13,
    fontWeight: "700",
    color: "#5A6D7D",
    marginBottom: 4,
    textTransform: "uppercase",
  },
  valeur: {
    fontSize: 16,
    color: "#1F2D3A",
    lineHeight: 22,
  },
  bouton: {
    backgroundColor: "#1E5AA8",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  boutonTexte: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  erreurBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "#F2D6D6",
    marginTop: 30,
  },
  erreurTitre: {
    fontSize: 22,
    fontWeight: "800",
    color: "#B42318",
    marginBottom: 8,
  },
  erreurTexte: {
    fontSize: 15,
    color: "#4F6272",
    lineHeight: 22,
    marginBottom: 16,
  },
});
