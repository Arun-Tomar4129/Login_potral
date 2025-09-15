"use client";
import React from "react";
import { motion } from "framer-motion";

const page = () => {
  const TeacherName = "Arun Tomar";
  const TeacherDetail = [
    { title: "Score", value: "D", badgeColor: "bg-orange-300" },
    { title: "Rating", value: "⭐", badgeColor: "bg-yellow-200" },
    { title: "Like", value: "444", badgeColor: "bg-red-300" },
    { title: "Branch", value: "CSE", badgeColor: "bg-blue-300" },
    { title: "Classes", value: "BCA: A, B", badgeColor: "bg-green-300" },
    { title: "Status", value: "Active", badgeColor: "bg-indigo-300" },
    { title: "Subject", value: "AI", badgeColor: "bg-pink-300" },
    { title: "Email", value: "arun@example.com", badgeColor: "bg-gray-300" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full mx-auto mt-10 px-4"
    >
      <div className="flex flex-col md:flex-row items-center bg-white shadow-lg rounded-xl p-6 gap-8">
        {/* Profile Picture & Name */}
        <motion.div
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
          className="flex flex-col items-center justify-center gap-4"
        >
          <div className="size-40 rounded-full overflow-hidden border-4 border-purple-400 shadow">
            <img
              src="https://via.placeholder.com/200"
              alt="profile"
              className="w-full h-full object-cover"
            />
          </div>
          <h1 className="text-xl font-bold text-indigo-700">
            {TeacherName}
          </h1>
        </motion.div>

        {/* Vertical Divider */}
        <div className="hidden md:block h-40 w-[2px] bg-gray-300"></div>

        {/* Teacher Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
          {TeacherDetail.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className={`p-3 rounded-lg ${item.badgeColor} shadow-md`}
            >
              <p className="text-sm text-gray-700 font-medium">{item.title}</p>
              <p className="text-lg font-semibold">{item.value}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default page;
