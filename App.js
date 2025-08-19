import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import TodoHeader from "./components/TodoHeader";
import TodoList from "./components/TodoList";
import TodoContextProvider from "./context/todo-context";

export default function App() {
  return (
    <TodoContextProvider>
      <View style={styles.container}>
        <StatusBar style="light" />
        <View style={styles.headerTitle}>
          <Text style={styles.title}>Todo Manager</Text>
          <Text style={styles.subtitle}>Stay organized, get things done</Text>
        </View>
        <TodoHeader />
        <TodoList />
      </View>
    </TodoContextProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1a1a1a",
    paddingTop: 60,
  },
  headerTitle: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#ffffff",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: "#888888",
    fontWeight: "400",
  },
});
