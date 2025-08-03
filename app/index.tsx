import { ScrollView, Text, SafeAreaView } from "react-native";
import GaleriGambarRahasia from '../.expo/components/GaleriGambarRahasia'; // pastikan path sesuai lokasi file

export default function IndexPage() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {/* Daftar Nama & NIM */}
        <Text style={{ fontFamily: "Roboto-Italic-VariableFont", fontSize: 26, color: "blue", fontWeight: "bold" }}>
          MUH. AKBAR HAERUDDIN{"\n"}105841104622
        </Text>
        <Text style={{ fontFamily: "Lora-Italic-VariableFont", fontSize: 24 }}>
          AGUSTIANA{"\n"}105841104722
        </Text>
        <Text style={{ fontFamily: "poppins-bold", fontSize: 24 }}>
          Dia Rahmatillah{"\n"}105841104822
        </Text>
        <Text style={{ fontFamily: "Merriweather-Italic-VariableFont", fontSize: 24 }}>
          Juliani{"\n"}105841104922
        </Text>
        <Text style={{ fontFamily: "Raleway-Italic-VariableFont", fontSize: 24 }}>
          Azzah Aulia Syarif{"\n"}105841105022
        </Text>
        <Text style={{ fontFamily: "poppins-bold", fontSize: 24 }}>
          105841105122{"\n"}Syauqiyah Mujahidah Yahya
        </Text>
        <Text style={{ fontFamily: "Inter-Italic-VariableFont", fontSize: 24 }}>
          105841105222{"\n"}Mar'atul Azizah
        </Text>
        <Text style={{ fontFamily: "RobotoFlex-VariableFont", fontSize: 24 }}>
          105841105322{"\n"}Fikrah Lejahtegis
        </Text>
        <Text style={{ fontFamily: "Recursive-VariableFont", fontSize: 24 }}>
          105841105422{"\n"}Alya Anandha
        </Text>
        <Text style={{ fontFamily: "Manrope-VariableFont", fontSize: 24 }}>
          105841105522{"\n"}M. FIKRI HAIKAL AYATULLAH
        </Text>
        <Text style={{ fontFamily: "OpenSans-Italic-VariableFont", fontSize: 24 }}>
          105841105622{"\n"}Muh.Dirham rahim
        </Text>

        {/* Komponen Galeri */}
        <GaleriGambarRahasia />
      </ScrollView>
    </SafeAreaView>
  );
}