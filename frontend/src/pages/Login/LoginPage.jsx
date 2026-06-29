import { useState } from "react";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase/firebase";
import { useNavigate } from "react-router-dom";
import { FaUserShield } from "react-icons/fa";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const signup = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("Account Created Successfully");
    } catch (err) {
      alert(err.message);
    }
  };

  const login = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);

      alert("Login Successful");

      navigate("/citizen");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-black flex justify-center items-center">

      <div className="bg-slate-900/70 backdrop-blur-lg border border-slate-700 rounded-3xl p-10 w-[400px] shadow-2xl">

        <div className="flex justify-center mb-5">
          <div className="bg-blue-600 p-4 rounded-full">
            <FaUserShield className="text-white text-3xl" />
          </div>
        </div>

        <h1 className="text-4xl font-bold text-center text-white mb-2">
          Welcome Back
        </h1>

        <p className="text-center text-gray-400 mb-8">
          Login to CivicMind AI
        </p>

        <input
          type="email"
          placeholder="Email Address"
          className="w-full p-3 rounded-xl bg-slate-800 text-white mb-4 outline-none border border-slate-600"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 rounded-xl bg-slate-800 text-white mb-6 outline-none border border-slate-600"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={login}
          className="w-full bg-blue-600 hover:bg-blue-700 transition p-3 rounded-xl text-white font-semibold mb-3"
        >
          Login
        </button>

        <button
          onClick={signup}
          className="w-full border border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white transition p-3 rounded-xl"
        >
          Create Account
        </button>

      </div>

    </div>
  );
}