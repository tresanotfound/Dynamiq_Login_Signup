import { useState } from "react"
import { Link } from "react-router-dom"
import AuthCard from "../components/AuthCard"
import { signupUser } from "../services/authService"

export default function Signup() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [message, setMessage] = useState("")

  async function handleSubmit(e) {
    e.preventDefault()
    await signupUser(email, password)
    setMessage("Account created successfully. Please login.")
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <AuthCard>
        <h2 className="text-3xl font-bold text-white text-center mb-6">
          Create Admin Account
        </h2>

        {message && (
          <div className="bg-green-500/20 text-green-300 p-2 rounded mb-4 text-sm">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 rounded-xl bg-white/10 text-white border border-white/20"
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 rounded-xl bg-white/10 text-white border border-white/20"
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button className="w-full bg-accent py-3 rounded-xl font-bold">
            Sign Up
          </button>
        </form>

        <p className="text-gray-300 text-sm text-center mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-accent font-semibold">
            Login
          </Link>
        </p>
      </AuthCard>
    </div>
  )
}