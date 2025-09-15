"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "./ui/button";
import { motion } from "framer-motion";

interface LoginProps {
  Change: () => void;
}

const Login: React.FC<LoginProps> = ({ Change }) => {
  const [password, setPassword] = useState("");
  const [userID, setUserID] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Example login logic
    if (password === "arun4129" && userID === "048369") {
      router.push("/Students");
    } else if (password === "123456" && userID === "teacher") {
      router.push("/Teachers");
    } else {
      alert("Invalid ID or Password");
    }
  };

  return (
    <motion.div
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl bg-white rounded-2xl shadow-xl px-6 py-8 space-y-5"
    >
      <h2 className="text-3xl font-bold text-center text-indigo-600">Login</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          value={userID}
          onChange={(e) => setUserID(e.target.value)}
          placeholder="Enter College ID"
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter Password"
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />

        <div className="flex justify-between items-center text-sm text-gray-600">
          <label className="flex items-center gap-2">
            <input type="checkbox" />
            Remember me
          </label>
          <a href="#" className="text-indigo-500 hover:underline">Forgot password?</a>
        </div>

        <Button className="w-full" type="submit">
          Submit
        </Button>

        <div className="flex items-center gap-3">
          <hr className="flex-grow border-gray-300" />
          <span className="text-gray-400 text-sm">OR</span>
          <hr className="flex-grow border-gray-300" />
        </div>

        <p className="text-sm text-center text-gray-600">
          New Student or Teacher?{" "}
          <a href="#" onClick={Change} className="text-indigo-600 hover:underline font-medium">
            Create Account
          </a>
        </p>
      </form>
    </motion.div>
  );
};

export default Login;
