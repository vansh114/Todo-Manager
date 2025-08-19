import { useContext, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { TodoContext } from "../context/todo-context";
import Button from "./UI/Button";

const TodoHeader = () => {
  const TodoCtx = useContext(TodoContext);
  const [title, setTitle] = useState("");

  const addHandler = (todo) => {
    if (title.trim() === "") {
      return;
    }
    TodoCtx.addTodo({
      id: Date.now().toString(),
      title: title,
      completed: false,
    });
    setTitle("");
  };

  const onChnageTitle = (text) => {
    setTitle(text);
  };

  const clearAllHandler = () => {
    TodoCtx.clearAll();
  };

  const toggleAllHandler = () => {
    TodoCtx.toggleAll();
  };

  const clearCompletedHandler = () => {
    TodoCtx.clearCompleted();
  };

  return (
    <View style={styles.headerContainer}>
      <View style={styles.inputSection}>
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Enter a new task"
            placeholderTextColor="#666"
            value={title}
            onChangeText={onChnageTitle}
          />
          <Button onPress={addHandler} btnColor="#007AFF" textColor="#fff">
            Add
          </Button>
        </View>
      </View>

      <View style={styles.statsSection}>
        <View style={styles.statsCard}>
          <Text style={styles.statsNumber}>{TodoCtx.todos.length}</Text>
          <Text style={styles.statsLabel}>Total</Text>
          <Text style={styles.statsLabel}>Tasks</Text>
        </View>
        <View style={styles.statsCard}>
          <Text style={styles.statsNumber}>
            {TodoCtx.todos.filter((todo) => todo.completed).length}
          </Text>
          <Text style={styles.statsLabel}>Completed</Text>
        </View>
        <View style={styles.statsCard}>
          <Text style={styles.statsNumber}>
            {TodoCtx.todos.filter((todo) => !todo.completed).length}
          </Text>
          <Text style={styles.statsLabel}>Remaining</Text>
        </View>
      </View>

      <View style={styles.actionsSection}>
        <View style={styles.actionsRow}>
          <Button
            onPress={toggleAllHandler}
            btnColor="#2D2D2D"
            textColor="#fff"
          >
            Toggle All
          </Button>
          <Button
            onPress={clearCompletedHandler}
            btnColor="#2D2D2D"
            textColor="#fff"
          >
            Clear Done
          </Button>
        </View>
        <View style={styles.clearAllContainer}>
          <Button onPress={clearAllHandler} btnColor="#FF3B30" textColor="#fff">
            Clear All Tasks
          </Button>
        </View>
      </View>
    </View>
  );
};

export default TodoHeader;

const styles = StyleSheet.create({
  headerContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  inputSection: {
    marginBottom: 24,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  input: {
    flex: 1,
    backgroundColor: "#2D2D2D",
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 16,
    fontSize: 16,
    color: "#fff",
    borderWidth: 2,
    borderColor: "#333",
  },
  statsSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 24,
    gap: 12,
  },
  statsCard: {
    flex: 1,
    backgroundColor: "#2D2D2D",
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#333",
  },
  statsNumber: {
    fontSize: 24,
    fontWeight: "700",
    color: "#007AFF",
    marginBottom: 4,
    justifyContent: "center",
  },
  statsLabel: {
    fontSize: 12,
    color: "#888",
    fontWeight: "500",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    justifyContent: "center",
  },
  actionsSection: {
    gap: 12,
  },
  actionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  clearAllContainer: {
    alignItems: "center",
  },
});
