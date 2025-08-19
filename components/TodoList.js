import { useContext } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { TodoContext } from "../context/todo-context";
import TodoItem from "./TodoItem";

const TodoList = () => {
  const TodoCtx = useContext(TodoContext);
  return (
    <ScrollView
      style={styles.listContainer}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.listContent}
    >
      {TodoCtx.todos.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>📝</Text>
          <Text style={styles.emptyTitle}>No tasks yet!</Text>
          <Text style={styles.emptyText}>
            Add your first task above to get started
          </Text>
        </View>
      ) : (
        TodoCtx.todos.map((todo) => <TodoItem key={todo.id} todo={todo} />)
      )}
    </ScrollView>
  );
};

export default TodoList;

const styles = StyleSheet.create({
  listContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  listContent: {
    paddingBottom: 100,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#fff",
    marginBottom: 8,
  },
  emptyText: {
    textAlign: "center",
    color: "#888",
    fontSize: 16,
    lineHeight: 22,
  },
});
