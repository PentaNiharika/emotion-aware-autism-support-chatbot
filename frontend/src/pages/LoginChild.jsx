import { useState,useContext } from "react";
import axios from "axios";
import { AuthContext } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function LoginChild(){
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [error, setError]=useState("");
  const [loading, setLoading]=useState(false);
  const {login}=useContext(AuthContext);
  const nav = useNavigate();

  async function handleLogin(e){
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const r = await axios.post("http://localhost:5000/api/auth/login",
        {email,password,role:"child"});
      if(r.data.token) {
        login(r.data.token,"child");
        nav("/chat");
      } else {
        setError(r.data.msg || "Login failed");
      }
    } catch(err) {
      setError(err.response?.data?.msg || "Login error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return(
    <form onSubmit={handleLogin}
      className="min-h-screen flex justify-center items-center fade-soft child-login-bg relative overflow-hidden" style={{ perspective: "1200px" }}>
      
      {/* Back Button */}
      <motion.button
        type="button"
        onClick={() => nav("/")}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="absolute top-6 right-6 bg-gradient-to-r from-blue-400 to-blue-600 text-white rounded-full p-3 shadow-lg hover:shadow-2xl transition-all z-50"
        title="Go back to home">
        ← Back
      </motion.button>
      
      {/* Floating animated elements */}
      <motion.div 
        animate={{ y: [-20, 20, -20] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute top-20 left-12 text-6xl opacity-25 pointer-events-none">
        🎨
      </motion.div>
      <motion.div 
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 6, repeat: Infinity, delay: 1 }}
        className="absolute top-32 right-16 text-7xl opacity-25 pointer-events-none">
        ✨
      </motion.div>
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-24 left-8 text-6xl opacity-22 pointer-events-none">
        🎭
      </motion.div>
      <motion.div 
        animate={{ y: [-15, 15, -15] }}
        transition={{ duration: 7, repeat: Infinity, delay: 2 }}
        className="absolute bottom-32 right-12 text-7xl opacity-20 pointer-events-none">
        🌈
      </motion.div>

      <motion.div 
        initial={{opacity:0, y:30, scale: 0.9, rotateX: 20}} 
        animate={{opacity:1, y:0, scale: 1, rotateX: 0}}
        transition={{duration: 0.8}}
        className="glass-effect shadow-2xl p-8 md:p-10 rounded-3xl space-y-6 w-full max-w-md mx-4 smooth-shadow"
        style={{
          transformStyle: "preserve-3d",
          boxShadow: "0 20px 60px rgba(59, 130, 246, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.6)"
        }}>
        
        <motion.div
          initial={{ scale: 0, rotateZ: -180 }}
          animate={{ scale: 1, rotateZ: 0 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 100, damping: 12 }}
          className="text-center"
          style={{ transformStyle: "preserve-3d" }}>
          <h2 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
            👧 Child Login
          </h2>
          <p className="text-gray-600 mt-2 text-sm md:text-base font-medium">Welcome back! Tell us how you're feeling</p>
        </motion.div>

        {error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-red-100 border-2 border-red-400 text-red-700 px-4 py-3 rounded-xl"
          >
            {error}
          </motion.div>
        )}

        <motion.input 
          whileFocus={{ scale: 1.02, boxShadow: "0 0 20px rgba(59, 130, 246, 0.4)" }}
          className="border-2 border-blue-300 p-3 md:p-4 w-full rounded-xl focus:border-blue-600 focus:outline-none text-base md:text-lg transition-all" 
          onChange={e=>setEmail(e.target.value)} 
          placeholder="📧 Enter your email"
          value={email}
          disabled={loading}
        />

        <motion.input 
          whileFocus={{ scale: 1.02, boxShadow: "0 0 20px rgba(59, 130, 246, 0.4)" }}
          className="border-2 border-blue-300 p-3 md:p-4 w-full rounded-xl focus:border-blue-600 focus:outline-none text-base md:text-lg transition-all" 
          type="password" 
          onChange={e=>setPassword(e.target.value)} 
          placeholder="🔐 Enter your password"
          value={password}
          disabled={loading}
        />

        <motion.button 
          whileHover={{ scale: 1.08, boxShadow: "0 0 30px rgba(59, 130, 246, 0.6)" }}
          whileTap={{ scale: 0.95 }}
          className="bg-gradient-to-r from-blue-400 to-blue-600 text-white p-3 md:p-4 rounded-xl w-full font-bold text-base md:text-lg shadow-lg hover:shadow-2xl disabled:opacity-50 transition-all"
          disabled={loading}
          style={{
            boxShadow: "0 4px 12px rgba(59, 130, 246, 0.3)"
          }}>
          {loading ? "Logging in..." : "Login 🚀"}
        </motion.button>

        <div className="border-t-2 border-blue-200 my-4"></div>

        <motion.button 
          type="button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="text-center w-full bg-gradient-to-r from-purple-400 to-pink-400 text-white font-bold text-base md:text-lg button-hover py-3 rounded-xl shadow-lg transition-all"
          onClick={()=>nav("/register/child")}
        >
          First time here? Register Now →
        </motion.button>

        <motion.p 
          animate={{ textShadow: ["0 0 10px rgba(59, 130, 246, 0.3)", "0 0 20px rgba(99, 102, 241, 0.5)", "0 0 10px rgba(59, 130, 246, 0.3)"] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="text-center text-xs md:text-sm text-gray-600 font-semibold mt-4">
          💙 This is a safe space for you to express yourself 💙
        </motion.p>
      </motion.div>
    </form>
  )
}
