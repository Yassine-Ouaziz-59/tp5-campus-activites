import { Stack } from "expo-router";

// هادا الـ layout الرئيسي فيه Stack باش التبويبات يخدمو مزيان
export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}
