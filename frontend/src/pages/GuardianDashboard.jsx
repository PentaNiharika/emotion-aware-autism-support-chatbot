import axios from "axios";
import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../auth/AuthContext";
import { motion } from "framer-motion";

export default function GuardianDashboard(){
  const { token, logout } = useContext(AuthContext);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(()=>{
    axios.get("http://localhost:5000/api/chat/history",{
      headers:{ Authorization:"Bearer "+token }
    })
    .then(res=>{
      setHistory(res.data);
      setLoading(false);
    })
    .catch(err => {
      setError(err.response?.data?.msg || "Failed to load chat history");
      setLoading(false);
    });
  },[]);

  return(
    <div className="min-h-screen p-8 fade-soft guardian-bg">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-5xl mx-auto"
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-center mb-10"
        >
          <motion.h1 
            className="text-5xl font-extrabold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent"
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            👁️ Child's Progress Monitor
          </motion.h1>
          <motion.button 
            className="bg-gradient-to-r from-red-500 to-red-600 text-white px-8 py-3 rounded-2xl font-bold shadow-lg"
            onClick={logout}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            Logout
          </motion.button>
        </motion.div>

        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded-xl mb-6"
          >
            {error}
          </motion.div>
        )}

        {loading ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-center items-center h-64"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="text-6xl"
            >
              ⏳
            </motion.div>
          </motion.div>
        ) : (
          <>
            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-3 gap-4 mb-8"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="glass-effect rounded-2xl p-6 text-center smooth-shadow"
              >
                <p className="text-4xl font-bold text-green-600">{history.length}</p>
                <p className="text-gray-700 mt-2">Total Conversations</p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="glass-effect rounded-2xl p-6 text-center smooth-shadow"
              >
                <p className="text-4xl font-bold text-emerald-600">✨</p>
                <p className="text-gray-700 mt-2">Active Today</p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="glass-effect rounded-2xl p-6 text-center smooth-shadow"
              >
                <p className="text-4xl font-bold text-teal-600">👍</p>
                <p className="text-gray-700 mt-2">Making Progress</p>
              </motion.div>
            </motion.div>

            {/* Chat History */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-effect rounded-3xl p-8 smooth-shadow"
            >
              <h2 className="text-3xl font-bold text-green-700 mb-6">💬 Chat History</h2>
              
              {history.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-12 text-gray-500"
                >
                  <p className="text-xl">No conversations yet</p>
                  <p className="text-sm mt-2">Your child's chat history will appear here</p>
                </motion.div>
              ) : (
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {history.map((h, idx) => (
                    <motion.div 
                      key={h._id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="border-l-4 border-emerald-400 bg-emerald-50 p-6 rounded-xl hover:shadow-lg transition-all"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm font-semibold text-gray-600">👧 Child Said:</p>
                          <p className="text-emerald-900 font-semibold text-lg mt-1">{h.message}</p>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-gray-600">🤖 Bot Replied:</p>
                          <p className="text-emerald-800 text-lg mt-1">{h.response}</p>
                        </div>
                      </div>
                      <p className="text-gray-500 text-sm mt-3">⏰ {h.createdAt ? new Date(h.createdAt).toLocaleString() : "N/A"}</p>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          </>
        )}
      </motion.div>
    </div>
  )
}
