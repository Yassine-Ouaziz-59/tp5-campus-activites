import { Stack } from "expo-router";

// هادا Stack ديال قسم الأنشطة باش ننتاقلو بين الليست والتفاصيل
export default function ActivitesLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Activités", headerTitleAlign: "center" }} />
      <Stack.Screen name="[id]" options={{ title: "Détail de l'activité" }} />
    </Stack>
  );
}
