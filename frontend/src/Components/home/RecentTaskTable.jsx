import {
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Chip,
  Button,
} from "@mui/material";

import { useNavigate } from "react-router-dom";
import useTasks from "../../hooks/useTasks";

const RecentTaskTable = () => {
  const { tasks = [] } = useTasks();
  const navigate = useNavigate();

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High":
        return "error";
      case "Medium":
        return "warning";
      default:
        return "success";
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Completed":
        return "success";
      case "In Progress":
        return "primary";
      default:
        return "warning";
    }
  };

  return (
    <Paper
      elevation={2}
      className="p-5 rounded-xl"
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">
          Recent Tasks
        </h2>

        <Button
          variant="contained"
          onClick={() =>
            navigate("/dashboard/tasks")
          }
        >
          View All
        </Button>
      </div>

      {/* Table */}
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Task</TableCell>
            <TableCell>Due Date</TableCell>
            <TableCell>Priority</TableCell>
            <TableCell>Status</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {tasks?.length > 0 ? (
            tasks
              .slice(0, 5)
              .map((task) => (
                <TableRow key={task._id}>
                  <TableCell>
                    {task.title}
                  </TableCell>

                  <TableCell>
                    {task.dueDate
                      ? new Date(
                        task.dueDate
                      ).toLocaleDateString()
                      : "N/A"}
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={task.priority}
                      color={getPriorityColor(
                        task.priority
                      )}
                      size="small"
                    />
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={task.status}
                      color={getStatusColor(
                        task.status
                      )}
                      size="small"
                    />
                  </TableCell>
                </TableRow>
              ))
          ) : (
            <TableRow>
              <TableCell
                colSpan={4}
                align="center"
              >
                No Tasks Found
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      {/* Action Buttons */}
      <div className="flex gap-3 mt-5">
        <Button
          variant="contained"
          onClick={() => navigate("/dashboard/tasks/new")}
        >
          + New Task
        </Button>

        <Button
          variant="contained"
          onClick={() => navigate("/dashboard/users/new")}
        >
          + New User
        </Button>
      </div>
    </Paper>
  );
};

export default RecentTaskTable;