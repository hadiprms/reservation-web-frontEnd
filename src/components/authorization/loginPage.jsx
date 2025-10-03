import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import PostDataQuery from "../../common/postDataQuery";
import Input from "../../generics/input";
import Button from "../../generics/button";
import { useAuth } from "../../common/authContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const apiUrl = import.meta.env.VITE_REACT_APP_DATABASE_PORT;
      const result = await PostDataQuery.post(`http://localhost:${apiUrl}/login`, {
        email,
        password,
      });

      if (result?.token) {
        login(result.token); // Set auth context and localStorage
        setSuccess("Login successful! Redirecting...");
        setError("");
        setTimeout(() => navigate("/"), 1500);
      } else {
        setError("Login failed. Invalid response.");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Login failed. Please check your credentials.");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "linear-gradient(135deg, #177fa4 0%, #3bb0c3 100%)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          backgroundColor: "#ffffff",
          padding: "40px 30px",
          borderRadius: "12px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
          width: "100%",
          maxWidth: "400px",
          textAlign: "center",
        }}
      >
        <h2 style={{ color: "#177fa4", marginBottom: "30px" }}>Welcome Back</h2>
        <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <Input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Button
            text="Login"
            type="submit"
          />
        </form>
        {error && <div style={{ color: "red", marginTop: "15px" }}>{error}</div>}
        {success && <div style={{ color: "green", marginTop: "15px" }}>{success}</div>}
        <p style={{ marginTop: "20px", fontSize: "14px", color: "#555" }}>
          Don't have an account? <a href="/signup" style={{ color: "#177fa4" }}>Sign Up</a>
        </p>
      </div>
    </div>
  );
};

export default Login;