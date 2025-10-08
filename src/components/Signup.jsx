import React, { useState } from "react";
import toast from "react-hot-toast";

export default function Signup({ onSwitch }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:8080/signup", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({email, password})
      });
      const data = await res.json();
      if(res.ok){
        toast.success(data.message);
        onSwitch(); // switch to login
      } else {
        toast.error(data.message || "Signup failed");
      }
    } catch(err){
      toast.error("Server error");
    }
  }

  return (
    <div className="max-w-sm mx-auto mt-20 bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4 text-center">Sign Up</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} className="border p-2 rounded" required/>
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} className="border p-2 rounded" required/>
        <button type="submit" className="bg-teal-600 text-white px-4 py-2 rounded hover:bg-teal-700">Sign Up</button>
      </form>
      <p className="mt-2 text-center">Already have an account? <span className="text-teal-600 cursor-pointer" onClick={onSwitch}>Login</span></p>
    </div>
  )
}
