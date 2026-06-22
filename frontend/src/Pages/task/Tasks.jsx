import { useState } from "react";
import { IoIosSearch } from "react-icons/io";
import { FaPlus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

import TaskTable from "../../Components/task/TaskTable";
import useTasks from "../../hooks/useTasks";

const Tasks = () => {
  const navigate = useNavigate();

  const {
    tasks = [],
    loading,
    fetchTasks,
  } = useTasks();

  const [search, setSearch] = useState("");

  const filteredTasks = tasks.filter((task) => {
    const searchText = search.toLowerCase();

    return (
      task.title?.toLowerCase().includes(searchText) ||
      task.description?.toLowerCase().includes(searchText) ||
      task.assignedTo?.toLowerCase().includes(searchText) ||
      task.priority?.toLowerCase().includes(searchText)
    );
  });

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="flex justify-between mb-5">
        <div>
          <h1 className="text-2xl font-bold">
            Tasks
          </h1>
        </div>

        <button
          onClick={() =>
            navigate("/dashboard/tasks/new")
          }
          className="bg-[#944ee1] text-white px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <FaPlus />
          Add Task
        </button>
      </div>

      <div className="bg-white p-4 rounded-lg mb-4">
        <div className="relative max-w-md">
          <IoIosSearch className="absolute left-3 top-3 text-gray-400 text-xl" />

          <input
            type="text"
            placeholder="Search Task"
            className="w-full border rounded-lg pl-10 py-2"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />
        </div>
      </div>

      {loading ? (
        <div>Loading...</div>
      ) : (
        <TaskTable
          tasks={filteredTasks}
          fetchTasks={fetchTasks}
        />
      )}
    </div>
  );
};

export default Tasks;