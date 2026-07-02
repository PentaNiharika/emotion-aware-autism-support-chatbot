import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Home(){
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, rotateX: -20 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return(
    <div className="min-h-screen flex justify-center items-center fade-soft home-bg overflow-hidden relative" style={{ perspective: "1200px" }}>
      {/* Floating animated elements background */}
      <motion.div 
        animate={{ float: [0, 20, -10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-10 left-10 text-6xl opacity-20 pointer-events-none">
        🎨
      </motion.div>
      <motion.div 
        animate={{ float: [0, -15, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-20 right-8 text-7xl opacity-20 pointer-events-none">
        🌈
      </motion.div>
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-16 left-16 text-6xl opacity-20 pointer-events-none">
        ✨
      </motion.div>
      <motion.div 
        animate={{ float: [0, 25, -5, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-20 right-12 text-7xl opacity-20 pointer-events-none">
        🎭
      </motion.div>

      <motion.div 
        initial={{opacity:0, y:-30, scale: 0.9}} 
        animate={{opacity:1, y:0, scale: 1}}
        transition={{duration: 0.8}}
        className="glass-effect p-10 md:p-14 rounded-3xl smooth-shadow space-y-8 text-center max-w-2xl w-full mx-4"
        style={{
          transformStyle: "preserve-3d",
          boxShadow: "0 20px 60px rgba(99, 102, 241, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.6)"
        }}>
        
        <motion.div
          initial={{ scale: 0, rotateY: -180 }}
          animate={{ scale: 1, rotateY: 0 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 100, damping: 12 }}
          style={{ transformStyle: "preserve-3d" }}>
          <motion.h1 
            animate={{ textShadow: ["0 0 10px rgba(99, 102, 241, 0.3)", "0 0 20px rgba(99, 102, 241, 0.6)", "0 0 10px rgba(99, 102, 241, 0.3)"] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Autism Support Chatbot
          </motion.h1>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-base md:text-xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent font-semibold">
          A safe space for children to express feelings 💙
        </motion.p>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-4 pt-4">
          
          <motion.div variants={itemVariants} style={{ transformStyle: "preserve-3d" }}>
            <motion.div
              whileHover={{ scale: 1.1, boxShadow: "0 0 40px rgba(59, 130, 246, 0.7)" }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 200 }}
              style={{ transformStyle: "preserve-3d" }}>
              <Link 
                to="/login/child" 
                className="block p-5 md:p-6 bg-gradient-to-r from-blue-400 to-blue-500 text-white rounded-2xl font-bold text-base md:text-lg shadow-lg hover:shadow-2xl transform transition-all">
                👧 Child Login
              </Link>
            </motion.div>
          </motion.div>

          <motion.div variants={itemVariants} style={{ transformStyle: "preserve-3d" }}>
            <motion.div
              whileHover={{ scale: 1.1, boxShadow: "0 0 40px rgba(34, 197, 94, 0.7)" }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 200 }}
              style={{ transformStyle: "preserve-3d" }}>
              <Link 
                to="/login/parent" 
                className="block p-5 md:p-6 bg-gradient-to-r from-green-400 to-emerald-500 text-white rounded-2xl font-bold text-base md:text-lg shadow-lg hover:shadow-2xl transform transition-all">
                👨‍👩‍👧 Parent Login
              </Link>
            </motion.div>
          </motion.div>

          <motion.div variants={itemVariants} style={{ transformStyle: "preserve-3d" }}>
            <motion.div
              whileHover={{ scale: 1.1, boxShadow: "0 0 40px rgba(75, 85, 99, 0.7)" }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 200 }}
              style={{ transformStyle: "preserve-3d" }}>
              <Link 
                to="/login/admin" 
                className="block p-5 md:p-6 bg-gradient-to-r from-gray-600 to-gray-800 text-white rounded-2xl font-bold text-base md:text-lg shadow-lg hover:shadow-2xl transform transition-all">
                👨‍💼 Admin Login
              </Link>
            </motion.div>
          </motion.div>

        </motion.div>

        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-xs md:text-sm bg-gradient-to-r from-gray-600 to-gray-700 bg-clip-text text-transparent mt-8 font-semibold">
          🌟 Create a supportive environment for autism therapy 🌟
        </motion.p>

      </motion.div>
    </div>
  )
}
