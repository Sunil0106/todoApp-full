import api from "../../api/axios";
import { useDispatch } from "react-redux";
import { addTodo } from "../../app/todoSlice";
import { Plus } from "lucide-react";
import { useState } from "react";

function TodoInput() {
  const dispatch = useDispatch();

  const [todoName, setTodoName] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAddTodo = async (e) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    setSuccess(false);
    setError("");
    try {
      const date = new Date();

      const formattedDate = [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0"),
      ].join("-");

      const response = await api.post("/todos", {
        todoName: todoName.trim(),
        dueDate: dueDate || formattedDate,
      });

      const { todo } = response.data;

      dispatch(addTodo(todo));
      setSuccess(true);
      setDueDate("");
      setTodoName("");
    } catch (error) {
      console.log("STATUS:", error.response?.status);
      console.log("BACKEND MESSAGE:", error.response?.data?.message);

      setError(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
      setTimeout(() => {
        setError("");
        setSuccess(false);
      }, 3000);
    }
  };

  return (
    <section className="w-full p-4 mx-auto max-w-329">
      <form onSubmit={handleAddTodo} className="  flex flex-col gap-4">
        <h3 className="font-semibold text-2xl text-blue-950">Add a new task</h3>
        <div className="flex flex-col gap-4 items-center md:flex-row">
          <input
            type="text"
            name="todo"
            id="todo"
            placeholder="What needs to be done?"
            aria-label="Todo name input field"
            className="w-full  bg-blue-50 text-lg py-3 px-5 rounded text-blue-950 focus:outline-1 outline-green-200"
            value={todoName}
            onChange={(e) => setTodoName(e.target.value)}
            required
            aria-required
          />
          <input
            type="date"
            name="date"
            id="due-date"
            aria-label="Todo name input field"
            className="w-full  bg-blue-50 text-lg py-3 px-5 rounded text-blue-950 focus:outline-1 outline-green-200"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
          <button
            type="submit"
            disabled={loading}
            className="flex  shrink-0 items-center gap-1 bg-blue-300 px-3 text-xl rounded-xl text-blue-950 cursor-pointer transition duration-200 ease-in hover:bg-blue-400 active:bg-blue-300 py-3"
          >
            <Plus size={16} strokeWidth={3} />{" "}
            {loading ? "Adding..." : "Add Todo"}
          </button>
        </div>
        {success && !error ? (
          <p className="text-center text-green-600 opacity-70">
            Todo added successfully!
          </p>
        ) : (
          <p className="text-center text-red-700 opacity-70">{error}</p>
        )}
      </form>
    </section>
  );
}

export default TodoInput;
