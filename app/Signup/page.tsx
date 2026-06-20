"use client";

import { useState } from "react";
import axios from "axios";

export default function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/signup",
        formData,
        {
          headers: {
            "Content-Type": "application/json"
          }
        }
      );

      console.log(res.data);
      alert(res.data.message);

      setFormData({ name: "", email: "", password: "" });

    } catch (err) {
      console.log("ERROR:", err);

      if (err.response) {
        alert(err.response.data.error || "Backend error");
      } else {
        alert("Server not reachable");
      }
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded shadow-lg bg-white">
      
      <h2 className="text-2xl font-bold mb-4 text-center">
        Create Account
      </h2>

      <form onSubmit={handleSignup} className="flex flex-col gap-4">
        
        <input
          type="text"
          placeholder="Full Name"
          value={formData.name}
          onChange={(e) =>
            setFormData({ ...formData, name: e.target.value })
          }
          className="p-2 border rounded"
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) =>
            setFormData({ ...formData, email: e.target.value })
          }
          className="p-2 border rounded"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={formData.password}
          onChange={(e) =>
            setFormData({ ...formData, password: e.target.value })
          }
          className="p-2 border rounded"
          required
        />

        <button
          type="submit"
          className="bg-green-600 text-white p-2 rounded"
        >
          Sign Up
        </button>

      </form>
    </div>
  );
}