
import { useState, useEffect } from "react";

import {
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  onAuthStateChanged,
  setPersistence,
  browserLocalPersistence,
} from "firebase/auth";

import { auth } from "../firebase";
import { API_URL } from "../api";

const ADMIN_EMAIL = "info.pureenza@gmail.com";

export default function AdminGate({ children }) {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [authorized, setAuthorized] = useState(false);

  // Verify existing Firebase session when page loads or refreshes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setAuthorized(false);
        setCheckingAuth(false);
        return;
      }

      setCheckingAuth(true);

      try {
        const token = await user.getIdToken();

        const response = await fetch(`${API_URL}/api/admin/check`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json().catch(() => ({}));

        if (response.ok && data.success) {
          setAuthorized(true);
          setError("");
        } else {
          setAuthorized(false);
          await signOut(auth);
          setError("আপনার Admin অনুমতি যাচাই করা যায়নি। আবার Login করুন।");
        }
      } catch (err) {
        console.error("Session Verification Error:", err);
        setAuthorized(false);
        setError("Backend Server-এর সাথে সংযোগ করা যাচ্ছে না।");
      } finally {
        setCheckingAuth(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const login = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    let user = null;

    try {
      // Keep Firebase login session in this browser
      await setPersistence(auth, browserLocalPersistence);

      // Step 1: Firebase Login
      const credential = await signInWithEmailAndPassword(
        auth,
        ADMIN_EMAIL,
        password
      );

      user = credential.user;

      // Step 2: Firebase Token
      const token = await user.getIdToken(true);

      // Step 3: Backend Admin Verification
      let response;

      try {
        response = await fetch(`${API_URL}/api/admin/check`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
      } catch {
        throw new Error(
          "Backend Server-এর সাথে সংযোগ করা যাচ্ছে না।"
        );
      }

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.success) {
        await signOut(auth);
        user = null;

        throw new Error(
          data.error || data.message || "আপনার Admin অনুমতি নেই।"
        );
      }

      // Step 4: Login Success
      setAuthorized(true);
      setPassword("");
      setShowPassword(false);

    } catch (err) {
      console.error("Admin Login Error:", err);

      if (
        err.code === "auth/invalid-credential" ||
        err.code === "auth/wrong-password" ||
        err.code === "auth/user-not-found"
      ) {
        setError("আপনার Password অথবা Admin Email সঠিক নয়।");
      } else if (err.code === "auth/too-many-requests") {
        setError("অনেকবার চেষ্টা করা হয়েছে। কিছুক্ষণ পর আবার চেষ্টা করুন।");
      } else if (err.code === "auth/network-request-failed") {
        setError("Internet অথবা Firebase Connection পরীক্ষা করুন।");
      } else {
        setError(
          err.message || "Login করা যায়নি। আবার চেষ্টা করুন।"
        );
      }

      if (user) {
        await signOut(auth).catch(() => {});
      }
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
    } catch (err) {
      console.error("Password Reset Error:", err);
      setError("Reset Email পাঠানো যায়নি। আবার চেষ্টা করুন।");
    }
  };

  // Show loading while checking saved session
  if (checkingAuth) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#103D29]">
        <p className="font-semibold text-[#FFF9ED]">
          Pure Enza Admin যাচাই করা হচ্ছে...
        </p>
      </main>
    );
  }

  if (authorized) {
    return children;
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#103D29] p-4">
      <form
        onSubmit={login}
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

        {/* Password Input with Eye Icon */}
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            required
            autoFocus
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter Admin Password"
            autoComplete="current-password"
            className="w-full rounded-xl border border-[#D9BC79] bg-white px-4 py-4 pr-12 text-[#14261E] outline-none focus:ring-2 focus:ring-[#A77B24]"
          />

          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            title={showPassword ? "Hide Password" : "Show Password"}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A77B24] hover:text-[#103D29]"
          >
            {showPassword ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 3l18 18" />
                <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                <path d="M9.9 5.2A10.7 10.7 0 0 1 12 5c6.4 0 10 7 10 7a15.7 15.7 0 0 1-3.1 3.9" />
                <path d="M6.2 6.2C3.5 8 2 12 2 12s3.6 7 10 7a10.7 10.7 0 0 0 4-.8" />
              </svg>
            )}
          </button>
        </div>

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
          disabled={loading}
          className="w-full text-center text-sm font-semibold text-[#A77B24] hover:underline"
        >
          Forgot Password?
        </button>
      </form>
    </main>
  );
}
