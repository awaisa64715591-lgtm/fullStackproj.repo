"use client";

import { useState } from "react";
import axios from "axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email: email.toLowerCase(),
          password: password
        },
        {
          headers: {
            "Content-Type": "application/json"
          }
        }
      );

      console.log("Login Success:", res.data);

      // save token
      localStorage.setItem("token", res.data.token);

      alert("Login successful ✅");

    } catch (err) {
      console.log("Login Error:", err.response?.data || err.message);

      if (err.response) {
        alert(err.response.data.error);
      } else {
        alert("Server not reachable");
      }
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded shadow-lg bg-white">

      <h2 className="text-2xl font-bold mb-4 text-center">
        Login
      </h2>

      <form onSubmit={handleLogin} className="flex flex-col gap-4">

        <input
          type="email"
          placeholder="Email"
          className="p-2 border rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="p-2 border rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          Login
        </button>

      </form>
    </div>
  );
}