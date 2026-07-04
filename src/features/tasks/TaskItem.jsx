const TaskItem = ({ item }) => {
  return (
    <div>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
      <p>{item.priority}</p>
      <p>{item.status}</p>
    </div>
  );
};

export default TaskItem;
