import { StatusBar } from "expo-status-bar";
import { Slot } from "expo-router";
import Head from "expo-router/head";
import { useEffect } from "react";
import { preventAutoHideAsync, hideAsync } from "expo-splash-screen";
import {
  useFonts,
  PressStart2P_400Regular,
} from "@expo-google-fonts/press-start-2p";

export default function RootLayout() {
  const [fontsLoaded] = useFonts({ PressStart2P_400Regular });

  useEffect(() => {
    preventAutoHideAsync().catch(() => {});
  }, []);

  useEffect(() => {
    if (fontsLoaded) hideAsync().catch(() => {});
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <>
      <Head>
        <title>racer</title>
      </Head>
      <StatusBar style="light" />
      <Slot />
    </>
  );
}
