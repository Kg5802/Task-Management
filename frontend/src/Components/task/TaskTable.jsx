import {
  FaEdit,
  FaTrash,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

import {
  deleteTask,
  updateTask,
} from "../../Service/taskService";

import {
  successToast,
  errorToast,
} from "../../utils/toast";

const TaskTable = ({
  tasks = [],
  fetchTasks,
}) => {
  const navigate = useNavigate();

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    try {
      await deleteTask(id);

      successToast(
        "Task Deleted Successfully"
      );

      if (fetchTasks) {
        fetchTasks();
      }
    } catch (error) {
      console.error(error);

      errorToast(
        "Failed To Delete Task"
      );
    }
  };

  const handleComplete = async (task) => {
    try {
      const updatedStatus =
        task.status === "Completed"
          ? "Pending"
          : "Completed";

      await updateTask(task._id, {
        status: updatedStatus,
      });

      successToast(
        `Task marked as ${updatedStatus}`
      );

      if (fetchTasks) {
        fetchTasks();
      }
    } catch (error) {
      console.error(error);

      errorToast(
        "Failed To Update Task"
      );
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-600";

      case "In Progress":
        return "bg-blue-100 text-blue-600";

      default:
        return "bg-yellow-100 text-yellow-600";
    }
  };

  const getPriorityClass = (priority) => {
    switch (priority) {
      case "High":
        return "bg-red-100 text-red-600";

      case "Medium":
        return "bg-yellow-100 text-yellow-600";

      default:
        return "bg-green-100 text-green-600";
    }
  };

  console.log(tasks);

  return (
    <div className="space-y-4">
      {tasks.length > 0 ? (
        tasks.map((task) => (
          <div
            key={task._id}
            className="bg-white p-5 rounded-xl shadow flex flex-col lg:flex-row justify-between gap-4"
          >
            {/* Left Section */}
            <div className="flex-1">
              <h2 className="font-semibold text-lg">
                {task.title}
              </h2>

              <p className="text-gray-500 mt-1">
                {task.description}
              </p>

              <p className="text-sm mt-3">
                Due Date:
                <span className="font-medium ml-2">
                  {task.dueDate
                    ? new Date(
                      task.dueDate
                    ).toLocaleDateString()
                    : "N/A"}
                </span>
              </p>
            </div>

            {/* Right Section */}
            <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center">
              <div>
                <p className="text-sm">
                  Assigned:
                  <span className="font-medium ml-2">
                    {task.assignedTo?.length
                      ? task.assignedTo
                        .map(
                          (user) =>
                            `${user.firstName}`
                        )
                        .join(", ")
                      : "Not Assigned"}
                  </span>

                </p>

                <p className="text-sm mt-2">
                  Priority:
                  <span
                    className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${getPriorityClass(
                      task.priority
                    )}`}
                  >
                    {task.priority}
                  </span>
                </p>

                <p className="text-sm mt-2">
                  Status:
                  <span
                    className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${getStatusClass(
                      task.status
                    )}`}
                  >
                    {task.status ||
                      "Pending"}
                  </span>
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 items-center">
                {/* Complete Toggle */}
                <button
                  onClick={() =>
                    handleComplete(task)
                  }
                  title={
                    task.status ===
                      "Completed"
                      ? "Mark as Pending"
                      : "Mark as Completed"
                  }
                  className={`relative inline-flex h-6 w-12 items-center rounded-full transition-colors duration-300 ${task.status ===
                      "Completed"
                      ? "bg-blue-500"
                      : "bg-gray-300"
                    }`}
                >
                  <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform duration-300 ${task.status ===
                        "Completed"
                        ? "translate-x-6"
                        : "translate-x-1"
                      }`}
                  />
                </button>

                {/* Edit */}
                <button
                  onClick={() =>
                    navigate(
                      `/dashboard/tasks/edit/${task._id}`
                    )
                  }
                  className="text-[#944ee1] text-lg hover:scale-110 transition"
                >
                  <FaEdit />
                </button>

                {/* Delete */}
                <button
                  onClick={() =>
                    handleDelete(
                      task._id
                    )
                  }
                  className="text-red-500 text-lg hover:scale-110 transition"
                >
                  <FaTrash />
                </button>
              </div>
            </div>
          </div>
        ))
      ) : (
        <div className="bg-white p-8 rounded-xl shadow text-center text-gray-500">
          No Tasks Found
        </div>
      )}
    </div>
  );
};

export default TaskTable;
