import { Link, useRouter } from "expo-router";
import {
  ActivityIndicator,
  Button,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function Index() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Button title="Navigate to About" onPress={() => router.push("/about")} />
      <Text style={styles.helloWorldTitle}>Luuufffyyyy</Text>

      <TextInput placeholder="Email" />
      <ActivityIndicator size={"large"} />

      <Link href={"/about"}>Go to About page</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  helloWorldTitle: {
    color: "red",
  },
});

