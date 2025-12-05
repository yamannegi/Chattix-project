import React, { useState } from "react";
import { MessageCircleIcon } from "lucide-react";
import { Link } from "react-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { axiosInstance } from "../lib/axios.js";

const LoginPage = () => {
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const queryClient = useQueryClient();

  const {
    mutate: loginMutation,
    isPending,
    error,
  } = useMutation({
    mutationFn: async () => {
      const response = await axiosInstance.post("/auth/login", loginData);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["authUser"] });
    },
  });

  const handleLogin = (e) => {
    e.preventDefault();
    loginMutation();
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center bg-base-200 px-4 py-6"
      data-theme="business"
    >
      <div className="w-full max-w-5xl mx-auto flex flex-col lg:flex-row bg-base-100 rounded-xl shadow-md overflow-hidden min-h-[560px]">
        {/* LEFT SIDE (visible on large screens) */}
        <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary to-secondary text-white flex-col items-center justify-center p-6 space-y-4">
          <div className="flex items-center gap-2">
            <MessageCircleIcon className="size-8 text-white" />
            <span className="text-2xl font-bold font-mono tracking-wide">
              Chattix
            </span>
          </div>
          <h1 className="text-lg font-semibold text-center">Welcome Back!</h1>
          <p className="text-sm text-center max-w-xs">
            Chat naturally. Connect instantly. Let's get back in!
          </p>
        </div>

        {/* RIGHT SIDE (Form Section) */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center p-6 sm:p-8 md:p-10 space-y-6 min-h-[560px]">
          {/* Logo for small screens */}
          <div className="flex flex-col items-center justify-center lg:hidden mb-4">
            <MessageCircleIcon className="text-primary size-12 mb-1" />
            <span className="text-3xl font-bold font-mono text-white tracking-wide">
              Chattix
            </span>
          </div>

          <div className="text-center">
            <h2 className="text-lg font-bold font-mono text-white">Login</h2>
            <p className="text-sm text-gray-400">Welcome back to Chattix.</p>
          </div>

          {error && (
            <div className="alert alert-error mb-4">
              <span>{error.response?.data?.message || "Login failed"}</span>
            </div>
          )}

          {/* FORM */}
          <form
            onSubmit={handleLogin}
            className="space-y-4 w-full max-w-sm mx-auto"
          >
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Email
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                className="input input-bordered w-full text-sm"
                value={loginData.email}
                onChange={(e) =>
                  setLoginData({ ...loginData, email: e.target.value })
                }
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Password
              </label>
              <input
                type="password"
                placeholder="********"
                className="input input-bordered w-full text-sm"
                value={loginData.password}
                onChange={(e) =>
                  setLoginData({ ...loginData, password: e.target.value })
                }
                required
              />
            </div>

            {/* Submit Button */}
            <button type="submit" className="btn btn-primary w-full text-sm">
              {isPending ? (
                <>
                  <span className="loading loading-spinner loading-xs"></span>
                  Logging in...
                </>
              ) : (
                "Login"
              )}
            </button>

            {/* Redirect */}
            <div className="text-center text-sm mt-2 text-gray-400">
              Don’t have an account?{" "}
              <Link to="/signup" className="text-primary hover:underline">
                Sign up
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
