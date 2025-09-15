"use client";
import React from "react";
import { Button } from "./ui/button";
import { motion } from "framer-motion";

// ✅ Define props type
interface SignUpProps {
  Change: () => void;
}

const SignUp: React.FC<SignUpProps> = ({ Change }) => {
  return (
    <motion.div
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl bg-white rounded-2xl shadow-xl px-6 py-8 space-y-5"
    >
      <h2 className="text-3xl font-bold text-center text-indigo-600">
        Create Account
      </h2>

      <form className="space-y-4">
        <input
          type="text"
          name="id"
          id="id"
          placeholder="Enter College ID"
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <input
          type="text"
          name="applyId"
          id="applyId"
          required
          placeholder="Enter Apply ID"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <div className="flex gap-2">
          <input
            type="tel"
            required
            placeholder="Enter Phone Number"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <Button
            type="button"
            className="whitespace-nowrap sm:h-[40px] px-4 py-2 rounded-md text-white text-sm "
          >
            <span className="inline sm:hidden">OTP</span>
            <span className="hidden sm:inline">Send OTP</span>
          </Button>
        </div>

        <input
          type="text"
          placeholder="Enter OTP"
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <Button
          type="submit"
          className="w-full bg-indigo-600 text-white hover:bg-indigo-700"
        >
          Create
        </Button>
      </form>

      <div className="flex items-center justify-between gap-4 text-sm text-gray-500 mt-4">
        <hr className="flex-1 border-gray-300" />
        <span>OR</span>
        <hr className="flex-1 border-gray-300" />
      </div>

      <p className="text-center text-sm mt-2">
        Already have an account?{" "}
        <a
          href="#"
          onClick={Change}
          className="text-indigo-600 hover:underline font-medium"
        >
          Login here
        </a>
      </p>
    </motion.div>
  );
};

export default SignUp;
