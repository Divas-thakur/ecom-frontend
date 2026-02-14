import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const nameRef = useRef();
  const emailRef = useRef();
  const passRef = useRef();
  const navigate = useNavigate();

  function handleLogin() {
    let name = nameRef.current.value;
    let email = emailRef.current.value;
    let password = passRef.current.value;

    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }
     
        localStorage.setItem( "loginUser", JSON.stringify({ email, password })
    );

    alert("Login Successful");

    
    nameRef.current.value = "";
    emailRef.current.value = "";
    passRef.current.value = "";

    navigate("/Signup");
  }

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">

      <div className="bg-white p-6 rounded shadow w-[350px]">
        <h1 className="text-2xl font-bold text-center mb-4">Login</h1>

        <input ref={nameRef} placeholder="Name"
          className="border p-2 w-full rounded mb-3" />

        <input ref={emailRef} placeholder="Email"
          className="border p-2 w-full rounded mb-3" />

        <input ref={passRef} type="password" placeholder="Password"
          className="border p-2 w-full rounded mb-3" />

    
        <button
          type="button"
          onClick={handleLogin}
          className="bg-blue-600 text-white p-2 rounded w-full"
        >
          Login
        </button>
      </div>

    </div>
  );
};

export default Login;

