import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Toaster } from "react-hot-toast";
import { Outlet } from "react-router-dom";
import Header from "../../components/Header";
import Sidebar from "../../components/Sidebar";
import Loader from "../../components/Loader";
import Footer from "../../components/Footer";
import { motion } from "framer-motion";

function HomePage() {
  const [toggleSidebar, setToggleSidebar] = useState(false);
  const { loader } = useSelector((state) => state.loadingSlice);

  return (
    <div className="relative flex flex-col min-h-screen overflow-hidden">
      {/* 🌈 Animated Gradient Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-700 via-purple-700 to-blue-600 animate-gradient-move"></div>

      {/* 💫 Floating Orbs */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute top-20 left-1/3 w-[400px] h-[400px] bg-blue-400 rounded-full blur-3xl opacity-30"
      />
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: [1.2, 1.7, 1.2], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 12, repeat: Infinity }}
        className="absolute bottom-24 right-1/3 w-[450px] h-[450px] bg-purple-400 rounded-full blur-3xl opacity-30"
      />

      {/* Header */}
      {/* <div className="border-b border-indigo-200/30 backdrop-blur-md bg-white/10 shadow-sm">
        <Header />
      </div> */}

      {/* Main Section */}
      <div className="flex flex-1 overflow-hidden">
        {/* <div
          className={`transition-all duration-500 ease-in-out ${
            toggleSidebar ? "w-20" : "w-64"
          } backdrop-blur-md bg-white/10 border-r border-white/20 shadow-md`}
        >
          <Sidebar
            setToggleSidebar={setToggleSidebar}
            toggleSidebar={toggleSidebar}
          />
        </div> */}

        {/* Main Content */}
        <main className="relative flex-1 flex flex-col p-6 overflow-y-auto text-white">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 bg-white/10 rounded-2xl shadow-2xl p-6 backdrop-blur-lg border border-white/20 overflow-y-auto hide-scrollbar"
          >
            <Outlet />
          </motion.div>
        </main>
      </div>

      {/* Footer */}
      <Footer />

      {/* Toaster & Loader */}
      <Toaster />
      {loader && <Loader />}
    </div>
  );
}

export default HomePage;
