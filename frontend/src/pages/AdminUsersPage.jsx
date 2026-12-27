import { useState, useEffect } from "react";
import { api } from "../api/client";
import { Card, Input, Button, Alert, Badge } from "../components";
import { approveStaff } from "../api/admin.api";

const AdminUsersPage = () => {
  const [form, setForm] = useState({
    email: "",
    username: "",
    password: "",
    role: "staff",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [users, setUsers] = useState([]);
  const [listLoading, setListLoading] = useState(true);
  const [listError, setListError] = useState("");

  const fetchusers = async () => {
    try {
      setListLoading(true);
      setListError("");

      const response = await api.get("/admin/users");
      const userList = response || [];

      if (Array.isArray(userList)) {
        setUsers(userList);
      }
    } catch (error) {
      setListError(
        error.response?.data?.message ||
          error.message ||
          "Failed to fetch the users."
      );
    } finally {
      setListLoading(false);
    }
  };

  useEffect(() => {
    fetchusers();
  }, []);

  const handleApprove = async (userId) => {
    try {
      await approveStaff(userId);

      // Update local state immediately
      setUsers((prevUsers) =>
        prevUsers.map((user) =>
          user._id === userId ? { ...user, isEmailVerified: true } : user
        )
      );

      alert("Staff member approved successfully!");
    } catch (err) {
      alert(err.message || "Failed to approve user");
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      if (!form.email || !form.username || !form.password) {
        throw new Error("All fields are required.");
      }

      await api.post("/admin/create-user", form);

      setSuccess(`Account for ${form.username} created successfully.`);

      setForm({ email: "", username: "", password: "", role: "staff" });

      await fetchusers();
    } catch (err) {
      setError(
        err?.response?.message || err.message || "Failed to create user."
      );
    } finally {
      setLoading(false);
      setTimeout(() => setSuccess(""), 3000);
    }
  };

  const handleDelete = async (userId) => {
    if (!window.confirm("Permanently delete this user")) return;
    try {
      await api.request(`/admin/users/${userId}`, { method: "DELETE" });
      setUsers((prev) => prev.filter((u) => u._id !== userId));
      setSuccess("User deleted successfully.");
      fetchusers();
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setListError("Delete failed" + err.message);
    }
  };

  const handleToggleRole = async (user) => {
    const newRole = user.targetRole;
    try {
      await api.patch(`/admin/users/${user._id}/role`, { role: newRole });
      setSuccess(`Role updated to ${newRole} for ${user.username}`);
      fetchusers();
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setListError("Role update failed" + err.message);
    }
  };
  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Left Column: Create Form */}
      <div className="lg:col-span-1 space-y-6">
        <h2 className="text-2xl font-bold text-foreground">User Management</h2>
        <Card className="p-6 sticky top-24">
          <h3 className="text-xl font-semibold mb-4 text-foreground">Create New Account</h3>
          {error && (
            <Alert variant="error" className="mb-4">
              {error}
            </Alert>
          )}
          {success && (
            <Alert variant="success" className="mb-4">
              {success}
            </Alert>
          )}

          <form onSubmit={handleCreate} className="space-y-4">
            <Input
              label="Email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              disabled={loading}
            />
            <Input
              label="Username"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              disabled={loading}
            />
            <Input
              label="Password"
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              disabled={loading}
            />
            <div className="flex flex-col">
              <label className="text-sm font-medium text-muted-foreground mb-1">
                Role
              </label>
              <select
                className="px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-amber-500 bg-card text-foreground"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                disabled={loading}
              >
                <option value="staff">Staff</option>
                <option value="admin">Admin</option>
                <option value="customer">Customer</option>
              </select>
            </div>
            <Button type="submit" disabled={loading} className="w-full">
              {loading ? "Creating..." : "Create Account"}
            </Button>
          </form>
        </Card>
      </div>

      {/* Right Column: User List Table */}
      <div className="lg:col-span-2">
        <h3 className="text-2xl font-semibold mb-6 text-foreground">
          All Users ({users.length})
        </h3>

        {listError && (
          <Alert variant="error" className="mb-4">
            {listError}
          </Alert>
        )}

        {listLoading ? (
          <div className="text-center py-20 bg-card rounded-xl border border-border animate-pulse">
            Loading user database...
          </div>
        ) : (
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-border">
                <thead className="bg-secondary dark:bg-slate-800">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-bold text-muted-foreground uppercase">
                      User Info
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-bold text-muted-foreground uppercase">
                      Role & Status
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-bold text-muted-foreground uppercase">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-card divide-y divide-border">
                  {users.map((user) => (
                    <tr
                      key={user._id}
                      className="hover:bg-secondary dark:hover:bg-slate-800/50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="font-medium text-foreground">
                          {user.username}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {user.email}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <select
                            className={`text-xs font-semibold px-2 py-1 rounded-md border focus:ring-1 focus:ring-amber-500 bg-card ${
                              user.role === "admin" ? "text-red-400 dark:text-red-300 border-red-800/50" : 
                              user.role === "staff" ? "text-blue-400 dark:text-blue-300 border-blue-800/50" : "text-muted-foreground border-border"
                            }`}
                            value={user.role}
                            onChange={(e) =>
                              handleToggleRole({
                                ...user,
                                targetRole: e.target.value,
                              })
                            }
                          >
                            <option value="customer">Customer</option>
                            <option value="staff">Staff</option>
                            <option value="admin">Admin</option>
                          </select>

                          {user.role === "staff" && (
                            <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full w-fit ${
                              user.isEmailVerified 
                                ? "bg-green-900/20 text-green-400" 
                                : "bg-amber-900/20 text-amber-400 animate-pulse"
                            }`}>
                              {user.isEmailVerified ? "Approved" : "Pending Approval"}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right space-x-2">
                        {/* unverified staff's state change */}
                        {user.role === "staff" && !user.isEmailVerified && (
                          <button
                            onClick={() => handleApprove(user._id)}
                            className="text-xs font-bold text-green-400 hover:text-green-300 bg-green-900/20 px-2 py-1 rounded border border-green-800/50"
                          >
                            Approve
                          </button>
                        )}
                        <button
                          onClick={() => handleDelete(user._id)}
                          className="text-xs font-semibold text-red-400 hover:text-red-300"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default AdminUsersPage;
