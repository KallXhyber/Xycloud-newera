"use client";
import { useState } from "react";
import { auth } from "../../lib/firebase";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      if (isRegister) {
        await createUserWithEmailAndPassword(auth, email, password);
        setMessage("✅ Akun berhasil dibuat!");
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        setMessage("✅ Login berhasil!");
      }
    } catch (err: any) {
      setMessage("❌ Error: " + err.message);
    }
  };

  return (
    <div>
      <Navbar />
      <main className="p-10 flex flex-col items-center">
        <h1 className="text-2xl font-bold">{isRegister ? "Register" : "Login"}</h1>
        <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3 w-80">
          <input
            type="email"
            placeholder="Email"
            className="border p-2 rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            className="border p-2 rounded"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button className="bg-blue-600 text-white p-2 rounded" type="submit">
            {isRegister ? "Register" : "Login"}
          </button>
        </form>
        <p className="mt-2 text-sm cursor-pointer text-blue-600" onClick={() => setIsRegister(!isRegister)}>
          {isRegister ? "Sudah punya akun? Login" : "Belum punya akun? Register"}
        </p>
        {message && <p className="mt-3">{message}</p>}
      </main>
      <Footer />
    </div>
  );
}