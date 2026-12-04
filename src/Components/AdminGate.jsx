import { useState } from "react";
import { API_URL } from "../api";

export default function AdminGate({ children }) {
  const [key, setKey] = useState("");
  const [allowed, setAllowed] = useState(false);
  const [error, setError] = useState("");

  if (allowed) return children;

  const login = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch(`${API_URL}/api/admin/check`, { headers: { "x-admin-key": key } });
      const data = await res.json();
      if (data.success) setAllowed(true);
      else setError("Password মিলছে না।");
    } catch {
      setError("সার্ভারে সংযোগ হয়নি। server.js চালু আছে কিনা দেখুন।");
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#103D29] p-4">
      <form onSubmit={login} className="w-full max-w-sm space-y-4 rounded-3xl bg-[#FFF9ED] p-8 shadow-2xl">
        <h1 className="text-center text-2xl font-bold text-[#103D29]">Admin Login</h1>
        <input
          type="password"
          required
          value={key}
          onChange={(e) => setKey(e.target.value)}
          placeholder="Admin password"
          aria-label="Admin password"
          className="w-full rounded-xl border border-[#D9BC79] bg-white px-4 py-3 text-[#14261E]"
        />
        {error && <p role="alert" className="text-sm font-semibold text-rose-600">{error}</p>}
        <button className="w-full rounded-xl bg-[#103D29] py-3 font-bold text-white">প্রবেশ করুন</button>
      </form>
    </main>
  );
}
