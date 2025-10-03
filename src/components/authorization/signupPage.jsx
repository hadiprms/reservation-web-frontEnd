import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import PostDataQuery from "../../common/postDataQuery";
import Input from "../../generics/input";
import Button from "../../generics/button";
import { useAuth } from "../../common/authContext";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [password, setPassword] = useState("");
  const [roleRequest, setRoleRequest] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const apiUrl = import.meta.env.VITE_REACT_APP_DATABASE_PORT;
      const result = await PostDataQuery.post(`http://localhost:${apiUrl}/signup`, {
        email,
        password,
        firstName,
        lastName,
        roleRequest,
      });
      console.log(result);

      if (result?.token) {
        login(result.token); // Set auth context and localStorage
        setSuccess("Signup successful! Redirecting...");
        setError("");
        setTimeout(() => navigate("/"), 1500);
      } else {
        setError("Signup failed. Invalid response.");
        setSuccess("");
      }
    } catch (err) {
      setError("Signup failed. Please try again.");
      setSuccess("");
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
        <h2 style={{ color: "#177fa4", marginBottom: "30px" }}>Create Account</h2>
        <form onSubmit={handleSignup} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <Input
            type="text"
            placeholder="First Name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
            style={{
              padding: "12px 15px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              outline: "none",
              fontSize: "16px",
              transition: "0.3s",
            }}
          />
          <Input
            type="text"
            placeholder="Last Name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
            style={{
              padding: "12px 15px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              outline: "none",
              fontSize: "16px",
              transition: "0.3s",
            }}
          />
          <Input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
              padding: "12px 15px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              outline: "none",
              fontSize: "16px",
              transition: "0.3s",
            }}
          />
          <Input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{
              padding: "12px 15px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              outline: "none",
              fontSize: "16px",
              transition: "0.3s",
            }}
          />
          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              fontSize: "14px",
              color: "#555",
            }}
          >
            <input
              type="checkbox"
              checked={roleRequest === "Marketer"}
              onChange={(e) => {
                if (e.target.checked) setRoleRequest("Marketer");
                else setRoleRequest("");
              }}
            />
            I want to be a Marketer
          </label>
          <Button
            text="Sign Up"
            type="submit"
            style={{
              width: "100%",
              backgroundColor: "#177fa4",
              color: "#fff",
              fontSize: "16px",
              padding: "12px 0",
              borderRadius: "8px",
              border: "none",
              cursor: "pointer",
              transition: "0.3s",
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#145f7a")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#177fa4")}
          />
        </form>
        {error && <div style={{ color: "red", marginTop: "15px" }}>{error}</div>}
        {success && <div style={{ color: "green", marginTop: "15px" }}>{success}</div>}
        <p style={{ marginTop: "20px", fontSize: "14px", color: "#555" }}>
          Already have an account? <a href="/login" style={{ color: "#177fa4" }}>Login</a>
        </p>
      </div>
    </div>
  );
};

export default Signup;