import { useNavigate } from "react-router-dom";

export default function TaskForm() {
  const navigate = useNavigate();
  return <section className="panel placeholder-panel">
    <h2>Create a Task</h2><p>The task creation form will be implemented in the task management step.</p>
    <button className="secondary-button" onClick={() => navigate("/tasks")}>Back to tasks</button>
  </section>;
}
