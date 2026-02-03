import { useState } from "react";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

export default function AuthPage() {
  const [tab, setTab] = useState("login"); // "login" or "signup"

  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [signupForm, setSignupForm] = useState({ name: "", email: "", password: "" });

  const handleLogin = () => {
    if (!loginForm.email || !loginForm.password) {
      toast.error("Please fill all fields");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(
      u => u.email === loginForm.email && u.password === loginForm.password
    );

    if (user) {
      localStorage.setItem("currentUser", JSON.stringify(user));
      toast.success(`Welcome back, ${user.name}!`);
      setLoginForm({ email: "", password: "" });
    } else {
      toast.error("Invalid email or password");
    }
  };

  const handleSignUp = () => {
    if (!signupForm.name || !signupForm.email || !signupForm.password) {
      toast.error("Please fill all fields");
      return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.find(u => u.email === signupForm.email)) {
      toast.error("Email already exists");
      return;
    }

    users.push(signupForm);
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(signupForm));
    toast.success(`Account created! Welcome, ${signupForm.name}`);
    setSignupForm({ name: "", email: "", password: "" });
    setTab("login");
  };

  const isLogin = tab === "login";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 to-pink-100 p-4">
      {/* Perspective wrapper for 3D flip */}
      <div className="w-full max-w-md perspective">
        <motion.div
          animate={{ rotateY: isLogin ? 0 : 180 }}
          transition={{ duration: 0.8 }}
          className="relative w-full min-h-[400px] rounded-3xl shadow-2xl"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Login Front */}
          <div
            className="absolute inset-0 rounded-3xl p-8 flex flex-col justify-between bg-[#540863] text-white shadow-xl"
            style={{ backfaceVisibility: "hidden" }}
          >
            {/* Tabs */}
            <div className="flex justify-center mb-6">
              <button
                className="px-6 py-2 rounded-t-xl  font-semibold bg-white/20 shadow-md"
                onClick={() => setTab("login")}
              >
                Login
              </button>
              <button
                className="px-6 py-2 rounded-t-xl font-semibold text-white/70"
                onClick={() => setTab("signup")}
              >
                Sign Up
              </button>
            </div>

            {/* Login Form */}
            <div className="flex flex-col gap-4">
              <input
                type="email"
                placeholder="Email"
                value={loginForm.email}
                onChange={e => setLoginForm({ ...loginForm, email: e.target.value })}
                className="input dark-input"
              />
              <input
                type="password"
                placeholder="Password"
                value={loginForm.password}
                onChange={e => setLoginForm({ ...loginForm, password: e.target.value })}
                className="input dark-input"
              />
              <button
                onClick={handleLogin}
                className="bg-gradient-to-r from-[#85409D] to-[#C67BCF] text-white py-2 rounded-xl shadow-md hover:scale-105 transition"
              >
                Login
              </button>
            </div>

            {/* Link */}
            <div className="text-center mt-4 text-white/70">
              Don't have an account?{" "}
              <button className="text-purple-300 font-semibold" onClick={() => setTab("signup")}>
                Sign Up
              </button>
            </div>
          </div>

          {/* Sign Up Back */}
          <div
            className="absolute inset-0 rounded-3xl p-8 flex flex-col justify-between bg-white text-gray-900 shadow-xl"
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          >
            {/* Tabs */}
            <div className="flex justify-center mb-6">
              <button
                className="px-6 py-2 rounded-t-xl font-semibold text-gray-700"
                onClick={() => setTab("login")}
              >
                Login
              </button>
              <button
                className="px-6 py-2 rounded-t-xl font-semibold bg-gradient-to-r bg-[#540863] text-white shadow-md"
                onClick={() => setTab("signup")}
              >
                Sign Up
              </button>
            </div>

            {/* Sign Up Form */}
            <div className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Full Name"
                value={signupForm.name}
                onChange={e => setSignupForm({ ...signupForm, name: e.target.value })}
                className="input"
              />
              <input
                type="email"
                placeholder="Email"
                value={signupForm.email}
                onChange={e => setSignupForm({ ...signupForm, email: e.target.value })}
                className="input"
              />
              <input
                type="password"
                placeholder="Password"
                value={signupForm.password}
                onChange={e => setSignupForm({ ...signupForm, password: e.target.value })}
                className="input"
              />
              <button
                onClick={handleSignUp}
                className="bg-gradient-to-r bg-[#540863] text-white py-2 rounded-xl shadow-md hover:scale-105 transition"
              >
                Sign Up
              </button>
            </div>

            {/* Link */}
            <div className="text-center mt-4 text-gray-500">
              Already have an account?{" "}
              <button className="text-[#540863] font-semibold" onClick={() => setTab("login")}>
                Login
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Input styles */}
      <style>{`
        .input {
          padding: 0.75rem 1rem;
          border-radius: 0.75rem;
          border: 1px solid #d1d5db;
          outline: none;
          transition: all 0.2s;
        }
        .input:focus {
          border-color: #85409d;
          box-shadow: 0 0 0 3px rgba(133, 64, 157, 0.2);
        }
        .dark-input {
          background-color: rgba(255,255,255,0.1);
          color: white;
          border: 1px solid rgba(255,255,255,0.3);
        }
        .dark-input:focus {
          border-color: #fff;
          box-shadow: 0 0 0 3px rgba(255,255,255,0.3);
        }
        .perspective {
          perspective: 1200px;
        }
      `}</style>
    </div>
  );
}
