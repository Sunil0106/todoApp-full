import { useEffect } from "react";
import api from "../../api/axios";
import { useDispatch, useSelector } from "react-redux";
import { setTodos } from "../../app/todoSlice";
import { TodoLists } from "../../components";
import TodoInput from "./TodoInput";
import Dashboard from "./Dashboard";

function HomePage() {
  const dispatch = useDispatch();
  const token = useSelector((state) => state.auth.token);

  useEffect(() => {
    if (!token) return;
    async function fetchTodo() {
      try {
        const response = await api.get("/todos");

        dispatch(setTodos(response.data));
      } catch (error) {
        console.log("STATUS:", error.response?.status);
        console.log("MESSAGE:", error.response?.data);
      }
    }
    fetchTodo();
  }, [token, dispatch]);

  return (
    <>
      <Dashboard />
      <TodoInput />
      <TodoLists />
    </>
  );
}

export default HomePage;
