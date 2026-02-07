import { router } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";

const carlogo = require("@/assets/images/car.png");

export default function Index() {
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/input");
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Image source={carlogo} style={styles.carlogo} />
      <Text style={styles.appnameen}>Smart Auto Loan</Text>
      <Text style={styles.appnameth}>วางแผนการออกแบบฉบับมือโปร</Text>
      <ActivityIndicator size="large" color="white" style={{ marginTop: 40 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  appnameen: {
    fontFamily: "NotoSansThai_700Bold",
    fontSize: 40,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
    marginBottom: 20,
  },
  appnameth: {
    fontFamily: "NotoSansThai_400Regular",
    fontSize: 20,
    color: "white",
    textAlign: "center",
  },
  carlogo: {
    width: 200,
    height: 200,
  },
  container: {
    flex: 1,
    backgroundColor: "#305CD4",
    alignItems: "center",
    justifyContent: "center",
  },
});
