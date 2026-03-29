import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signup as signupApi } from "../service/api";
import { UserPlus, ShieldCheck, Mail, Lock, ArrowRight, ShieldAlert } from "lucide-react";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [adminSecret, setAdminSecret] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    
    if (!adminSecret) {
      setError("Admin Secret Key is required for admin registration.");
      return;
    }

    try {
      const response = await signupApi({ email, password, adminSecret });
      if (response.data.user) {
        setSuccess(true);
        setTimeout(() => {
          window.location.href = "/login";
        }, 2000);
      } else {
        setError(response.data.message || "Registration failed.");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed. Please check your credentials.");
    }
  };

  if (success) {
    return (
      <div className="max-w-md mx-auto mt-20 p-12 bg-white rounded-3xl shadow-2xl text-center animate-in zoom-in-95 duration-500">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <ShieldCheck className="w-12 h-12 text-green-600" />
        </div>
        <h2 className="text-3xl font-black text-gray-900 mb-2">Admin Created!</h2>
        <p className="text-gray-500 mb-6">Redirecting you to login portal...</p>
        <div className="flex justify-center">
          <div className="w-8 h-8 border-4 border-metroBlue border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto mt-12 bg-white p-10 rounded-3xl shadow-2xl border border-gray-100">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-metroBlue text-metroYellow rounded-2xl mb-4 shadow-lg rotate-3">
          <UserPlus className="w-8 h-8" />
        </div>
        <h2 className="text-3xl font-black text-metroBlue">Admin Registration</h2>
        <p className="text-gray-400 font-medium mt-1 uppercase text-xs tracking-widest">Metro Portal Access</p>
      </div>

      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded-r-xl flex items-start animate-in slide-in-from-left-2">
          <ShieldAlert className="w-5 h-5 text-red-500 mr-3 shrink-0" />
          <p className="text-red-700 text-sm font-medium">{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-black text-gray-700 mb-1.5 ml-1">Admin Email</label>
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
          <label className="block text-sm font-black text-gray-700 mb-1.5 ml-1">Secure Password</label>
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

        <div className="bg-blue-50/50 p-6 rounded-2xl border-2 border-blue-100/50">
          <label className="block text-xs font-black text-metroBlue uppercase tracking-widest mb-3 ml-1 flex items-center">
            <ShieldCheck className="w-4 h-4 mr-2" /> Authorized Secret Key
          </label>
          <input
            type="password"
            value={adminSecret}
            onChange={(e) => setAdminSecret(e.target.value)}
            placeholder="METRO_ADMIN_XXXX"
            className="w-full px-4 py-3 bg-white border-2 border-blue-100 rounded-xl focus:border-metroBlue transition-all outline-none text-gray-900 font-black tracking-widest text-center uppercase"
            required
          />
          <p className="text-[10px] text-blue-400 font-bold mt-3 text-center uppercase">Required for security verification</p>
        </div>

        <button
          type="submit"
          className="w-full bg-metroBlue text-white py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-blue-800 transition shadow-xl hover:shadow-2xl active:scale-[0.98] flex items-center justify-center group"
        >
          Create Admin Account
          <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition" />
        </button>
      </form>

      <div className="mt-8 text-center">
        <p className="text-sm text-gray-400 font-medium">
          Already authorized?{" "}
          <Link to="/login" className="text-metroBlue font-black hover:underline ml-1">
            Back to Portal
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
