import { useContext, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { TodoContext } from "../context/todo-context";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import Ionicons from "@expo/vector-icons/Ionicons";

const TodoItem = (props) => {
  const TodoCtx = useContext(TodoContext);
  const [editingText, setEditingText] = useState(props.todo.title);
  const [isEditing, setIsEditing] = useState(false);

  const updateHandler = () => {
    setIsEditing(true);
  };

  const saveHandler = () => {
    TodoCtx.updateTodo(props.todo.id, { title: editingText });
    setIsEditing(false);
  };

  const removeHandler = (id) => {
    TodoCtx.removeTodo(props.todo.id);
  };

  const toggleHandler = (id) => {
    TodoCtx.toggleTodo(props.todo.id);
  };

  const onChangeEditingText = (text) => {
    setEditingText(text);
  };

  return (
    <View
      style={[
        styles.itemContainer,
        props.todo.completed && styles.completedContainer,
      ]}
    >
      <View style={styles.mainRow}>
        <Pressable onPress={toggleHandler} style={styles.checkboxContainer}>
          {props.todo.completed ? (
            <Ionicons
              name="checkmark-circle-sharp"
              size={28}
              color="#34C759"
              style={styles.icon}
            />
          ) : (
            <MaterialIcons
              name="radio-button-unchecked"
              size={28}
              color="#666"
              style={styles.icon}
            />
          )}
        </Pressable>
        {isEditing ? (
          <TextInput
            style={styles.input}
            value={editingText}
            onChangeText={onChangeEditingText}
            autoFocus
          />
        ) : (
          <View style={styles.titleContainer}>
            <Text
              style={[
                styles.title,
                props.todo.completed && styles.completedText,
              ]}
            >
              {props.todo.title}
            </Text>
          </View>
        )}
      </View>

      <View style={styles.actions}>
        {isEditing ? (
          <Pressable style={styles.saveBtn} onPress={saveHandler}>
            <Ionicons name="checkmark" size={16} color="#fff" />
            <Text style={styles.saveBtnText}>Save</Text>
          </Pressable>
        ) : (
          <Pressable style={styles.editBtn} onPress={updateHandler}>
            <MaterialIcons name="edit" size={16} color="#007AFF" />
            <Text style={styles.editBtnText}>Edit</Text>
          </Pressable>
        )}

        <Pressable style={styles.removeBtn} onPress={removeHandler}>
          <MaterialIcons name="delete-outline" size={16} color="#FF3B30" />
          <Text style={styles.removeBtnText}>Delete</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default TodoItem;

const styles = StyleSheet.create({
  itemContainer: {
    backgroundColor: "#2D2D2D",
    padding: 20,
    marginBottom: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#333",
  },
  completedContainer: {
    backgroundColor: "#1E2A1E",
    borderColor: "#2A3D2A",
  },
  mainRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  checkboxContainer: {
    marginRight: 16,
    padding: 4,
  },
  input: {
    flex: 1,
    backgroundColor: "#1a1a1a",
    padding: 16,
    fontSize: 16,
    borderRadius: 12,
    color: "#fff",
    borderWidth: 2,
    borderColor: "#007AFF",
  },
  titleContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: "500",
    color: "#fff",
    lineHeight: 22,
  },
  completedText: {
    textDecorationLine: "line-through",
    color: "#888",
  },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 8,
  },
  editBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1A2332",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    gap: 4,
  },
  saveBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#34C759",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    gap: 4,
  },
  removeBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2A1A1A",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    gap: 4,
  },
  editBtnText: {
    fontWeight: "500",
    color: "#007AFF",
    fontSize: 14,
  },
  saveBtnText: {
    fontWeight: "500",
    color: "#fff",
    fontSize: 14,
  },
  removeBtnText: {
    fontWeight: "500",
    color: "#FF3B30",
    fontSize: 14,
  },
});
