import { useMemo } from "react";
import { useSelector } from "react-redux";
import { getAllTodos } from "../../app/todoSlice";
import { CircleCheckBig, ListTodo } from "lucide-react";

function Dashboard() {
  const todos = useSelector(getAllTodos);
  const completedTodos = useMemo(() => {
    if (!todos) return;
    return todos.slice().filter((todo) => todo.isComplete);
  }, [todos]);
  return (
    <section className="w-full max-w-329 mx-auto  flex gap-4 p-4">
      <div className="w-full flex flex-col gap-2 p-4 rounded bg-blue-50 ">
        <span>
          <ListTodo className="text-blue-400" />
        </span>
        <h2 className="text-4xl font-bold text-blue-950">{todos.length}</h2>
        <small className="text-blue-400">Total tasks</small>
      </div>
      <div className="w-full flex flex-col gap-2 p-4 rounded bg-green-50 ">
        <span>
          <CircleCheckBig className="text-green-400" />
        </span>
        <h2 className="text-4xl font-bold text-green-950">
          {completedTodos.length}
        </h2>
        <small className="text-green-400">Completed</small>
      </div>
    </section>
  );
}

export default Dashboard;
