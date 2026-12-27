import { useState } from "react";
import { api } from "../api/client";
import { Card, Input, Button, Alert } from "../components";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";

const Register = () => {
  const [formData, setFormData] = useState({
    email: "",
    username: "",
    password: "",
    role: "customer",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      await api.post("/auth/register", formData);

      setStatus({
        type: "success",
        message:
          "Registration successful! Please check your email to verify your account.",
      });
      setFormData({ email: "", username: "", password: "", role: "customer" });
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message;
      setStatus({ type: "error", message: errorMessage });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-secondary dark:bg-slate-800 p-4">
      <Card className="w-full max-w-md p-8">
        <h2 className="text-2xl font-bold mb-6 text-center text-amber-600 dark:text-amber-400">
          Create Account
        </h2>

        {status.message && (
          <Alert variant={status.type} className="mb-4">
            {status.message}
          </Alert>
        )}

        <form onSubmit={handleRegister} className="space-y-4">
          <Input
            label="Username"
            value={formData.username}
            onChange={(e) =>
              setFormData({
                ...formData,
                username: e.target.value.toLowerCase(),
              })
            }
            required
            autoComplete="username"
          />
          <Input
            label="Email"
            type="email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })}
            required
            autoComplete="email"
          />
          <Input
            label="Password"
            type="password"
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })}
            required
            autoComplete="new-password"
          />
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-muted-foreground">
              Register as:
            </label>
            <select
              className="p-2 border rounded-md bg-card text-foreground"
              value={formData.role}
              onChange={(e) =>
                setFormData({ ...formData, role: e.target.value })}
            >
              <option value="customer">Customer (Instant Access)</option>
              <option value="staff">Staff (Requires Approval)</option>
            </select>
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Registering..." : "Sign Up"}
          </Button>
        </form>

        <p className="mt-4 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link to="/login" className="text-amber-600 dark:text-amber-400 hover:underline">
            Login
          </Link>
        </p>
      </Card>
    </div>
    </div>
  );
};

export default Register;
