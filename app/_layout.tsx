import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    "Roboto-Italic-VariableFont": require("../assets/fonts/Roboto-Italic-VariableFont.ttf"),
    "Lora-Italic-VariableFont": require("../assets/fonts/Lora-Italic-VariableFont.ttf"),
    "poppins-bold": require("../assets/fonts/Poppins-Bold.ttf"),
    "Merriweather-Italic-VariableFont": require("../assets/fonts/Merriweather-Italic-VariableFont.ttf"),
    "Raleway-Italic-VariableFont": require("../assets/fonts/Raleway-Italic-VariableFont.ttf"),
    "Inter-Italic-VariableFont": require("../assets/fonts/Inter-Italic-VariableFont.ttf"),
    "RobotoFlex-VariableFont": require("../assets/fonts/RobotoFlex-VariableFont.ttf"),
    "Recursive-VariableFont": require("../assets/fonts/Recursive-VariableFont.ttf"),
    "Manrope-VariableFont": require("../assets/fonts/Manrope-VariableFont.ttf"),
    "OpenSans-Italic-VariableFont": require("../assets/fonts/OpenSans-Italic-VariableFont.ttf"),
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return <Stack />;
}