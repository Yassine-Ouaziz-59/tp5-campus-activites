import { Pressable, StyleSheet, Text, View } from "react-native";
import { Activite } from "../data/activites";

type Props = {
  activite: Activite;
  onPress: () => void;
};

// هاد المكون كيعرض كارتة وحدة ديال النشاط
export default function CarteActivite({ activite, onPress }: Props) {
  const placesRestantes = activite.capacite - activite.inscrits;
  const estComplet = placesRestantes === 0;

  return (
    <Pressable style={styles.carte} onPress={onPress}>
      <View style={styles.entete}>
        <Text style={styles.titre}>{activite.titre}</Text>
        <Text style={[styles.badge, estComplet ? styles.badgeComplet : styles.badgeLibre]}>
          {estComplet ? "Complet" : `${placesRestantes} places libres`}
        </Text>
      </View>
      <Text style={styles.categorie}>{activite.categorie}</Text>
      <Text style={styles.places}>
        {estComplet ? "Aucune place restante" : `${placesRestantes} place${placesRestantes > 1 ? "s" : ""} restante${placesRestantes > 1 ? "s" : ""}`}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  carte: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#DCE6F2",
  },
  entete: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 10,
  },
  titre: {
    flex: 1,
    fontSize: 17,
    fontWeight: "700",
    color: "#16324F",
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    fontSize: 12,
    fontWeight: "700",
    overflow: "hidden",
  },
  badgeLibre: {
    backgroundColor: "#DDF7E7",
    color: "#1E7A45",
  },
  badgeComplet: {
    backgroundColor: "#FDE2E2",
    color: "#B42318",
  },
  categorie: {
    marginTop: 8,
    fontSize: 14,
    color: "#4F6B85",
    textTransform: "capitalize",
  },
  places: {
    marginTop: 6,
    fontSize: 14,
    color: "#2E3A45",
  },
});
