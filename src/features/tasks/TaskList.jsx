import TaskItem from "./TaskItem";

function TaskList({ tasks }) {
  return (
    <div>
      {tasks.map((task) => (
        <TaskItem item={task} key={task.id} />
      ))}
    </div>
  );
}

export default TaskList;
