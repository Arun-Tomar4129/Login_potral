"use client";
import React from "react";
import { motion } from "framer-motion";

const Navbar = () => {
  return (
    <motion.div
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="h-[70px] w-full bg-gradient-to-r from-indigo-600 to-purple-600 shadow-md flex items-center justify-center px-4 z-50"
    >
      <motion.h1
        className="text-2xl md:text-3xl font-extrabold text-white tracking-wide drop-shadow-lg"
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        transition={{
          repeat: Infinity,
          repeatType: "reverse",
          duration: 2,
          ease: "easeInOut",
        }}
      >
        Radhey Shyam University
      </motion.h1>
    </motion.div>
  );
};

export default Navbar;
