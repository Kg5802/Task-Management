import AssignmentIcon from "@mui/icons-material/Assignment";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WarningIcon from "@mui/icons-material/Warning";
import PeopleIcon from "@mui/icons-material/People";

import StatsCard from "./StatsCard";
import useTasks from "../../hooks/useTasks";
import useUsers from "../../hooks/useUsers";

const DashboardStats = () => {
  const { tasks = [] } = useTasks();
  const { users = [] } = useUsers();

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const overdueTasks = tasks.filter((task) => {
    return (
      task.status !== "Completed" &&
      task.dueDate &&
      new Date(task.dueDate) < new Date()
    );
  }).length;

  const activeUsers = users.length;

  const stats = [
    {
      title: "Pending Tasks",
      value: pendingTasks,
      icon: (
        <AssignmentIcon className="text-orange-500" />
      ),
      bgColor: "bg-orange-100",
    },
    {
      title: "Completed Tasks",
      value: completedTasks,
      icon: (
        <CheckCircleIcon className="text-green-500" />
      ),
      bgColor: "bg-green-100",
    },
    {
      title: "Overdue Tasks",
      value: overdueTasks,
      icon: (
        <WarningIcon className="text-red-500" />
      ),
      bgColor: "bg-red-100",
    },
    {
      title: "Active Users",
      value: activeUsers,
      icon: (
        <PeopleIcon className="text-sky-500" />
      ),
      bgColor: "bg-sky-100",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
      {stats.map((stat, index) => (
        <StatsCard
          key={index}
          {...stat}
        />
      ))}
    </div>
  );
};

export default DashboardStats;