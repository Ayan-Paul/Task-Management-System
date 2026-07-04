import { useState } from "react";

import TaskList from "./TaskList";

const TASKS = [
  {
    id: "TASK-001",
    title: "Design Login Page",
    description:
      "Create a responsive login page with email and password fields, including validation and error handling.",
    createdBy: "Alice Johnson",
    createdAt: "2026-07-01T09:15:00Z",
    priority: "High",
    label: "Frontend",
    updatedAt: "2026-07-02T14:30:00Z",
    isDeleted: false,
    status: "In Progress",
  },
  {
    id: "TASK-002",
    title: "Implement User Authentication",
    description:
      "Develop JWT-based authentication APIs for user login, registration, and token refresh.",
    createdBy: "Bob Smith",
    createdAt: "2026-07-02T11:00:00Z",
    priority: "Critical",
    label: "Backend",
    updatedAt: "2026-07-03T08:45:00Z",
    isDeleted: false,
    status: "Pending",
  },
  {
    id: "TASK-003",
    title: "Write API Documentation",
    description:
      "Document all authentication endpoints with request/response examples using OpenAPI specification.",
    createdBy: "Carol Davis",
    createdAt: "2026-07-03T15:20:00Z",
    priority: "Medium",
    label: "Documentation",
    updatedAt: "2026-07-04T10:10:00Z",
    isDeleted: false,
    status: "Completed",
  },
];

const TaskPage = () => {
  const [tasks] = useState(TASKS);
  return (
    <div>
      <TaskList tasks={tasks} />
    </div>
  );
};

export default TaskPage;
