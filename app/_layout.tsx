import { Stack } from "expo-router";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({

    //Static Fonts
    "Roboto-Italic-VariableFont": require("../assets/fonts/Roboto-Italic-VariableFont.ttf"),
    "Lora-Italic-VariableFont": require("../assets/fonts/Lora-Italic-VariableFont.ttf"),
    "poppins-bold": require("../assets/fonts/Poppins-Bold.ttf"),
    "Merriweather-Italic-VariableFont": require("../assets/fonts/Merriweather-Italic-VariableFont.ttf"),
    "Raleway-Italic-VariableFont": require("../assets/fonts/Raleway-Italic-VariableFont.ttf"),

    //Variable Fonts
    "Inter-Italic-VariableFont": require("../assets/fonts/Inter-Italic-VariableFont.ttf"),
    "RobotoFlex-VariableFont": require("../assets/fonts/RobotoFlex-VariableFont.ttf"),
    "Recursive-VariableFont": require("../assets/fonts/Recursive-VariableFont.ttf"),
    "Manrope-VariableFont": require("../assets/fonts/Manrope-VariableFont.ttf"),
    "sora-variable": require("../assets/fonts/OpenSans-Italic-VariableFont.ttf"),
  });

  useEffect(() => {
    if (loaded && !error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return <Stack />;
}