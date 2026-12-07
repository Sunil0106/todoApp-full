import { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router";
import TodoItem from "./TodoItem";
import { getAllTodos } from "../app/todoSlice";

function TodoLists({ isHome = true }) {
  const todos = useSelector(getAllTodos);

  const [isType, setIsType] = useState("");
  const filterTodos = useMemo(() => {
    const sortedTodo = todos
      .slice()
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    if (isHome) {
      return sortedTodo.slice(0, 4);
    } else {
      return sortedTodo;
    }
  }, [todos, isHome]);

  const statusFilter = useMemo(() => {
    if (!isType) return filterTodos;

    if (isType === "ACTIVE") {
      return filterTodos.filter((todo) => todo.isComplete === false);
    } else if (isType === "COMPLETE") {
      return filterTodos.filter((todo) => todo.isComplete === true);
    } else {
      console.error("The filter method doesn't support ");
    }
  }, [filterTodos, isType]);
  return (
    <main>
      <div className="flex flex-col gap-4 w-full max-w-329 mx-auto p-4">
        <div className=" flex justify-between gap-4  ">
          <h3 className="font-semibold text-2xl text-blue-950">My Tasks</h3>
          {isHome && (
            <Link
              to="/todos"
              className="text-blue-500 font-medium cursor-pointer hover:underline"
            >
              See all
            </Link>
          )}
        </div>
        <ul className="flex gap-6 items-center">
          <li
            className={`${!isType ? "bg-blue-300" : "bg-blue-50"} px-4 py-2 rounded-xl w-25 text-sm flex items-center justify-center text-blue-950 cursor-pointer`}
            onClick={() => setIsType("")}
          >
            All
          </li>

          <li
            className={`${isType === "ACTIVE" ? "bg-blue-300" : "bg-blue-50"} px-4 py-2 rounded-xl text-sm w-25 flex items-center justify-center text-blue-950 cursor-pointer`}
            onClick={() => setIsType("ACTIVE")}
          >
            Active
          </li>

          <li
            className={`${isType === "COMPLETE" ? "bg-blue-300" : "bg-blue-50"} px-4 py-2 text-sm rounded-xl w-25 flex items-center justify-center text-blue-950 cursor-pointer  `}
            onClick={() => setIsType("COMPLETE")}
          >
            Completed
          </li>
        </ul>
      </div>
      <div className="p-4 w-full max-w-329 mx-auto">
        <ul className="flex flex-col gap-2">
          {statusFilter.map((todo) => {
            return <TodoItem key={todo.id} todo={todo} />;
          })}
        </ul>
      </div>
    </main>
  );
}

export default TodoLists;
