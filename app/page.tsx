"use client";
import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Login from "@/components/Login";
import SignUp from "@/components/SignUp";
import { motion } from "framer-motion";

const Page = () => {
  const [isLogin, setIsLogin] = useState(true);
  const toggleForm = () => setIsLogin(!isLogin);

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-100 to-blue-100">
      <Navbar />

      <div className="flex flex-col md:flex-row items-center justify-center gap-8 px-4 py-10 md:bg-white md:mx-[5.5rem] md:my-6 md:border-2 md:border-black rounded-2xl">
        {/* FORM BOX */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="w-full md:w-1/2 max-w-lg z-10"
        >
          {isLogin ? (
            <Login Change={toggleForm} />
          ) : (
            <SignUp Change={toggleForm} />
          )}
        </motion.div>

        {/* NOTICE BOX WITH IMAGE SCROLLER */}
        <motion.div
          className="w-full md:w-1/2 max-w-lg h-auto bg-white rounded-2xl shadow-xl p-6 gap-4 overflow-hidden relative flex flex-col items-center justify-start"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.h2
            className="text-xl font-bold text-indigo-700"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Notice
          </motion.h2>
          <motion.p
            className="text-sm text-gray-600 text-center"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            If you face issues during login or account creation, please contact the IT
            cell of Radhey Shyam University, 2313AT. Do not share your password or
            any personal information with others.
          </motion.p>

          {/* Image Scroller */}
          <div className="w-full overflow-hidden h-[260px] mt-4 rounded-lg relative">
            <motion.div
              className="flex absolute top-0 left-0"
              animate={{ x: ["0%", "-100%"] }}
              transition={{
                repeat: Infinity,
                duration: 30,
                ease: "linear",
              }}
            >
              {[...Array(2)].map((_, loopIndex) => (
                <div key={loopIndex} className="flex">
                  {Array.from({ length: 6 }).map((_, index) => (
                    <img
                      key={index + loopIndex * 10}
                      src={`/images/img${index + 1}.jpeg`}
                      alt={`Slide ${index + 1}`}
                      className="w-[200px] h-[200px] object-cover rounded-lg shadow-md flex-shrink-0 mx-2"
                    />
                  ))}
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
      
     
    </div>
  );
};

export default Page;
