import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { useSelector } from "react-redux";
import {
  Sparkles,
  User,
  LogOut,
  Home,
  Building2,
  Rocket,
  Star,
  ChevronRight,
  Settings,
  Lock,
} from "lucide-react";
import ChangePassword from "../../components/ChangePassword";
import getCookie from "../../utils/RoleBasedRedirect";

const WelcomePage = () => {
  const navigate = useNavigate();
  const { accessToken } = useSelector(
    (state) => state.userDetailsSlice.details || {}
  );
  const token = accessToken || Cookies.get("accessToken");
  const userRole = useSelector(
    (state) => state.userDetailsSlice.details.userRole
  ) || getCookie("role");

  const [userName, setUserName] = useState("User");
  const [showSettings, setShowSettings] = useState(false);
  const [isModalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const storedName = Cookies.get("username") || "Akansha";
    setUserName(storedName);
  }, []);

  // ✅ Handle logout
  const handleLogout = () => {
    Cookies.remove("accessToken");
    localStorage.clear();
    navigate("/login");
  };

  const handleExplore = () => {
    navigate("/home");
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-700 via-purple-700 to-blue-600 text-white px-4">
      {/* Background Animated Orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-10 left-1/4 w-96 h-96 bg-blue-400 rounded-full blur-3xl opacity-30"
        />
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: [1.2, 1.8, 1.2], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute bottom-20 right-1/4 w-[500px] h-[500px] bg-purple-400 rounded-full blur-3xl opacity-30"
        />
      </div>

      {/* Floating Sparkle Icon */}
      <motion.div
        initial={{ y: -10 }}
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute top-12 flex items-center justify-center"
      >
        <Sparkles className="w-8 h-8 text-yellow-300" />
      </motion.div>

      {/* Greeting Section */}
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1 }}
        className="z-10 text-center space-y-6"
      >
        <h1 className="text-4xl sm:text-6xl font-bold">
          Welcome Back,{" "}
          <motion.span
            className="text-yellow-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            {userName} 👋
          </motion.span>
        </h1>
        <p className="text-lg text-indigo-100 max-w-xl mx-auto leading-relaxed">
          You’ve successfully logged in. Let’s explore your dashboard and see
          what’s new today!
        </p>
      </motion.div>

      {/* Buttons Section */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="mt-12 flex flex-col sm:flex-row items-center gap-6 z-10"
      >
        <button
          onClick={handleExplore}
          className="flex items-center space-x-2 px-6 py-3 bg-yellow-400 text-indigo-900 font-semibold rounded-xl shadow-lg hover:bg-yellow-300 transition-all transform hover:scale-105"
        >
          <Home className="w-5 h-5" />
          <span>Go to Dashboard</span>
        </button>

        <button
          onClick={handleLogout}
          className="flex items-center space-x-2 px-6 py-3 bg-transparent border border-white text-white font-semibold rounded-xl hover:bg-white hover:text-indigo-900 transition-all transform hover:scale-105"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </motion.div>

      {/* Floating Cards Section */}
      <div className="absolute bottom-12 flex flex-wrap justify-center gap-4 z-10">
        {[
          { icon: <Building2 />, title: "Community Halls", delay: 0.2 },
          { icon: <Rocket />, title: "Bookings", delay: 0.4 },
          { icon: <Star />, title: "Your Reviews", delay: 0.6 },
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: item.delay, duration: 0.8 }}
            whileHover={{ scale: 1.1, rotate: 1 }}
            className="bg-white bg-opacity-10 border border-white/20 rounded-2xl p-4 px-6 flex items-center space-x-3 shadow-xl backdrop-blur-md"
          >
            <div className="text-yellow-300">{item.icon}</div>
            <div className="flex items-center gap-1">
              <span className="text-sm">{item.title}</span>
              <ChevronRight className="w-4 h-4 text-yellow-200" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* User Badge + Settings */}
      <div className="absolute top-6 right-6 flex items-center gap-3 z-50">
        <motion.div
          whileHover={{ rotate: 90 }}
          transition={{ duration: 0.3 }}
          className="cursor-pointer p-2 bg-white/10 rounded-full hover:bg-white/20 border border-white/20 backdrop-blur-md"
          onClick={() => setShowSettings(!showSettings)}
        >
          <Settings className="w-6 h-6 text-yellow-300" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="bg-white/10 px-4 py-2 rounded-full flex items-center space-x-2 backdrop-blur-md border border-white/20"
        >
          <User className="w-5 h-5 text-yellow-300" />
          <span className="text-sm font-medium">{userRole || "USER"}</span>
        </motion.div>

        {/* Settings Dropdown */}
        <AnimatePresence>
          {showSettings && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className="absolute right-0 top-12 bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 shadow-2xl p-2 w-48 z-[99999]"
            >
              <button
                onClick={() => {
                  setModalOpen(true);
                  setShowSettings(false);
                }}
                className="flex items-center gap-3 px-4 py-2 w-full text-left text-white hover:bg-white/20 rounded-lg"
              >
                <Lock className="w-4 h-4 text-yellow-300" />
                Change Password
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 px-4 py-2 w-full text-left text-white hover:bg-white/20 rounded-lg"
              >
                <LogOut className="w-4 h-4 text-yellow-300" />
                Logout
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Change Password Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <ChangePassword closeModal={() => setModalOpen(false)} />
        </div>
      )}
    </div>
  );
};

export default WelcomePage;
