import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../auth/AuthContext";
import { motion } from "framer-motion";

export default function AdminDashboard(){
  const { token, logout } = useContext(AuthContext);
  const [users, setUsers]=useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(()=>{
    if (!token) return;
    
    axios.get("http://localhost:5000/api/auth/users",
      {headers:{Authorization:`Bearer ${token}`}})
      .then(r=>{
        setUsers(r.data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.response?.data?.msg || "Failed to load users");
        setLoading(false);
      });
  }, [token]);

  const childUsers = users.filter(u => u.role === "child");
  const parentUsers = users.filter(u => u.role === "parent");
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedChats, setSelectedChats] = useState([]);
  const [loadingChats, setLoadingChats] = useState(false);

  async function fetchUserChats(user) {
    if (!user) return;
    setSelectedUser(user);
    setSelectedChats([]);
    setLoadingChats(true);
    try {
      const res = await axios.get(`http://localhost:5000/api/chat/history/${user._id}`, { headers: { Authorization: `Bearer ${token}` } });
      setSelectedChats(res.data);
    } catch (err) {
      setSelectedChats([]);
    } finally {
      setLoadingChats(false);
    }
  }

  return(
    <div className="min-h-screen p-8 fade-soft admin-bg">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-6xl mx-auto"
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-center mb-10"
        >
          <motion.h1 
            className="text-5xl font-extrabold bg-gradient-to-r from-gray-700 to-gray-900 bg-clip-text text-transparent"
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            👨‍💼 Admin Dashboard
          </motion.h1>
          <motion.button 
            onClick={logout} 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-red-500 to-red-600 text-white px-8 py-3 rounded-2xl font-bold shadow-lg"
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
              ⚙️
            </motion.div>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Child Users */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-effect rounded-3xl p-8 smooth-shadow"
            >
              <motion.h2 className="text-3xl font-bold text-blue-700 mb-6 flex items-center gap-2">
                👧 Child Users <span className="text-2xl bg-blue-100 px-3 py-1 rounded-full">{childUsers.length}</span>
              </motion.h2>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {childUsers.length > 0 ? (
                  childUsers.map((u) => (
                    <motion.div 
                      key={u._id} 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="border-l-4 border-blue-400 bg-blue-50 p-4 rounded-lg hover:shadow-md transition-all cursor-pointer"
                      onClick={() => fetchUserChats(u)}
                    >
                      <p className="font-semibold text-blue-900">📧 {u.email}</p>
                      <p className="text-sm text-blue-700 mt-1">Registered: {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : "N/A"}</p>
                      <p className="text-xs text-gray-500 mt-1">Last login: {u.lastLogin ? new Date(u.lastLogin).toLocaleString() : 'N/A'}</p>
                    </motion.div>
                  ))
                ) : (
                  <p className="text-gray-500 text-center py-8">No child users yet</p>
                )}
              </div>
            </motion.div>

            {/* Parent Users */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-effect rounded-3xl p-8 smooth-shadow"
            >
              <motion.h2 className="text-3xl font-bold text-green-700 mb-6 flex items-center gap-2">
                👨‍👩‍👧 Parent Users <span className="text-2xl bg-green-100 px-3 py-1 rounded-full">{parentUsers.length}</span>
              </motion.h2>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {parentUsers.length > 0 ? (
                  parentUsers.map((u) => (
                    <motion.div 
                      key={u._id} 
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="border-l-4 border-green-400 bg-green-50 p-4 rounded-lg hover:shadow-md transition-all cursor-pointer"
                      onClick={() => fetchUserChats(u)}
                    >
                      <p className="font-semibold text-green-900">📧 {u.email}</p>
                      <p className="text-sm text-green-700 mt-1">Registered: {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : "N/A"}</p>
                      <p className="text-xs text-gray-500 mt-1">Last login: {u.lastLogin ? new Date(u.lastLogin).toLocaleString() : 'N/A'}</p>
                    </motion.div>
                  ))
                ) : (
                  <p className="text-gray-500 text-center py-8">No parent users yet</p>
                )}
              </div>
            </motion.div>
          </div>
        )}

        {/* Summary Stats */}
        {!loading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-10 glass-effect rounded-3xl p-8 smooth-shadow"
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-6">📊 Summary</h3>
            <div className="grid grid-cols-3 gap-6 text-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-blue-50 rounded-2xl p-6"
              >
                <p className="text-5xl font-bold text-blue-600">{childUsers.length}</p>
                <p className="text-gray-600 mt-2">Child Users</p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-green-50 rounded-2xl p-6"
              >
                <p className="text-5xl font-bold text-green-600">{parentUsers.length}</p>
                <p className="text-gray-600 mt-2">Parent Users</p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-purple-50 rounded-2xl p-6"
              >
                <p className="text-5xl font-bold text-purple-600">{users.length}</p>
                <p className="text-gray-600 mt-2">Total Users</p>
              </motion.div>
            </div>
          </motion.div>
        )}
        {/* Selected user chat panel */}
        {selectedUser && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-8 glass-effect rounded-3xl p-6 smooth-shadow max-w-6xl mx-auto"
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-2xl font-bold">Chat history for {selectedUser.email}</h3>
              <button className="text-sm text-gray-500 underline" onClick={()=>{setSelectedUser(null); setSelectedChats([]);}}>Close</button>
            </div>

            {loadingChats ? (
              <div className="flex justify-center items-center py-8 text-3xl">⏳</div>
            ) : (
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {selectedChats.length === 0 ? (
                  <p className="text-gray-500">No chats for this user.</p>
                ) : (
                  selectedChats.map(c => (
                    <div key={c._id} className="p-4 bg-white rounded-xl shadow">
                      <p className="text-sm text-gray-500">{new Date(c.createdAt).toLocaleString()}</p>
                      <p className="mt-2"><strong>Child:</strong> {c.message}</p>
                      <p className="mt-1 text-purple-700"><strong>Bot:</strong> {c.response}</p>
                    </div>
                  ))
                )}
              </div>
            )}
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}
