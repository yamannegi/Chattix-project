import React, { useState } from "react";
import { MessageCircleIcon } from "lucide-react";
import { Link } from "react-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { axiosInstance } from "../lib/axios.js";

const SignUpPage = () => {
  const [signupData, setSignupData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const queryClient = useQueryClient();

  const {
    mutate: signupMutation,
    isPending,
    error,
  } = useMutation({
    mutationFn: async () => {
      const response = await axiosInstance.post("/auth/signup", signupData);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["authUser"] });
    },
  });

  const handleSignup = (e) => {
    e.preventDefault();
    signupMutation();
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center bg-base-200 px-4 py-4"
      data-theme="business"
    >
      <div className="w-full max-w-4xl mx-auto flex flex-col lg:flex-row bg-base-100 rounded-xl shadow-md overflow-hidden max-h-screen">
        {/* LEFT SIDE */}
        <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary to-secondary text-white flex-col items-center justify-center p-6 space-y-4">
          <div className="flex items-center gap-2">
            <MessageCircleIcon className="size-8 text-white" />
            <span className="text-2xl font-bold font-mono tracking-wide">Chattix</span>
          </div>
          <h1 className="text-lg font-semibold text-center">Welcome to Chattix</h1>
          <p className="text-sm text-center max-w-xs">
            Connect globally. Practice languages. Chat naturally.
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center p-6 sm:p-8 md:p-10 overflow-y-auto">
          <div className="flex flex-col items-center justify-center lg:hidden mb-4">
            <MessageCircleIcon className="text-primary size-10 mb-1" />
            <span className="text-2xl font-bold font-mono text-white tracking-wide">Chattix</span>
          </div>

          <div className="text-center">
            <h2 className="text-lg font-bold font-mono text-white">Create Account</h2>
            <p className="text-sm text-gray-400">Start your Chattix journey.</p>
          </div>

          {error && (
            <div className="alert alert-error my-4">
              <span>{error.response?.data?.message || "Signup failed"}</span>
            </div>
          )}

          <form onSubmit={handleSignup} className="space-y-4 w-full max-w-md mx-auto">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Full Name</label>
              <input
                type="text"
                placeholder="John Doe"
                className="input input-bordered w-full text-sm"
                value={signupData.fullName}
                onChange={(e) => setSignupData({ ...signupData, fullName: e.target.value })}
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Email</label>
              <input
                type="email"
                placeholder="john@example.com"
                className="input input-bordered w-full text-sm"
                value={signupData.email}
                onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Password</label>
              <input
                type="password"
                placeholder="********"
                className="input input-bordered w-full text-sm"
                value={signupData.password}
                onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
                required
              />
              <p className="text-xs text-gray-400 mt-1">Min. 6 characters</p>
            </div>

            {/* Checkbox */}
            <div className="flex justify-center">
              <label className="label cursor-pointer flex items-center gap-2">
                <input type="checkbox" className="checkbox checkbox-primary checkbox-sm" required />
                <span className="text-xs text-gray-400">
                  I agree to the{" "}
                  <span className="text-primary underline">terms</span> and{" "}
                  <span className="text-primary underline">privacy policy</span>.
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <button className="btn btn-primary w-full" type="submit">
              {isPending ? (
                <>
                  <span className="loading loading-spinner loading-xs"></span> Loading...
                </>
              ) : (
                "Create Account"
              )}
            </button>

            {/* Redirect */}
            <div className="text-center text-sm mt-2 text-gray-400">
              Already have an account?{" "}
              <Link to="/login" className="text-primary hover:underline">
                Sign in
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
