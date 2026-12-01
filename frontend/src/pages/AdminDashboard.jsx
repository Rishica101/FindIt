import { useEffect, useState } from "react";
import api from "../services/api";

export default function AdminDashboard() {
  const [summary, setSummary] = useState(null);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      const [stats, userData] = await Promise.all([
        api.get("/admin/summary"),
        api.get("/admin/users")
      ]);

      setSummary(stats.data.summary);
      setUsers(userData.data.users);

    } catch (error) {
      setError(
        error.response?.data?.message || "Could not load dashboard"
      );
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const deleteUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;

    try {
      await api.delete(`/admin/users/${id}`);
      loadData();
    } catch (error) {
      setError(error.response?.data?.message || "Delete failed");
    }
  };

  return (
    <main className="container">

      <h1>Admin Dashboard</h1>

      {error && <p className="error">{error}</p>}

      {summary && (
        <div className="stats">
          <div><b>{summary.users}</b><span>Users</span></div>
          <div><b>{summary.items}</b><span>Items</span></div>
          <div><b>{summary.claims}</b><span>Claims</span></div>
        </div>
      )}

      <h2>Manage Users</h2>

      {users.map(user => (
        <div className="item-card card-body" key={user._id}>

          <h3>{user.name}</h3>
          <p>{user.email}</p>
          <p>Role: {user.role}</p>

          {user.role !== "admin" && (
            <button
              className="danger-btn"
              onClick={() => deleteUser(user._id)}
            >
              Delete User
            </button>
          )}

        </div>
      ))}

    </main>
  );
}
