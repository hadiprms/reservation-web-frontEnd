import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import PostDataQuery from "../../common/postDataQuery";
import Input from "../../generics/input";
import Button from "../../generics/button";

const Signup = () => {
    const [email, setEmail] = useState("");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [password, setPassword] = useState("");
    const [roleRequest, setRoleRequest] = useState(null);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const navigate = useNavigate();

    const handleSignup = async (e) => {
        e.preventDefault();
        try {
            const apiUrl = import.meta.env.VITE_REACT_APP_DATABASE_PORT;
            const result = await PostDataQuery.post(`http://localhost:${apiUrl}/signup`, {
                email,
                password,
                firstName,
                lastName,
                roleRequest
            });

            if (result?.token) {
                localStorage.setItem("token", result.token);
                setSuccess("Signup successful! Redirecting...");
                setError("");
                setTimeout(() => navigate("/"), 1500); // Redirect after 1.5s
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
        <form onSubmit={handleSignup}>
            <Input
                type="text"
                placeholder="First Name"
                value={firstName}
                onChange={e => setFirstName(e.target.value)}
                required
            />
            <Input
                type="text"
                placeholder="Last Name"
                value={lastName}
                onChange={e => setLastName(e.target.value)}
                required
            />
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
            <label
                style={{width: "100%", maxWidth: "400px", display: "flex", margin: "10px auto", justifyContent: "center", alignItems: "center"}}
            >
                I want to be a Marketer in site:
                <input
                    type="checkbox"
                    checked={roleRequest === "Marketer"} // checked if roleRequest is "Marketer"
                    onChange={(e) => {
                        if (e.target.checked) {
                            setRoleRequest("Marketer"); // assign "Marketer"
                        } else {
                            setRoleRequest(""); // reset if unchecked
                        }
                    }}
                />
            </label>
            <Button text="Sign up" type="submit"
                style={{width: "100%", maxWidth: "400px", display: "flex", margin: "auto", justifyContent: "center", alignItems: "center"}}
            />
            {error && <div style={{color: "red"}}>{error}</div>}
            {success && <div style={{color: "green"}}>{success}</div>}
        </form>
    );
};

export default Signup;