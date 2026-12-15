import { Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function TaskList() {
  const navigate = useNavigate();
  return <section className="panel placeholder-panel">
    <div className="panel-heading">
      <div><h2>Tasks</h2><p>Manage tasks assigned to you and tasks you've created.</p></div>
      <button className="primary-button" onClick={() => navigate("/tasks/new")}><Plus size={18} /> New Task</button>
    </div>
    <div className="empty-state"><h3>Task list will appear here</h3><p>We'll connect this page to your backend API next.</p></div>
  </section>;
}
