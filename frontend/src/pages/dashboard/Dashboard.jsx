import {
    ListTodo, Clock3, CircleCheck, AlertCircle,
    Plus, ArrowUpRight, CalendarDays
} from "lucide-react";

const stats = [
    { title: "Total Tasks", value: "24", note: "Across your workspace", icon: ListTodo, color: "sage" },
    { title: "In Progress", value: "08", note: "Currently being worked on", icon: Clock3, color: "amber" },
    { title: "Completed", value: "12", note: "Successfully finished", icon: CircleCheck, color: "green" },
    { title: "Overdue", value: "04", note: "Needs your attention", icon: AlertCircle, color: "red" }
];

export default function Dashboard() {
    return (
        <div className="page-content">
            <div className="welcome-row">
                <div>
                    <span className="eyebrow">OVERVIEW</span>
                    <h1>Dashboard</h1>
                    <p>Here's what's happening with your tasks today.</p>
                </div>
                <button className="primary-button">
                    <Plus size={18} /> Create New Task
                </button>
            </div>

            <section className="stats-grid">
                {stats.map(({ title, value, note, icon: Icon, color }) => (
                    <article className="stat-card" key={title}>
                        <div className={`stat-icon ${color}`}><Icon size={21} /></div>
                        <div className="stat-value">{value}</div>
                        <h3>{title}</h3>
                        <p>{note}</p>
                    </article>
                ))}
            </section>

            <section className="dashboard-grid">
                <div className="content-card recent-card">
                    <div className="card-heading">
                        <div>
                            <h2>Recent Tasks</h2>
                            <p>Your latest task activity</p>
                        </div>
                        <a href="/tasks">View all <ArrowUpRight size={15} /></a>
                    </div>

                    <div className="empty-state">
                        <div className="empty-icon"><ListTodo size={25} /></div>
                        <h3>No tasks to display yet</h3>
                        <p>Your tasks will appear here once they are created.</p>
                    </div>
                </div>

                <div className="content-card schedule-card">
                    <div className="card-heading">
                        <div>
                            <h2>Upcoming Deadlines</h2>
                            <p>Keep track of what's next</p>
                        </div>
                        <CalendarDays size={20} className="muted-icon" />
                    </div>
                    <div className="empty-state compact">
                        <div className="empty-icon"><CalendarDays size={24} /></div>
                        <h3>Nothing scheduled</h3>
                        <p>No upcoming deadlines right now.</p>
                    </div>
                </div>
            </section>
        </div>
    );
}
