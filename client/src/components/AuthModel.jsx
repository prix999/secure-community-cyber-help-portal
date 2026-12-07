
import { useState } from "react";
import { X, ShieldCheck, LockKeyhole } from "lucide-react";

const API_BASE_URL = import.meta.env.VITE_API_URL || "";

export default function AuthModal({ mode, onClose, onAuthenticated }) {
  const [currentMode, setCurrentMode] = useState(mode);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const endpoint =
        currentMode === "register" ? "register" : "login";

      const response = await fetch(
        `${API_BASE_URL}/api/auth/${endpoint}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      if (currentMode === "register") {
        setSuccess("Account created successfully! Please log in.");
        setCurrentMode("login");
        setForm((previous) => ({
          ...previous,
          password: "",
        }));
        return;
      }

      sessionStorage.setItem("authToken", data.token);
      sessionStorage.setItem("authUser", JSON.stringify(data.user));

      onAuthenticated(data.user);
      onClose();
    } catch (err) {
      setError(err.message || "Unable to connect to the server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#071727]/70 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl sm:p-9">
        <button
          onClick={onClose}
          className="absolute right-5 top-5 rounded-lg p-2 text-slate-500 hover:bg-slate-100"
          aria-label="Close"
        >
          <X size={21} />
        </button>

        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#102B46] text-white">
          <ShieldCheck size={30} />
        </div>

        <h2 className="text-3xl font-black text-[#102B46]">
          {currentMode === "register" ? "Create account" : "Welcome back"}
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          {currentMode === "register"
            ? "Join our secure cyber support community."
            : "Sign in to access your secure account."}
        </p>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          {currentMode === "register" && (
            <input
              type="text"
              placeholder="Full name"
              required
              maxLength={100}
              autoComplete="name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-teal-600"
            />
          )}

          <input
            type="email"
            placeholder="Email address"
            required
            autoComplete="email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
            className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-teal-600"
          />

          <input
            type="password"
            placeholder="Password"
            required
            minLength={8}
            maxLength={72}
            autoComplete={
              currentMode === "register"
                ? "new-password"
                : "current-password"
            }
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
            className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-teal-600"
          />

          {error && (
            <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          {success && (
            <p role="status" className="rounded-lg bg-teal-50 p-3 text-sm text-teal-700">
              {success}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#102B46] py-4 font-bold text-white transition hover:bg-teal-700 disabled:opacity-60"
          >
            <LockKeyhole size={18} />
            {loading
              ? "Please wait..."
              : currentMode === "register"
                ? "Create account"
                : "Sign in"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          {currentMode === "register"
            ? "Already have an account? "
            : "New to our portal? "}
          <button
            onClick={() => {
              setCurrentMode(
                currentMode === "register" ? "login" : "register"
              );
              setError("");
              setSuccess("");
            }}
            className="font-bold text-teal-700 hover:underline"
          >
            {currentMode === "register" ? "Sign in" : "Register"}
          </button>
        </p>

        <p className="mt-5 text-center text-xs text-slate-400">
          Your information is handled securely.
        </p>
      </div>
    </div>
  );
}
