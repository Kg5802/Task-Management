import {
  useEffect,
  useState,
} from "react";
import {
  FiBell,
  FiCalendar,
  FiChevronDown,
  FiClipboard,
  FiLink,
  FiList,
  FiTrash2,
} from "react-icons/fi";
import {
  FaBold,
  FaItalic,
  FaUnderline,
} from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import {
  useNavigate,
  useParams,
} from "react-router-dom";

import useUsers from "../../hooks/useUsers";

import {
  createTask,
  deleteTask,
  getTaskById,
  updateTask,
} from "../../Service/taskService";

import {
  successToast,
  errorToast,
} from "../../utils/toast";

const priorityStyles = {
  Low: "border-green-300 bg-green-50 text-green-700",
  Medium: "border-orange-300 bg-orange-50 text-orange-700",
  High: "border-red-300 bg-red-50 text-red-700",
};

const priorityDots = {
  Low: "bg-green-500",
  Medium: "bg-orange-500",
  High: "bg-red-500",
};

const statusStyles = {
  Pending:
    "bg-yellow-50 text-yellow-700 border border-yellow-200",
  "In Progress":
    "bg-blue-50 text-blue-700 border border-blue-200",
  Completed:
    "bg-green-50 text-green-700 border border-green-200",
};

const normalizeAssignedTo = (assignedTo) => {
  if (!assignedTo) return [];

  const values = Array.isArray(assignedTo)
    ? assignedTo
    : [assignedTo];

  return values
    .map((user) => (typeof user === "object" ? user._id : user))
    .filter(Boolean);
};

const formatDate = (date) => {
  if (!date) return "Not available";
  return new Date(date).toLocaleDateString();
};

const EditTask = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { users = [] } = useUsers();

  const [loading, setLoading] = useState(false);
  const [taskDetails, setTaskDetails] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    assignedTo: [],
    priority: "Medium",
    dueDate: "",
    status: "Pending",
  });

  useEffect(() => {
    const fetchTask = async () => {
      try {
        setLoading(true);

        const response = await getTaskById(id);
        const task = response.data;

        setTaskDetails(task);
        setFormData({
          title: task.title || "",
          description: task.description || "",
          assignedTo: normalizeAssignedTo(task.assignedTo),
          priority: task.priority || "Medium",
          dueDate: task.dueDate ? task.dueDate.split("T")[0] : "",
          status: task.status || "Pending",
        });
      } catch (error) {
        console.error(error);
        errorToast("Failed To Load Task");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchTask();
    }
  }, [id]);

  const selectedUsers = formData.assignedTo
    .map((userId) => users.find((user) => user._id === userId))
    .filter(Boolean);

  const availableUsers = users.filter(
    (user) => !formData.assignedTo.includes(user._id)
  );

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAssignedUser = (e) => {
    const userId = e.target.value;
    if (!userId) return;

    setFormData({
      ...formData,
      assignedTo: [...formData.assignedTo, userId],
    });

    e.target.value = "";
  };

  const removeAssignedUser = (userId) => {
    setFormData({
      ...formData,
      assignedTo: formData.assignedTo.filter((value) => value !== userId),
    });
  };

  const handlePriority = (priority) => {
    setFormData((prev) => ({
      ...prev,
      priority,
    }));
  };

  const handleDuplicate = async () => {
    try {
      await createTask({
        ...formData,
        title: `${formData.title} Copy`,
        status: "Pending",
      });

      successToast("Task Duplicated Successfully");
      navigate("/dashboard/tasks");
    } catch (error) {
      console.error(error);
      errorToast("Failed To Duplicate Task");
    }
  };

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    try {
      await deleteTask(id);
      successToast("Task Deleted Successfully");
      navigate("/dashboard/tasks");
    } catch (error) {
      console.error(error);
      errorToast("Failed To Delete Task");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.assignedTo.length) {
      errorToast("Please assign at least one user");
      return;
    }

    try {
      await updateTask(id, formData);

      successToast("Task Updated Successfully");
      navigate("/dashboard/tasks");
    } catch (error) {
      console.error(error);
      errorToast("Failed To Update Task");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading Task...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black/40 flex items-center justify-center p-3">
      <div className="w-full max-w-5xl overflow-hidden rounded-lg bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
          <h2 className="text-base font-semibold text-gray-900">
            <span className="text-blue-600">Edit</span> Task
          </h2>

          <button
            type="button"
            onClick={() => navigate("/dashboard/tasks")}
            className="text-gray-500 transition hover:text-gray-900"
            aria-label="Close"
          >
            <IoClose size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-[1fr_320px]">
            <div className="space-y-5 px-6 py-5">
              <div>
                <label className="mb-2 block text-xs font-semibold text-gray-700">
                  Task Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="title"
                  placeholder="Enter task name..."
                  value={formData.title}
                  onChange={handleChange}
                  maxLength={50}
                  required
                  className="h-11 w-full rounded-md border border-gray-300 px-4 text-sm outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
                <p className="mt-2 text-xs text-gray-500">
                  {formData.title.length} / 50
                </p>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-gray-700">
                  Description
                </label>
                <div className="overflow-hidden rounded-md border border-gray-300">
                  <div className="flex h-10 items-center gap-1 border-b border-gray-200 bg-gray-50 px-3 text-gray-500">
                    <button type="button" className="rounded p-1.5 hover:bg-white" aria-label="Bold">
                      <FaBold size={11} />
                    </button>
                    <button type="button" className="rounded p-1.5 hover:bg-white" aria-label="Italic">
                      <FaItalic size={11} />
                    </button>
                    <button type="button" className="rounded p-1.5 hover:bg-white" aria-label="Underline">
                      <FaUnderline size={11} />
                    </button>
                    <button type="button" className="rounded p-1.5 hover:bg-white" aria-label="Bulleted list">
                      <FiList size={15} />
                    </button>
                    <button type="button" className="rounded p-1.5 hover:bg-white" aria-label="Numbered list">
                      <FiList size={15} />
                    </button>
                    <button type="button" className="rounded p-1.5 hover:bg-white" aria-label="Link">
                      <FiLink size={14} />
                    </button>
                  </div>
                  <textarea
                    rows="5"
                    name="description"
                    placeholder="Describe the task details..."
                    value={formData.description}
                    onChange={handleChange}
                    className="min-h-32 w-full resize-none px-4 py-3 text-sm outline-none placeholder:text-gray-400"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-gray-700">
                  Assigned To <span className="text-red-500">*</span>
                </label>
                <div className="flex min-h-11 items-center rounded-md border border-gray-300 px-2">
                  <div className="flex flex-1 flex-wrap items-center gap-2 py-1">
                    {selectedUsers.map((user) => (
                      <span
                        key={user._id}
                        className="inline-flex items-center gap-1 rounded-md bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700"
                      >
                        <span className="grid h-5 w-5 place-items-center rounded-full bg-blue-200 text-[10px] uppercase text-blue-800">
                          {user.firstName?.charAt(0)}
                          {user.lastName?.charAt(0)}
                        </span>
                        {user.firstName} {user.lastName}
                        <button
                          type="button"
                          onClick={() => removeAssignedUser(user._id)}
                          className="text-blue-400 hover:text-blue-700"
                          aria-label={`Remove ${user.firstName}`}
                        >
                          <IoClose size={13} />
                        </button>
                      </span>
                    ))}

                    <select
                      onChange={handleAssignedUser}
                      className="min-w-32 flex-1 border-0 bg-transparent px-2 py-1 text-sm text-gray-500 outline-none"
                      defaultValue=""
                    >
                      <option value="">Search users...</option>
                      {availableUsers.map((user) => (
                        <option key={user._id} value={user._id}>
                          {user.firstName} {user.lastName}
                        </option>
                      ))}
                    </select>
                  </div>
                  <FiChevronDown className="shrink-0 text-gray-400" />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-[180px_1fr]">
                <div>
                  <label className="mb-2 block text-xs font-semibold text-gray-700">
                    Due Date
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      name="dueDate"
                      value={formData.dueDate}
                      onChange={handleChange}
                      className="h-11 w-full rounded-md border border-gray-300 px-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                    <FiCalendar className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500" />
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  {["Low", "Medium", "High"].map((priority) => (
                    <button
                      key={priority}
                      type="button"
                      onClick={() => handlePriority(priority)}
                      className={`inline-flex items-center gap-2 h-11 px-4 rounded-lg border text-sm font-medium transition-all duration-200 ${formData.priority === priority
                          ? priorityStyles[priority]
                          : "border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50"
                        }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${priorityDots[priority]}`}
                      />
                      {priority}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <aside className="space-y-5 border-t border-gray-200 bg-gray-50 px-6 py-5 lg:border-l lg:border-t-0">
              <section>
                <h3 className="mb-3 text-xs font-semibold text-gray-800">Status</h3>
                <div className="rounded-md border border-gray-200 bg-white p-4">
                  <div className="mb-3 flex items-center justify-between gap-4">
                    <span className="text-xs text-gray-600">Current Status</span>
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[formData.status] || statusStyles.Pending}`}>
                      {formData.status}
                    </span>
                  </div>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="h-10 w-full rounded-md border border-gray-200 px-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              </section>

              <section>
                <h3 className="mb-3 text-xs font-semibold text-gray-800">Details</h3>
                <div className="space-y-3 rounded-md border border-gray-200 bg-white p-4 text-xs">
                  <div className="flex justify-between gap-4">
                    <span className="text-gray-500">Created</span>
                    <span className="font-semibold text-gray-800">
                      {formatDate(taskDetails?.createdAt)}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-gray-500">Created By</span>
                    <span className="font-semibold text-gray-800">You</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-gray-500">Last Updated</span>
                    <span className="font-semibold text-gray-800">
                      {formatDate(taskDetails?.updatedAt)}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-gray-500">Project</span>
                    <span className="font-semibold text-blue-600">Website Redesign</span>
                  </div>
                </div>
              </section>

              <section>
                <h3 className="mb-3 text-xs font-semibold text-gray-800">Quick Actions</h3>
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={handleDuplicate}
                    className="flex h-11 w-full items-center gap-3 rounded-md border border-gray-200 bg-white px-4 text-sm text-gray-700"
                  >
                    <FiClipboard className="text-gray-500" /> Duplicate Task
                  </button>
                  <button type="button" className="flex h-11 w-full items-center gap-3 rounded-md border border-gray-200 bg-white px-4 text-sm text-gray-700">
                    <FiBell className="text-gray-500" /> Set Reminder
                  </button>
                  <button
                    type="button"
                    onClick={handleDelete}
                    className="flex h-11 w-full items-center gap-3 rounded-md border border-red-200 bg-white px-4 text-sm text-red-500"
                  >
                    <FiTrash2 /> Delete Task
                  </button>
                </div>
              </section>
            </aside>
          </div>

          <div className="flex items-center justify-end gap-4 border-t border-gray-200 bg-gray-50 px-6 py-4">
            <button
              type="button"
              onClick={() => navigate("/dashboard/tasks")}
              className="h-10 px-4 text-sm font-medium text-gray-600 transition hover:text-gray-900"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-10 rounded-md bg-blue-600 px-6 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Update Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditTask;
