import { useParams, useNavigate } from "react-router-dom";

export default function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  return <section className="panel placeholder-panel">
    <h2>Task Details</h2><p>Task reference: {id}</p>
    <p>Task information will be loaded from the API.</p>
    <button className="secondary-button" onClick={() => navigate("/tasks")}>Back to tasks</button>
  </section>;
}
