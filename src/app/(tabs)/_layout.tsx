import { Tabs } from "expo-router";

// هادا layout ديال التبويبات الثلاثة
export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerTitleAlign: "center",
        tabBarActiveTintColor: "#1E5AA8",
        tabBarInactiveTintColor: "#6B7C8D",
        tabBarLabelStyle: { fontSize: 13, fontWeight: "600" },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Accueil",
          tabBarLabel: "Accueil",
        }}
      />
      <Tabs.Screen
        name="activites"
        options={{
          title: "Activités",
          tabBarLabel: "Activités",
          headerShown: false,
        }}
      />
      <Tabs.Screen
        name="infos"
        options={{
          title: "Infos",
          tabBarLabel: "Infos",
        }}
      />
    </Tabs>
  );
}
