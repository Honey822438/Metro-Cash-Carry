import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signup as signupApi } from "../service/api";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [adminSecret, setAdminSecret] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await signupApi({ email, password, adminSecret });
      if (response.data.user) {
        navigate("/login");
      } else {
        setError(response.data.message);
      }
    } catch (err) {
      setError("Signup failed. Please try again.");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-8 border border-gray-200 rounded-lg shadow-sm">
      <h2 className="text-2xl font-bold text-metroBlue mb-6 text-center">Create an account</h2>
      {error && <p className="text-red-500 mb-4 text-sm">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-metroBlue focus:border-metroBlue"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-metroBlue focus:border-metroBlue"
            required
          />
        </div>
        <div className="border-t pt-4 mt-4">
          <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Admin Secret (Optional)</label>
          <input
            type="password"
            value={adminSecret}
            onChange={(e) => setAdminSecret(e.target.value)}
            placeholder="Enter code to sign up as Admin"
            className="block w-full px-3 py-1.5 border border-gray-200 rounded-md text-sm focus:ring-metroBlue focus:border-metroBlue placeholder-gray-300 bg-gray-50"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-metroBlue text-white py-2 px-4 rounded-md font-bold hover:bg-blue-800 transition"
        >
          Sign Up
        </button>
      </form>
      <p className="mt-4 text-center text-sm text-gray-600">
        Already have an account?{" "}
        <Link to="/login" className="text-metroBlue font-semibold hover:underline">
          Login
        </Link>
      </p>
    </div>
  );
};

export default Signup;
