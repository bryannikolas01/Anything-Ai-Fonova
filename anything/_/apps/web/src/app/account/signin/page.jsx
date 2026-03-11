import { useState } from "react";
import useAuth from "@/utils/useAuth";

function SignInPage() {
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { signInWithCredentials } = useAuth();

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (!email || !password) {
      setError("Please fill in all fields");
      setLoading(false);
      return;
    }

    try {
      await signInWithCredentials({
        email,
        password,
        callbackUrl: "/",
        redirect: true,
      });
    } catch (err) {
      const errorMessages = {
        CredentialsSignin: "Incorrect email or password. Try again.",
        AccessDenied: "You don't have permission to sign in.",
        Configuration:
          "Sign-in isn't working right now. Please try again later.",
      };
      setError(
        errorMessages[err.message] || "Something went wrong. Please try again.",
      );
      setLoading(false);
    }
  };

  return (
    <div
      className="flex min-h-screen w-full items-center justify-center p-4"
      style={{ backgroundColor: "#F8FAFC" }}
    >
      <form
        noValidate
        onSubmit={onSubmit}
        className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg"
      >
        <h1
          className="mb-2 text-center text-2xl font-bold"
          style={{ color: "#1A1A2E" }}
        >
          Welcome Back
        </h1>
        <p className="mb-8 text-center text-sm" style={{ color: "#B0BEC5" }}>
          Sign in to continue learning
        </p>

        <div className="space-y-5">
          <div className="space-y-1.5">
            <label
              className="block text-sm font-medium"
              style={{ color: "#4A5568" }}
            >
              Email
            </label>
            <input
              required
              name="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full rounded-xl border px-4 py-3 text-base outline-none transition-colors"
              style={{ borderColor: "#E2E8F0", color: "#1A1A2E" }}
              onFocus={(e) => (e.target.style.borderColor = "#6EC6FF")}
              onBlur={(e) => (e.target.style.borderColor = "#E2E8F0")}
            />
          </div>

          <div className="space-y-1.5">
            <label
              className="block text-sm font-medium"
              style={{ color: "#4A5568" }}
            >
              Password
            </label>
            <input
              required
              name="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full rounded-xl border px-4 py-3 text-base outline-none transition-colors"
              style={{ borderColor: "#E2E8F0", color: "#1A1A2E" }}
              onFocus={(e) => (e.target.style.borderColor = "#6EC6FF")}
              onBlur={(e) => (e.target.style.borderColor = "#E2E8F0")}
            />
          </div>

          {error && (
            <div
              className="rounded-xl p-3 text-sm"
              style={{ backgroundColor: "#FEF2F2", color: "#EF4444" }}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl px-4 py-3.5 text-base font-semibold text-white transition-opacity disabled:opacity-50"
            style={{ backgroundColor: "#6EC6FF" }}
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>

          <p className="text-center text-sm" style={{ color: "#718096" }}>
            Don't have an account?{" "}
            <a
              href={`/account/signup${typeof window !== "undefined" ? window.location.search : ""}`}
              style={{ color: "#6EC6FF" }}
              className="font-medium"
            >
              Sign up
            </a>
          </p>
        </div>
      </form>
    </div>
  );
}

export default SignInPage;
