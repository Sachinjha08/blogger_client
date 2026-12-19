import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import axios from "../API/EndPoints";
import { FiEye, FiEyeOff, FiLock, FiMail, FiUser } from "react-icons/fi";
import AuthShell from "../components/AuthShell";

const Register = () => {
  const navigate = useNavigate();
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [value, setValue] = useState({
    userName: "",
    email: "",
    password: "",
  });
  const handleChange = (e) => {
    setValue({
      ...value,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const request = await axios.post(`/user/register`, value);
      const response = request.data;
      console.log(response);
      if (response.success) {
        toast.success(response.message);
        navigate("/login");
      }
    } catch (error) {
      if (error.response) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Network error. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Create your account"
      subtitle="Join the community in less than a minute."
      footer={
        <>
          Already registered? <Link to="/login">Login</Link>
        </>
      }
    >
      <form className="auth-form" onSubmit={handleSubmit}>
        <label className="field">
          <span>Username</span>
          <div className="input-wrap">
            <FiUser />
            <input
              type="text"
              name="userName"
              placeholder="johndoe"
              value={value.userName}
              onChange={handleChange}
              autoComplete="username"
              required
            />
          </div>
        </label>
        <label className="field">
          <span>Email</span>
          <div className="input-wrap">
            <FiMail />
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              value={value.email}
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
              placeholder="Create a password"
              value={value.password}
              onChange={handleChange}
              autoComplete="new-password"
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
          {loading ? <span className="spinner" /> : "Register"}
        </button>
      </form>
    </AuthShell>
  );
};

export default Register;
