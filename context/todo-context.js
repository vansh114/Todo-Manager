import { createContext, useReducer } from "react";

export const TodoContext = createContext({
  todos: [],
  setTodos: (todos) => {},
  addTodo: (todo) => {},
  updateTodo: (id, todo) => {},
  removeTodo: (id) => {},
  toggleTodo: (id) => {},
  clearAll: () => {},
  toggleAll: () => {},
  clearCompleted: () => {},
});

const todoReducer = (state, action) => {
  switch (action.type) {
    case "SET":
      return { ...state, todos: action.payload };
    case "ADD":
      return { ...state, todos: [...state.todos, action.payload] };
    case "UPDATE":
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload.id
            ? { ...todo, ...action.payload.todo }
            : todo
        ),
      };
    case "REMOVE":
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== action.payload),
      };
    case "TOGGLE":
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload
            ? { ...todo, completed: !todo.completed }
            : todo
        ),
      };
    case "CLEARALL":
      return { ...state, todos: [] };
    case "TOGGLEALL":
      return {
        ...state,
        todos: state.todos.map((todo) => ({
          ...todo,
          completed: action.payload,
        })),
      };
    case "CLEARCOMPLETED":
      return { ...state, todos: state.todos.filter((todo) => !todo.completed) };

    default:
      return state;
  }
};

const TodoContextProvider = ({ children }) => {
  const [todoState, dispatch] = useReducer(todoReducer, { todos: [] });

  const setTodos = (todos) => {
    dispatch({ type: "SET", payload: todos });
  };

  const addTodo = (todo) => {
    dispatch({ type: "ADD", payload: todo });
  };

  const updateTodo = (id, todo) => {
    dispatch({ type: "UPDATE", payload: { id, todo } });
  };

  const removeTodo = (id) => {
    dispatch({ type: "REMOVE", payload: id });
  };

  const toggleTodo = (id) => {
    dispatch({ type: "TOGGLE", payload: id });
  };

  const clearAll = () => {
    dispatch({ type: "CLEARALL" });
  };

  const toggleAll = (todo) => {
    dispatch({
      type: "TOGGLEALL",
      payload: !todoState.todos.every((todo) => todo.completed),
    });
  };

  const clearCompleted = (todo) => {
    dispatch({ type: "CLEARCOMPLETED" });
  };

  const values = {
    todos: todoState.todos,
    setTodos,
    addTodo,
    updateTodo,
    removeTodo,
    toggleTodo,
    clearAll,
    toggleAll,
    clearCompleted,
  };

  return <TodoContext.Provider value={values}>{children}</TodoContext.Provider>;
};

export default TodoContextProvider;
