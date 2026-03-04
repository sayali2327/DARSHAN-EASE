import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password }
      );

      localStorage.setItem("token", res.data.token);

      alert("Login Successful 🎉");
      navigate("/");
    } catch (err) {
      alert("Invalid credentials");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f5f1ea",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div className="text-center w-100">

        {/* Logo */}
        <div
          style={{
            width: "80px",
            height: "80px",
            background: "linear-gradient(135deg, #f39c12, #f1c40f)",
            borderRadius: "50%",
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "35px",
            color: "white",
          }}
        >
          🕉
        </div>

        <h2 className="mt-3" style={{ color: "#f39c12", fontWeight: "bold" }}>
          DarshanEase
        </h2>
        <p style={{ color: "#555" }}>Welcome back, devotee</p>

        {/* Card */}
        <div
          className="card shadow-lg p-4 mx-auto mt-4"
          style={{
            maxWidth: "450px",
            borderRadius: "20px",
          }}
        >
          <h3 className="mb-4">Login</h3>

          <form onSubmit={handleLogin}>

            <div className="mb-3 text-start">
              <label>Email</label>
              <input
                type="email"
                className="form-control mt-2"
                placeholder="Enter your email"
                required
                onChange={(e) => setEmail(e.target.value)}
                style={{ borderRadius: "10px" }}
              />
            </div>

            <div className="mb-3 text-start">
              <label>Password</label>
              <input
                type="password"
                className="form-control mt-2"
                placeholder="Enter your password"
                required
                onChange={(e) => setPassword(e.target.value)}
                style={{ borderRadius: "10px" }}
              />
            </div>

            <button
              className="btn w-100 mt-3"
              style={{
                background: "linear-gradient(135deg, #f39c12, #f1c40f)",
                border: "none",
                color: "white",
                padding: "10px",
                borderRadius: "12px",
                fontWeight: "bold",
              }}
            >
              Login
            </button>
          </form>

          <p className="mt-3">
            Don't have an account?{" "}
            <Link to="/register" style={{ color: "#f39c12" }}>
              Register here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;