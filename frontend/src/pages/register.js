import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import toast from "react-hot-toast";

import { registerUser } from "../services/api";

export default function Register() {

  const router = useRouter();

  const [fullName, setFullName] = useState("");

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

  const handleRegister = async (e) => {

    e.preventDefault();

    if (loading) return;

    if (!fullName.trim()) {

      toast.error("Please enter your full name.");

      return;

    }

    if (!email.trim()) {

      toast.error("Please enter your email.");

      return;

    }

    if (password.length < 6) {

      toast.error("Password must be at least 6 characters.");

      return;

    }

    try {

      setLoading(true);

      await registerUser(

        fullName.trim(),

        email.trim(),

        password

      );

      toast.success("Account Created Successfully");

      router.replace("/login");

    } catch (err) {

      console.error(err);

      toast.error(

        err?.response?.data?.detail ||

        "Registration Failed"

      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="auth-container">

      <form
        className="auth-card"
        onSubmit={handleRegister}
      >

        <h1>Create Account</h1>

        <p>Enterprise RAG Assistant</p>

        <input
          type="text"
          placeholder="Full Name"
          autoComplete="name"
          required
          value={fullName}
          onChange={(e) =>
            setFullName(e.target.value)
          }
        />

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
          autoComplete="new-password"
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
            ? "Creating Account..."
            : "Create Account"}

        </button>

        <span>

          Already have an account?{" "}

          <Link href="/login">

            Login

          </Link>

        </span>

      </form>

    </div>

  );

}