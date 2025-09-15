"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button"; // from shadcn/ui
import { Menu, X } from "lucide-react"; // hamburger & close icon

const navItems = [
  { name: "Profile", path: "/Students" },
  { name: "Exam", path: "/Students/Exam" },
  { name: "Result", path: "/Students/Result" },
  { name: "Admit Card", path: "/Students/AdmitCard" },
  { name: "Attendance", path: "/Students/Attendance" },
  { name: "Faculty", path: "/Students/Faculty" },
  { name: "Semester Registration", path: "/Students/Semister" },
  { name: "Fee Detail", path: "/Students/Fee" },
  { name: "Logout", path: "/" },
];

const Navbar = () => {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="w-full bg-gradient-to-r from-indigo-700 to-purple-700 shadow-lg sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* University Name */}
        <motion.h1
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          transition={{
            repeat: Infinity,
            repeatType: "reverse",
            duration: 2,
            ease: "easeInOut",
          }}
          className="text-white text-2xl font-bold tracking-wide"
        >
          Radhey Shyam University
        </motion.h1>

        {/* Hamburger Icon for Mobile */}
        <div className="md:hidden">
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:bg-white hover:text-indigo-700"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobileMenu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden px-4 pb-4 flex flex-col gap-2 bg-indigo-800"
          >
            {navItems.map((item, index) => (
              <Link
                key={index}
                href={item.path}
                onClick={() => setMenuOpen(false)}
                className={`h-14 flex items-center px-4 rounded-md text-white font-medium transition duration-300 ${
                  pathname === item.path
                    ? "bg-white text-indigo-700"
                    : "hover:bg-indigo-500 hover:text-yellow-300"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
       <hr />
      {/* Desktop Menu */}
      <div className="hidden md:flex justify-end items-center gap-5 px-4 pb-0">
        {navItems.map((item, index) => (
          <motion.div
            key={index}
            initial={{ x: -10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <Link
              href={item.path}
              className={`h-8 px-4 flex items-center font-medium transition duration-300 ${
                pathname === item.path
                  ? "bg-white text-indigo-700"
                  : "text-white hover:text-yellow-300"
              }`}
            >
              {item.name}
            </Link>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Navbar;
