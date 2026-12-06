
import { useState } from "react";
import {
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
} from "firebase/auth";

import { auth } from "../firebase";
import { API_URL } from "../api";

const ADMIN_EMAIL = "info.pureenza@gmail.com";

export default function AdminGate({ children }) {
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const login = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const credential = await signInWithEmailAndPassword(
        auth,
        ADMIN_EMAIL,
        password
      );

      const token = await credential.user.getIdToken();

      const res = await fetch(`${API_URL}/api/admin/check`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        await signOut(auth);
        throw new Error("আপনার Admin অনুমতি নেই।");
      }

      return children;
    } catch (err) {
      setError(
        err.message === "আপনার Admin অনুমতি নেই।"
          ? err.message
          : "ভুল Password অথবা Server সমস্যা হয়েছে।"
      );
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async () => {
    setError("");
    setSuccess("");

    try {
      await sendPasswordResetEmail(auth, ADMIN_EMAIL);
      setSuccess("Gmail-এ Password Reset Link পাঠানো হয়েছে।");
    } catch {
      setError("Reset Email পাঠানো যায়নি। আবার চেষ্টা করুন।");
    }
  };

  const [authorized, setAuthorized] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    const result = await login(e);
    if (result) setAuthorized(true);
  };

  if (authorized) return children;

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#103D29] p-4">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-sm space-y-5 rounded-3xl bg-[#FFF9ED] p-8 shadow-2xl"
      >
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[#103D29]">
            Pure Enza
          </h1>
          <p className="mt-1 text-sm text-[#A77B24]">
            ADMIN DASHBOARD
          </p>
        </div>

        <input
          type="password"
          required
          autoFocus
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter Admin Password"
          className="w-full rounded-xl border border-[#D9BC79] bg-white px-4 py-4 text-[#14261E] outline-none focus:ring-2 focus:ring-[#A77B24]"
        />

        {error && (
          <p className="rounded-lg bg-rose-50 p-3 text-sm text-rose-600">
            {error}
          </p>
        )}

        {success && (
          <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
            {success}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-[#103D29] py-3 font-bold text-white disabled:opacity-60"
        >
          {loading ? "অপেক্ষা করুন..." : "ADMIN LOGIN"}
        </button>

        <button
          type="button"
          onClick={resetPassword}
          className="w-full text-center text-sm font-semibold text-[#A77B24] hover:underline"
        >
          Forgot Password?
        </button>
      </form>
    </main>
  );
}
