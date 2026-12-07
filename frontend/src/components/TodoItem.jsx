import { useEffect, useRef, useState } from "react";
import api from "../api/axios";
import { useDispatch } from "react-redux";
import { deleteTodo, updateTodo } from "../app/todoSlice";

import { CircleCheck, PencilLine, Save, Trash } from "lucide-react";

function TodoItem({ todo }) {
  const dispatch = useDispatch();
  const inputRef = useRef(null);

  const [isEdit, setIsEdit] = useState(false);
  const [todoName, setTodoName] = useState(todo.todoName);
  const [dueDate, setDueDate] = useState(todo.dueDate);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (isEdit) {
      inputRef.current.focus();
    }
  }, [isEdit]);

  const deleteTodoServer = async () => {
    try {
      const response = await api.delete(`/todos/${todo.id}`);
      if (!response.statusText === "OK") {
        setError("Couldn't delete the todo. Try again!");
      }
      dispatch(deleteTodo(todo.id));
      setSuccess(response.data.message);
    } catch (error) {
      setError(error.response?.data || error.message);
    } finally {
      setTimeout(() => {
        setError("");
        setSuccess("");
      }, 3000);
    }
  };
  const toggleCompleteServer = async () => {
    try {
      const response = await api.patch(`/todos/${todo.id}`, {
        isComplete: !todo.isComplete,
      });
      if (!response.statusText === "OK") {
        setError("Couldn't toggle the complete status. Try again!");
      }

      const updatedTodo = response.data.todo;

      setSuccess(() =>
        !updatedTodo.isComplete
          ? "Todo marked as incomplete successfully!"
          : "Todo marked as completed successfully!",
      );

      dispatch(updateTodo(updatedTodo));
    } catch (error) {
      setError(error.response?.data || error.message);
    } finally {
      setTimeout(() => {
        setError("");
        setSuccess("");
      }, 3000);
    }
  };

  const updateTodoServer = async () => {
    if (!isEdit) {
      setIsEdit(true);
    } else {
      setIsEdit(false);
      inputRef.current.scrollTop = 0;
      try {
        const response = await api.patch(`/todos/${todo.id}`, {
          todoName,
          dueDate,
        });
        if (!response.statusText === "OK") {
          setError("Couldn't update the todo. Try again!");
        }
        const updatedTodo = response.data.todo;
        dispatch(updateTodo(updatedTodo));
        setSuccess(response.data.message);
      } catch (error) {
        setError(error.response?.data || error.message);
      } finally {
        setTimeout(() => {
          setError("");
          setSuccess("");
        }, 3000);
      }
    }
  };

  return (
    <>
      {success && !error ? (
        <p className="text-center text-green-600 opacity-70">{success}</p>
      ) : (
        <p className="text-center text-red-700 opacity-70">{error}</p>
      )}
      <li
        className={`flex items-center justify-between 
        transition-all duration-300 ease-in gap-8  p-4 rounded-xl ${todo.isComplete && "opacity-40"} bg-blue-100`}
      >
        <div className="flex flex-3 items-center  gap-1 max-w-150">
          <label htmlFor={`compelete-${todo.id}`} className="cursor-pointer">
            {todo.isComplete ? (
              <CircleCheck className="text-green-500" size={20} />
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="#EBEBEF"
                stroke="#EBEBEF"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-circle preview-icon"
              >
                <circle cx="12" cy="12" r="10" />
              </svg>
            )}

            <input
              type="checkbox"
              checked={todo.isComplete}
              onChange={() => toggleCompleteServer()}
              id={`compelete-${todo.id}`}
              className="hidden"
              name={`complete-${todo.id}`}
            />
          </label>

          <input
            type="text"
            value={todoName}
            onChange={(e) => setTodoName(e.target.value)}
            disabled={!isEdit}
            ref={inputRef}
            className="  flex-1 px-3 py-2 overflow-hidden rounded leading-8 text-blue-950 focus:outline-1 resize-none scrollbar-none cursor-grab focus:outline-green-200 text-xl "
          />
        </div>
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          disabled={!isEdit}
          className="px-3 py-2 rounded text-blue-950 focus:outline-1 focus:outline-green-200 text-xl "
        />
        <div className="flex gap-8 ">
          <button
            className="cursor-pointer"
            disabled={todo.isComplete}
            onClick={updateTodoServer}
          >
            {isEdit ? (
              <Save size={20} strokeWidth={1.5} color="orange" />
            ) : (
              <PencilLine
                size={20}
                className={
                  todo.isComplete ? "text-gray-500" : "text-orange-400"
                }
              />
            )}
          </button>
          <button
            className="cursor-pointer"
            onClick={() => deleteTodoServer(todo.id)}
          >
            <Trash size={20} className="text-red-700" />
          </button>
        </div>
      </li>
    </>
  );
}

export default TodoItem;
