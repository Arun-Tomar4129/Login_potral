"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname(); // 📌 Get current route

  const menu = [
    { name: "Profile", path: "/Teachers" },
    { name: "Schedule", path: "/Teachers/Schedule" },
    { name: "Course", path: "/Teachers/Course" },
    { name: "Attendance", path: "/Teachers/Attendance" },
    { name: "Classes", path: "/Teachers/Classe" },
    { name: "Notice", path: "/Teachers/Notice" },
    { name: "Messages", path: "/Teachers/Messagess" },
    { name: "Logout", path: "/" },
  ];

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full sticky top-0 z-50 bg-gradient-to-r from-indigo-700 to-purple-700 shadow-lg"
    >
      <div>
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          <motion.h1
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            transition={{
              repeat: Infinity,
              repeatType: "reverse",
              duration: 2,
              ease: "easeInOut",
            }}
            className="text-white text-xl sm:text-2xl font-bold tracking-wide"
          >
            Radhey Shyam University
          </motion.h1>

          <div className="md:hidden">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-white focus:outline-none"
            >
              {menuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="md:hidden bg-indigo-600 px-4 pb-4 rounded-b-xl"
            >
              {menu.map((item, index) => {
                const isActive = pathname === item.path;
                return (
                  <Link
                    key={index}
                    href={item.path}
                    onClick={() => setMenuOpen(false)}
                    className={`block py-2 px-3 my-1 font-medium transition-all duration-200 rounded-md ${
                      isActive
                        ? "bg-white text-indigo-700"
                        : "text-white hover:text-yellow-300 hover:bg-indigo-500"
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <hr />

      {/* Desktop Menu */}
      <div>
        <div className="hidden md:flex gap-6 mr-1">
          {menu.map((item, index) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={index}
                href={item.path}
                className={`font-medium transition-all duration-300 px-2 py-1 ${
                  isActive
                    ? "bg-white text-indigo-700"
                    : "text-white hover:text-yellow-300"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
