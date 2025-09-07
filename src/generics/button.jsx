import React from "react";
import "../styles/genericsStyles/button.css";

const Button = ({ text, onClick, className = "", ...props }) => {
  return (
    <button
      onClick={onClick}
      className={`custom-btn ${className}`}
      {...props}
    >
      {text}
    </button>
  );
};

export default Button;

