import { useState, useEffect } from "react";

const API_URL = "http://localhost:5000/api/users";

const EMPTY_FORM = { fullName: "", email: "", age: "", role: "student" };

export default function App() {
  // Managing form data using useState
  const [form, setForm] = useState(EMPTY_FORM);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetching all users
  const fetchUsers = async () => {
    try {
      setError("");
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error("Server returned " + res.status);
      const data = await res.json();
      setUsers(Array.isArray(data) ? data : data.users || []);
    } catch (err) {
      setError("Could not load users. Is the backend running on port 5000?");
    } finally {
      setLoading(false);
    }
  };

  // Loading users using useEffect
  useEffect(() => {
    fetchUsers();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Creating users
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError("");
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, age: Number(form.age) }),
      });
      if (!res.ok) throw new Error("Server returned " + res.status);
      setForm(EMPTY_FORM);
      fetchUsers();
    } catch (err) {
      setError("Could not create the user. Check the details and try again.");
    }
  };

  // Deleting users
  const handleDelete = async (id) => {
    try {
      setError("");
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Server returned " + res.status);
      setUsers((prev) => prev.filter((u) => (u._id || u.id) !== id));
    } catch (err) {
      setError("Could not delete the user. Try again.");
    }
  };

  return (
    <main className="page">
      <h1>User Management</h1>

      <section className="panel">
        <h2>Add New User</h2>
        <form onSubmit={handleSubmit} className="form">
          <label>
            Full Name
            <input
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              placeholder="Enter your name"
              required
            />
          </label>
          <label>
            Email
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </label>
          <label>
            Age
            <input
              type="number"
              name="age"
              min="1"
              value={form.age}
              onChange={handleChange}
              placeholder="Enter age"
              required
            />
          </label>
          <label>
            Role
            <select name="role" value={form.role} onChange={handleChange}>
              <option value="student">student</option>
              <option value="teacher">teacher</option>
              <option value="admin">admin</option>
            </select>
          </label>
          <button type="submit" className="primary">Create User</button>
        </form>
      </section>

      {error && <p className="error" role="alert">{error}</p>}

      <section className="panel">
        <h2>All Users {!loading && <span className="count">({users.length})</span>}</h2>
        {loading ? (
          <p className="muted">Loading users…</p>
        ) : users.length === 0 ? (
          <p className="muted">No users yet. Add one using the form above.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Full Name</th>
                  <th>Email</th>
                  <th>Age</th>
                  <th>Role</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => {
                  const id = u._id || u.id;
                  return (
                    <tr key={id}>
                      <td>{u.fullName || u.name}</td>
                      <td>{u.email}</td>
                      <td>{u.age}</td>
                      <td>{u.role}</td>
                      <td>
                        <button className="danger" onClick={() => handleDelete(id)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}
