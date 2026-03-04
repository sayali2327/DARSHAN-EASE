import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/auth/register", {
        name,
        email,
        password,
      });

      alert("Registration Successful 🎉");
      navigate("/login");
    } catch (err) {
      alert("Registration Failed");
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

        {/* Logo Section */}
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
        <p style={{ color: "#555" }}>Begin your spiritual journey</p>

        {/* Card */}
        <div
          className="card shadow-lg p-4 mx-auto mt-4"
          style={{
            maxWidth: "450px",
            borderRadius: "20px",
          }}
        >
          <h3 className="mb-4">Register</h3>

          <form onSubmit={handleRegister}>

            <div className="mb-3 text-start">
              <label>Name</label>
              <input
                type="text"
                className="form-control mt-2"
                placeholder="Enter your name"
                required
                onChange={(e) => setName(e.target.value)}
                style={{ borderRadius: "10px" }}
              />
            </div>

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
                placeholder="Create a password"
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
              Register
            </button>
          </form>

          <p className="mt-3">
            Already have an account?{" "}
            <Link to="/login" style={{ color: "#f39c12" }}>
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;