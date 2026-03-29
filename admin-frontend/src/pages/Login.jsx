import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login as loginApi } from "../service/api";
import { Lock, Mail, LogIn, ShieldCheck, ArrowRight, AlertCircle } from "lucide-react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await loginApi({ email, password });
      if (response.data.token) {
        if (response.data.user.role !== "ADMIN") {
          setError("Access Denied: This portal is for Administrators only.");
          setLoading(false);
          return;
        }
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("userRole", response.data.user.role);
        // Use hard redirect to ensure ProtectedRoute re-evaluates auth state
        window.location.href = "/admin";
      } else {
        setError(response.data.message || "Invalid credentials.");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12 bg-white p-10 rounded-3xl shadow-2xl border border-gray-100">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-metroBlue text-metroYellow rounded-2xl mb-4 shadow-lg -rotate-3">
          <ShieldCheck className="w-8 h-8" />
        </div>
        <h2 className="text-3xl font-black text-metroBlue uppercase tracking-tight">Admin Portal</h2>
        <p className="text-gray-400 font-bold mt-1 text-xs tracking-[0.2em] uppercase">Security Gateway</p>
      </div>

      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded-r-xl flex items-start animate-in slide-in-from-top-2">
          <AlertCircle className="w-5 h-5 text-red-500 mr-3 shrink-0" />
          <p className="text-red-700 text-sm font-medium">{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-black text-gray-700 mb-1.5 ml-1">Email Address</label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@metro.com"
              className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border-2 border-transparent rounded-xl focus:border-metroBlue focus:bg-white transition-all outline-none text-gray-900 font-medium"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-black text-gray-700 mb-1.5 ml-1">Password</label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border-2 border-transparent rounded-xl focus:border-metroBlue focus:bg-white transition-all outline-none text-gray-900 font-medium"
              required
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full bg-metroBlue text-white py-4 rounded-2xl font-black uppercase tracking-widest transition shadow-xl hover:shadow-2xl active:scale-[0.98] flex items-center justify-center group ${loading ? 'opacity-70 cursor-not-allowed' : 'hover:bg-blue-800'}`}
        >
          {loading ? (
            <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <>
              Authorize Access
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition" />
            </>
          )}
        </button>
      </form>

      <div className="mt-8 pt-8 border-t border-gray-100 text-center">
        <p className="text-sm text-gray-400 font-medium">
          New administrator?{" "}
          <Link to="/signup" className="text-metroBlue font-black hover:underline ml-1">
            Request Access
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
