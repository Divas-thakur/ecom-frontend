import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [form, setForm] = useState({ email: "", password: "" });

  const navigate = useNavigate();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSignup(e) {
    e.preventDefault();

    let loginUser = JSON.parse(localStorage.getItem("loginUser"));

    if (!loginUser) {
      alert("Please login first");
      return;
    }

    if (form.email === loginUser.email && form.password === loginUser.password) {
      alert("Signup Successful");

      // reset input
      setForm({ email: "", password: "" });

      navigate("/Home");
    } else {
      alert("Email or Password does NOT match Login details");
    }
  }

  return (
    <div className="flex justify-center items-center h-screen bg-gray-200">

      <form onSubmit={handleSignup} className="bg-white p-6 rounded shadow w-[350px]">
        <h1 className="text-2xl font-bold text-center mb-4">Signup</h1>

        <input
          name="email"
          onChange={handleChange}
          value={form.email}
          placeholder="Email"
          className="border p-2 w-full rounded mb-3"
        />

        <input
          name="password"
          onChange={handleChange}
          value={form.password}
          type="password"
          placeholder="Password"
          className="border p-2 w-full rounded mb-3"
        />

        <button className="bg-green-600 text-white p-2 rounded w-full">
          Signup
        </button>
      </form>

    </div>
  );
};

export default Signup;


