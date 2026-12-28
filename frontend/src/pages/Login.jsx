import { Link, useLocation, useNavigate } from "react-router";
import { useState } from "react";
import AuthForm from "../components/AuthForm";
import { API_BASE_URL } from "../services/apiConfig";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const redirectTo =
    typeof location.state?.from === "string" && location.state.from.trim()
      ? location.state.from
      : null;

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      const role = data?.user?.role?.toLowerCase?.() || "";

      localStorage.setItem("token", data.token);
      localStorage.setItem("role", role);
      localStorage.setItem("user", JSON.stringify(data.user));

      if (role === "admin" || role === "staff") {
        navigate("/admin/dashboard", { replace: true });
        return;
      }

      if (redirectTo) {
        navigate(redirectTo, { replace: true });
        return;
      }

      navigate("/", { replace: true });
    } catch (err) {
      setError(err instanceof TypeError ? "We could not reach the server. Please try again in a minute." : err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthForm
      title="Welcome back"
      intro="Log in to take tests and see your scores."
      notice={redirectTo && "Log in first, and we will take you right back."}
      error={error}
      fields={[
        { name: "email", label: "Email", type: "email", autoComplete: "email" },
        { name: "password", label: "Password", type: "password", autoComplete: "current-password" },
      ]}
      values={formData}
      onChange={handleChange}
      onSubmit={handleSubmit}
      loading={loading}
      submitLabel="Log in"
      busyLabel="Logging in…"
      footer={<>New here? <Link to="/signup" className="font-semibold text-ink underline underline-offset-4">Create an account</Link></>}
    />
  );
}

export default Login;
