import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import PostDataQuery from "../../common/postDataQuery";
import Input from "../../generics/input";
import Button from "../../generics/button";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();  // hook for navigation

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const apiUrl = import.meta.env.VITE_REACT_APP_DATABASE_PORT;
            console.log("API URL:", apiUrl);

            const result = await PostDataQuery.post(`http://localhost:${apiUrl}/login`, {
                email,
                password
            });

            console.log("Login result:", result);

            // Assuming your API returns { token: "..." }
            if (result?.token) {
                localStorage.setItem("token", result.token);
                setError("");
                navigate("/"); // redirect to /home
            } else {
                setError("Login failed. Invalid response.");
            }
        } catch (err) {
            console.error("Login error:", err);
            setError("Login failed. Please check your credentials.");
        }
    };

    return (
        <form onSubmit={handleLogin}>
            <Input
                type="email"
                placeholder="Email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
            />
            <Input
                type="password"
                placeholder="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
            />
            <Button text="Login" type="submit"
                style={{width: "100%", maxWidth: "400px", display: "flex", margin: "auto", justifyContent: "center", alignItems: "center"}}
            />
            {error && <div style={{color: "red"}}>{error}</div>}
        </form>
    );
};

export default Login;
