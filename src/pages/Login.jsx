import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { Mail, Lock, Eye, EyeOff } from "lucide-react"
import AuthCard from "../components/AuthCard"
import { useAuth } from "../context/AuthContext"
import { loginUser } from "../services/authService"

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      const data = await loginUser(email, password)
      login(data.token)
      navigate("/")
    } catch (err) {
      setError("Invalid credentials")
    }
  }

  return (
    <div className="min-h-screen flex w-full bg-bgSoft">
      {/* Left Side: Branding */}
      <div className="hidden lg:flex w-1/2 flex-col justify-center p-12 lg:pl-24">
        <div className="max-w-lg">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-20 h-20 rounded-[2rem] bg-gradient-to-br from-[#dcbdfa] to-primary shadow-xl shadow-primary/20 flex items-center justify-center">
              <span className="text-white text-5xl font-bold tracking-tighter">D</span>
            </div>
            <h1 className="text-6xl font-bold tracking-tight">
              <span className="text-brand">Dynami</span><span className="text-primary">Q</span>
            </h1>
          </div>
          <p className="text-brand/70 text-xl leading-relaxed">
            Enterprise cloud platform for modern infrastructure management.
            Secure, scalable, and intelligent.
          </p>
        </div>
      </div>

      {/* Right Side: Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <AuthCard>
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-brand mb-2">Welcome Back</h2>
            <p className="text-brand/60">Sign in to your DynamiQ account</p>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-6 text-sm border border-red-200">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1">
              <label className="text-sm font-medium text-brand/80 block text-left mb-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 text-brand/40 w-5 h-5 cursor-text pointer-events-none" />
                <input
                  type="email"
                  placeholder="admin@dynamiq.com"
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-white text-brand border border-brand/10 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-brand/80 block text-left mb-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 text-brand/40 w-5 h-5 cursor-text pointer-events-none" />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-12 py-3 rounded-lg bg-white text-brand border border-brand/10 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-brand/40 hover:text-brand/70 transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm pt-2">
              <a href="#" className="font-semibold text-primary hover:text-primary/80 transition-colors ml-auto">
                Forgot password?
              </a>
            </div>

            <button className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/30 transition-all duration-200 active:scale-[0.98] mt-4">
              Sign In
            </button>
          </form>

          <p className="text-brand/60 text-sm text-center mt-8">
            Don&apos;t have an account?{" "}
            <Link to="/signup" className="text-primary font-semibold hover:text-primary/80 transition-colors">
              Request access
            </Link>
          </p>
        </AuthCard>
      </div>
    </div>
  )
}