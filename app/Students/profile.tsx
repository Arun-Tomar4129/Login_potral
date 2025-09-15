"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

const Page = () => {
  const StudentName = "Arun Tomar";
  const StudentImage = "https://via.placeholder.com/150";

  const studentDetails = [
    { title: "Score", value: "D", badgeColor: "bg-orange-300" },
    { title: "Rating", value: "⭐", badgeColor: "bg-yellow-200" },
    { title: "Result", value: "45%", badgeColor: "bg-red-300" },
    { title: "Branch", value: "CSE", badgeColor: "bg-blue-300" },
    { title: "Semester", value: "5th", badgeColor: "bg-green-300" },
    { title: "Status", value: "Active", badgeColor: "bg-indigo-300" },
    { title: "Enrollment", value: "2021CS456", badgeColor: "bg-pink-300" },
    { title: "Email", value: "arun@example.com", badgeColor: "bg-gray-200" },
  ];

  return (
    <div className="mt-8 flex justify-center px-4 w-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-6xl"
      >
        <Card className="rounded-2xl shadow-2xl bg-white">
          <CardContent className="p-8 flex flex-col md:flex-row items-center gap-10 relative">
            {/* Profile Image & Name */}
            <div className="flex flex-col items-center md:w-[35%] gap-4">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="w-40 h-40 rounded-full overflow-hidden shadow-lg border-4 border-indigo-500"
              >
                <img
                  src={StudentImage}
                  alt="Student"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              <motion.h1
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-2xl font-bold text-indigo-700 text-center"
              >
                {StudentName}
              </motion.h1>

              <Button className="bg-indigo-600 hover:bg-indigo-700 transition-all duration-300 text-white">
                Download Report
              </Button>

              <Button
                variant="outline"
                className="flex gap-2 text-indigo-600 border-indigo-600 hover:bg-indigo-100"
              >
                <Download size={18} />
                Resume
              </Button>
            </div>

            {/* Vertical Line */}
            <div className="hidden md:block h-56 w-[2px] bg-gray-300 rounded-full" />

            {/* Student Info Grid */}
            <motion.div
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="w-full md:w-[65%] grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {studentDetails.map((detail, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 bg-gray-100 p-4 rounded-lg shadow-sm"
                >
                  <Badge className={`${detail.badgeColor} text-black`}>
                    {detail.title}
                  </Badge>
                  <span className="font-semibold text-gray-800">
                    {detail.value}
                  </span>
                </div>
              ))}
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default Page;
