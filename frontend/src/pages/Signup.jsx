import { Link, useNavigate } from "react-router";
import { useState } from "react";
import AuthForm from "../components/AuthForm";
import { API_BASE_URL } from "../services/apiConfig";

function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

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
      const response = await fetch(`${API_BASE_URL}/auth/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          role: "student",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Signup failed");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.user.role);
      localStorage.setItem("user", JSON.stringify(data.user));

      navigate("/");
    } catch (err) {
      setError(err instanceof TypeError ? "We could not reach the server. Please try again in a minute." : err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthForm
      title="Create your account"
      intro="You need an account to take tests and save your scores."
      error={error}
      fields={[
        { name: "name", label: "Your name", type: "text", autoComplete: "name" },
        { name: "email", label: "Email", type: "email", autoComplete: "email" },
        { name: "password", label: "Password", type: "password", autoComplete: "new-password" },
      ]}
      values={formData}
      onChange={handleChange}
      onSubmit={handleSubmit}
      loading={loading}
      submitLabel="Create account"
      busyLabel="Creating account…"
      footer={<>Already have an account? <Link to="/login" className="font-semibold text-ink underline underline-offset-4">Log in</Link></>}
    />
  );
}

export default Signup;
