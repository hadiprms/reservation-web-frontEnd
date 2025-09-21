import React, { useState } from "react";
import PostDataQuery from "../../../../common/postDataQuery";














  //not commit check the codes we should change somes





  












const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Replace with your API endpoint for contact messages
      const result = await PostDataQuery.post("http://localhost:5000/contact", {
        name,
        email,
        message,
      });

      if (result?.status === "success") {
        setSuccess("Message sent successfully!");
        setError("");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setError("Failed to send message. Please try again.");
        setSuccess("");
      }
    } catch (err) {
      setError("Error sending message. Please try again.");
      setSuccess("");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #177fa4 0%, #3bb0c3 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "40px 20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          backgroundColor: "#fff",
          borderRadius: "12px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
          padding: "40px 30px",
          maxWidth: "800px",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: "30px",
        }}
      >
        <h2 style={{ color: "#177fa4", textAlign: "center" }}>Contact Us</h2>

        {/* Contact Info */}
        <div style={{ display: "flex", justifyContent: "space-around", flexWrap: "wrap", gap: "20px" }}>
          <div>
            <h4 style={{ color: "#177fa4" }}>Address</h4>
            <p>123 Main Street, City, Country</p>
          </div>
          <div>
            <h4 style={{ color: "#177fa4" }}>Phone</h4>
            <p>+12 816648</p>
          </div>
          <div>
            <h4 style={{ color: "#177fa4" }}>Email</h4>
            <p>support@example.com</p>
          </div>
          <div>
            <h4 style={{ color: "#177fa4" }}>Follow Us</h4>
            <p>
              <a href="#" style={{ color: "#177fa4", textDecoration: "none" }}>Facebook</a> |{" "}
              <a href="#" style={{ color: "#177fa4", textDecoration: "none" }}>Twitter</a> |{" "}
              <a href="#" style={{ color: "#177fa4", textDecoration: "none" }}>LinkedIn</a>
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "20px" }}
        >
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={{
              padding: "12px 15px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "16px",
              outline: "none",
            }}
          />
          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
              padding: "12px 15px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "16px",
              outline: "none",
            }}
          />
          <textarea
            placeholder="Your Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            rows={5}
            style={{
              padding: "12px 15px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "16px",
              outline: "none",
              resize: "vertical",
            }}
          />
          <button
            type="submit"
            style={{
              backgroundColor: "#177fa4",
              color: "#fff",
              padding: "12px 0",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "16px",
              transition: "0.3s",
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#145f7a")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#177fa4")}
          >
            Send Message
          </button>
        </form>

        {success && <div style={{ color: "green", textAlign: "center" }}>{success}</div>}
        {error && <div style={{ color: "red", textAlign: "center" }}>{error}</div>}
      </div>
    </div>
  );
};

export default Contact;
