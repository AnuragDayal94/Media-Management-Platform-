import { useState } from "react";
import api from "../api/axios";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import toast from "react-hot-toast";


function Login() {

    const navigate = useNavigate();

    const { setToken } = useContext( AuthContext );


  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        
        const res =
          await api.post(
            "/auth/login",
            {
              email,
              password
            }
          );

        localStorage.setItem(
            "token",
            res.data.token
            );

            setToken(
            res.data.token
            );

            toast.success(
              "Login successful"
            );

            navigate("/events");

      } catch (error) {

        console.log(error);

        toast.error(
          "Invalid credentials"
        );

      }

    };

  return (
    <div className="min-h-screen flex items-center justify-center">

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 w-80"
      >

        <h1 className="text-3xl font-bold">
          Login
        </h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          className="border p-2"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          className="border p-2"
        />

        <button
          className="bg-black text-white p-2"
        >
          Login
        </button>

      </form>

    </div>
  );
}

export default Login;