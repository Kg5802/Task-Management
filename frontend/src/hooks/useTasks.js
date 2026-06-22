import { useEffect, useState } from "react";
import { getTasks } from "../Service/taskService";

const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] =
    useState(false);

  const fetchTasks = async () => {
    try {
      setLoading(true);

      const response =
        await getTasks();

      setTasks(
        response.data || []
      );
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return {
    tasks,
    loading,
    fetchTasks,
  };
};

export default useTasks;