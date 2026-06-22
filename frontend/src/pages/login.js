import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import toast from "react-hot-toast";

import { loginUser } from "../services/api";

export default function Login() {

  const router = useRouter();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  useEffect(() => {

    if (typeof window === "undefined") return;

    const token = localStorage.getItem("token");

    if (token) {

      router.replace("/");

    }

  }, [router]);

  const handleLogin = async (e) => {

    e.preventDefault();

    if (loading) return;

    try {

      setLoading(true);

      const result = await loginUser(
        email.trim(),
        password
      );

      if (!result?.access_token) {

        throw new Error("Token not received.");

      }

      localStorage.setItem(
        "token",
        result.access_token
      );

      toast.success("Login Successful");

      router.replace("/");

    } catch (err) {

      console.error(err);

      toast.error(

        err?.response?.data?.detail ||

        "Invalid Email or Password"

      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="auth-container">

      <form
        className="auth-card"
        onSubmit={handleLogin}
      >

        <h1>Enterprise RAG</h1>

        <p>Login to your account</p>

        <input
          type="email"
          placeholder="Email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button
          type="submit"
          disabled={loading}
        >

          {loading
            ? "Logging in..."
            : "Login"}

        </button>

        <span>

          Don't have an account?{" "}

          <Link href="/register">

            Register

          </Link>

        </span>

      </form>

    </div>

  );

}