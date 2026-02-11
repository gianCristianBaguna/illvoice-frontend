import { Stack } from "expo-router";
import  FontProvider from "../assets/constants/montserrat";

export default function RootLayout() {
  return (
  <FontProvider>
    <Stack screenOptions={{ headerShown: false }} />;
  </FontProvider>)
}
