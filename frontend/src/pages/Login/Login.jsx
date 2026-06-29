import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import {
  loginUser,
  googleLogin,
} from "../../services/authService";

import toast from "react-hot-toast";

export default function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      await loginUser(email, password);

      toast.success("Login Successful");

      if (
        email.toLowerCase() === "admin@gmail.com"
      ) {

        navigate("/authority");

      } else {

        navigate("/citizen");

      }

    } catch (err) {

      toast.error(err.message);

    }

  };

  const handleGoogle = async () => {

    try {

      const result = await googleLogin();

      toast.success("Google Login Successful");

      if (
        result.user.email.toLowerCase() ===
        "admin@gmail.com"
      ) {

        navigate("/authority");

      } else {

        navigate("/citizen");

      }

    } catch (err) {

      toast.error(err.message);

    }

  };  return (

    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 p-6">

      <div className="glass-card w-full max-w-md p-8">

        <h1 className="text-4xl glow-title text-center mb-8">

          🔐 Login

        </h1>

        <form
          onSubmit={handleLogin}
          className="space-y-5"
        >

          <input
            type="email"
            placeholder="Email"
            className="glass-input"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="glass-input"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            className="glass-button w-full py-3"
          >

            Login

          </button>

        </form>

        <button
          onClick={handleGoogle}
          className="w-full mt-4 bg-white text-black rounded-xl py-3 font-bold hover:bg-gray-200 transition"
        >

          Continue with Google

        </button>

        <p className="text-center text-gray-400 mt-6">

          Don't have an account?

          <Link
            to="/register"
            className="text-cyan-400 ml-2"
          >

            Register

          </Link>

        </p>

      </div>

    </div>

  );

}