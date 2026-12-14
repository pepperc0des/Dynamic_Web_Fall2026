import axios from "axios";

const http = axios.create({ baseURL: "http://localhost:3001" });

export const getTodos = async () => (await http.get("/todos")).data;

export const createTodo = async (todo) => (await http.post("/todos", todo)).data;

export const replaceTodo = async (todo) => (await http.put(`/todos/${todo.id}`, todo)).data;

export const deleteTodo = async (id) => {
  await http.delete(`/todos/${id}`);
  return id;
};
