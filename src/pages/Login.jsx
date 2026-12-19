import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authActions } from "../redux/store";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import axios from "../API/EndPoints";
import { FiEye, FiEyeOff, FiLock, FiMail } from "react-icons/fi";
import AuthShell from "../components/AuthShell";

const Login = () => {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await axios.post(`/user/login`, formData);
      const data = res?.data;
      if (data?.success && data?.user) {
        localStorage.setItem("userId", data.user._id);
        if (data.user.role) {
          localStorage.setItem("role", data.user.role);
        }
      }
      dispatch(authActions.login());
      toast.success("Login successful!");
      navigate("/");
    } catch (error) {
      setError("Login failed. Invalid credentials.");
      toast.error("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Login to continue to your account."
      footer={
        <>
          New here? <Link to="/register">Create an account</Link>
        </>
      }
    >
      <form className="auth-form" onSubmit={handleSubmit}>
        {error && (
          <p className="error" key={error}>
            {error}
          </p>
        )}
        <label className="field">
          <span>Email</span>
          <div className="input-wrap">
            <FiMail />
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              required
            />
          </div>
        </label>
        <label className="field">
          <span>Password</span>
          <div className="input-wrap">
            <FiLock />
            <input
              type={showPw ? "text" : "password"}
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              autoComplete="current-password"
              required
            />
            <button
              type="button"
              className="eye"
              onClick={() => setShowPw((s) => !s)}
              aria-label="Toggle password visibility"
            >
              {showPw ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>
        </label>
        <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
          {loading ? <span className="spinner" /> : "Login"}
        </button>
      </form>
    </AuthShell>
  );
};

export default Login;
