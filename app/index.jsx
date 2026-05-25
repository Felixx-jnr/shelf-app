import { StyleSheet, Text } from "react-native";
import { Link } from "expo-router";
import ThemedView from "../components/ThemedView";
import ThemedLogo from "../components/ThemedLogo";
import ThemedText from "../components/ThemedText";
import Spacer from "../components/Spacer";

const Home = () => {
  return (
    <ThemedView style={styles.container}>
      <ThemedLogo />
      <Spacer height={20} />

      <ThemedText
        title={true}
        style={styles.title}
      >
        The Number 1
      </ThemedText>
      <Spacer height={10} />
      <ThemedText>Reading List App</ThemedText>
      <Spacer />

      <Link
        style={styles.link}
        href="/login"
      >
        <ThemedText>Login Page</ThemedText>
      </Link>
      <Link
        style={styles.link}
        href="/register"
      >
        <ThemedText>Register Page</ThemedText>
      </Link>

      <Link
        style={styles.link}
        href="/profile"
      >
        <ThemedText>Profile Page</ThemedText>
      </Link>

      <Link
        style={styles.link}
        href="/create"
      >
        <ThemedText>Create Page</ThemedText>
      </Link>

      <Link
        style={styles.link}
        href="/books"
      >
        <ThemedText>Reading List Page</ThemedText>
      </Link>
    </ThemedView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  title: {
    fontWeight: "bold",
    fontSize: 18,
  },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 5,
    boxShadow: "4px 4px rgba(0,0,0,0.1)",
  },
  link: {
    marginVertical: 10,
    borderBottomWidth: 1,
  },
});
