import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function RegisterChild(){
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [age,setAge]=useState("");
  const [msg,setMsg]=useState("");
  const [error, setError]=useState("");
  const [loading, setLoading]=useState(false);
  const nav = useNavigate();

  async function submit(e){
    e.preventDefault();
    setError("");
    setMsg("");

    if (!age || parseInt(age) <= 16) {
      setError("You must be older than 16 years to register");
      return;
    }

    setLoading(true);
    try{
      await axios.post("http://localhost:5000/api/auth/register", { email, password, age: parseInt(age), role: "child" });
      setMsg("✨ Registration successful! Redirecting to login...");
      setTimeout(()=>nav("/login/child"),2000);
    }catch(err){
      setError(err.response?.data?.msg || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return(
    <form className="min-h-screen flex justify-center items-center fade-soft child-register-bg relative overflow-hidden" onSubmit={submit} style={{ perspective: "1200px" }}>

      {/* Back Button */}
      <motion.button
        type="button"
        onClick={() => nav("/")}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="absolute top-6 right-6 bg-gradient-to-r from-pink-400 to-purple-500 text-white rounded-full p-3 shadow-lg hover:shadow-2xl transition-all z-50"
        title="Go back to home">
        ← Back
      </motion.button>

      {/* Floating animated elements */}
      <motion.div 
        animate={{ y: [-20, 20, -20], rotate: 360 }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute top-20 left-12 text-6xl opacity-22 pointer-events-none">
        🎉
      </motion.div>
      <motion.div 
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 6, repeat: Infinity, delay: 1 }}
        className="absolute top-32 right-16 text-7xl opacity-22 pointer-events-none">
        🎈
      </motion.div>
      <motion.div 
        animate={{ rotate: -360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-24 left-8 text-6xl opacity-20 pointer-events-none">
        🌈
      </motion.div>
      <motion.div 
        animate={{ y: [-15, 15, -15] }}
        transition={{ duration: 7, repeat: Infinity, delay: 2 }}
        className="absolute bottom-32 right-12 text-7xl opacity-20 pointer-events-none">
        ✨
      </motion.div>

      <motion.div 
        initial={{opacity:0, y:30, scale: 0.9, rotateX: 20}} 
        animate={{opacity:1, y:0, scale: 1, rotateX: 0}}
        transition={{duration: 0.8}}
        className="glass-effect shadow-2xl p-8 md:p-10 rounded-3xl space-y-6 w-full max-w-md mx-4 smooth-shadow"
        style={{
          transformStyle: "preserve-3d",
          boxShadow: "0 20px 60px rgba(244, 63, 94, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.6)"
        }}>
        
        <motion.div
          initial={{ scale: 0, rotateZ: -180 }}
          animate={{ scale: 1, rotateZ: 0 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 100, damping: 12 }}
          className="text-center"
          style={{ transformStyle: "preserve-3d" }}>
          <h2 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
            👧 Create Account
          </h2>
          <p className="text-gray-600 mt-2 text-sm md:text-base font-medium">Join our supportive community</p>
        </motion.div>

        {error && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }} 
            className="bg-red-100 border-2 border-red-400 text-red-700 px-4 py-3 rounded-xl font-semibold">
            {error}
          </motion.div>
        )}

        {msg && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }} 
            className="bg-green-100 border-2 border-green-400 text-green-700 px-4 py-3 rounded-xl font-semibold">
            {msg}
          </motion.div>
        )}

        <motion.input 
          whileFocus={{ scale: 1.02, boxShadow: "0 0 20px rgba(244, 63, 94, 0.4)" }} 
          className="border-2 border-pink-300 p-3 md:p-4 w-full rounded-xl focus:border-pink-600 focus:outline-none text-base md:text-lg transition-all" 
          placeholder="📧 Choose your email" 
          onChange={e=>setEmail(e.target.value)} 
          value={email} 
          disabled={loading} />

        <motion.input 
          whileFocus={{ scale: 1.02, boxShadow: "0 0 20px rgba(244, 63, 94, 0.4)" }} 
          className="border-2 border-pink-300 p-3 md:p-4 w-full rounded-xl focus:border-pink-600 focus:outline-none text-base md:text-lg transition-all" 
          placeholder="🔐 Create a password" 
          type="password" 
          onChange={e=>setPassword(e.target.value)} 
          value={password} 
          disabled={loading} />

        <motion.input 
          whileFocus={{ scale: 1.02, boxShadow: "0 0 20px rgba(244, 63, 94, 0.4)" }} 
          className="border-2 border-pink-300 p-3 md:p-4 w-full rounded-xl focus:border-pink-600 focus:outline-none text-base md:text-lg transition-all" 
          placeholder="🎂 Your age (must be > 16)" 
          type="number" 
          min="1" 
          max="120" 
          onChange={e=>setAge(e.target.value)} 
          value={age} 
          disabled={loading} />

        <motion.button 
          whileHover={{ scale: 1.05, rotate: 2 }} 
          whileTap={{ scale: 0.95 }} 
          className="bg-gradient-to-r from-pink-400 to-purple-500 text-white p-3 md:p-4 rounded-xl w-full font-bold text-base md:text-lg button-hover shadow-lg hover:shadow-2xl disabled:opacity-50 transition-all"
          disabled={loading}
          style={{
            boxShadow: "0 4px 12px rgba(244, 63, 94, 0.3)"
          }}>
          {loading ? "Creating account..." : "Register 🚀"}
        </motion.button>

        <div className="border-t-2 border-pink-200 my-4"></div>

        <motion.button 
          type="button"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="text-center w-full bg-gradient-to-r from-blue-400 to-purple-400 text-white font-bold text-base md:text-lg py-3 rounded-xl shadow-lg transition-all hover:shadow-2xl cursor-pointer"
          style={{
            boxShadow: "0 4px 12px rgba(59, 130, 246, 0.4)"
          }}
          onClick={() => nav("/login/child")}>
          Already have an account? Login →
        </motion.button>

        <motion.p 
          animate={{ textShadow: ["0 0 10px rgba(244, 63, 94, 0.3)", "0 0 20px rgba(244, 63, 94, 0.5)", "0 0 10px rgba(244, 63, 94, 0.3)"] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="text-center text-xs md:text-sm text-gray-600 font-semibold mt-4">
          🔒 Your information is safe with us 🔒
        </motion.p>
      </motion.div>
    </form>
  )
}
