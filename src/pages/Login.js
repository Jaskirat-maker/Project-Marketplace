import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import "./Login.css"; // we’ll style it next

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ Thapar email check
    if (!email.endsWith("@thapar.edu")) {
      alert("Only @thapar.edu emails are allowed!");
      return;
    }

    try {
      if (isRegistering) {
        await createUserWithEmailAndPassword(auth, email, password);
        alert("Registration successful! Redirecting...");
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        alert("Login successful! Redirecting...");
      }

      // ✅ Save login session
      localStorage.setItem("userEmail", email);
      navigate("/home");

    } catch (error) {
      alert("Error: " + error.message);
    }
  };

  return (
    <div className="login-container">
      <h2>{isRegistering ? "Register" : "Login"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter Thapar Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">
          {isRegistering ? "Register" : "Login"}
        </button>
      </form>
      <p>
        {isRegistering
          ? "Have an account? "
          : "Don’t have an account? "}
        <span
          onClick={() => setIsRegistering(!isRegistering)}
          style={{ color: "#66ccff", cursor: "pointer" }}
        >
          {isRegistering ? "Login" : "Register"}
        </span>
      </p>
    </div>
  );
}

export default Login;
