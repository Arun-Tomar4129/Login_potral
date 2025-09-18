"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button"; // from shadcn/ui
import { Menu, X, GraduationCap } from "lucide-react"; // icons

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
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="w-full bg-gradient-to-r from-indigo-800 via-purple-700 to-indigo-800 shadow-lg sticky top-0 z-50 backdrop-blur-lg"
    >
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo + Title */}
        <div className="flex items-center gap-3">
          <motion.div
            initial={{ rotate: -10, scale: 0.9 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="p-2 rounded-full bg-white text-indigo-700 shadow-md"
          >
            <GraduationCap size={26} />
          </motion.div>
          <motion.h1
            initial={{ x: -10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-white text-xl md:text-2xl font-bold tracking-wide drop-shadow-sm"
          >
            Radhey Shyam University
          </motion.h1>
        </div>

        {/* Hamburger (Mobile) */}
        <div className="md:hidden">
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:bg-white/10"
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
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="md:hidden px-4 pb-4 flex flex-col gap-2 bg-indigo-900/95 border-t border-indigo-600"
          >
            {navItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Link
                  href={item.path}
                  onClick={() => setMenuOpen(false)}
                  className={`block px-4 py-3 rounded-md font-medium transition-colors duration-300 shadow-sm ${
                    pathname === item.path
                      ? "bg-white text-indigo-700"
                      : "text-white hover:bg-indigo-700 hover:text-yellow-300"
                  }`}
                >
                  {item.name}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
 <hr/>
 {/* Desktop Menu */}
<div className="hidden md:flex justify-end items-center gap-1 md:gap-3 px-4 py-2 bg-transparent relative z-10">
  {navItems.map((item, index) => (
    <motion.div
      key={index}
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="relative group"
    >
      <Link
        href={item.path}
        className={`px-4 py-2 rounded-lg font-medium text-sm md:text-base transition-all duration-300 ${
          pathname === item.path
            ? "text-yellow-300 font-semibold"
            : "text-white hover:text-yellow-200"
        }`}
      >
        {item.name}
      </Link>

      {/* Animated underline */}
      <span
        className={`absolute left-0 -bottom-1 h-[2px] w-full transform scale-x-0 bg-yellow-300 transition-transform duration-300 group-hover:scale-x-100 ${
          pathname === item.path ? "scale-x-100" : ""
        }`}
      />
    </motion.div>
  ))}
</div>


    </motion.nav>
  );
};

export default Navbar;
