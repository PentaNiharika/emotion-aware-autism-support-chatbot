import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Chat() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const [text, setText] = useState("");
  const [messages, setMessages] = useState([
    { role: "bot", text: "Hi there! I'm here to listen and help. How are you feeling today? 😊", id: Date.now(), emotion: null }
  ]);
  const [loading, setLoading] = useState(false);
  const [showWorkflow, setShowWorkflow] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [currentEmotion, setCurrentEmotion] = useState("neutral");
  const [messageCount, setMessageCount] = useState(0);
  const [recommendations, setRecommendations] = useState([]);

  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    // autofocus input on mount to make typing immediately available
    try {
      inputRef.current && inputRef.current.focus();
    } catch (e) {
      // ignore
    }
  }, []);

  // Emotion Detection Keywords
  const emotionKeywords = {
    happy: ['happy', 'joy', 'excited', 'great', 'wonderful', 'awesome', 'love', 'fun', 'good', 'smile', 'laugh', 'yay'],
    sad: ['sad', 'unhappy', 'cry', 'upset', 'depressed', 'down', 'lonely', 'miss', 'hurt', 'bad'],
    anxious: ['anxious', 'worried', 'nervous', 'scared', 'afraid', 'stress', 'panic', 'fear', 'overwhelmed'],
    angry: ['angry', 'mad', 'annoyed', 'frustrated', 'irritated', 'hate', 'furious'],
    calm: ['calm', 'peaceful', 'relaxed', 'quiet', 'serene', 'okay', 'fine', 'alright']
  };

  // Recommendations Database
  const recommendationsDB = {
    happy: [
      { category: 'music', title: '🎵 Happy Playlist', description: 'Upbeat songs to keep your mood high!' },
      { category: 'game', title: '🎮 Fun Drawing Game', description: 'Express your creativity with colors!' },
      { category: 'activity', title: '⚽ Play Outside', description: 'Go play with friends or family!' }
    ],
    sad: [
      { category: 'music', title: '🎵 Calming Music', description: 'Soothing melodies to comfort you' },
      { category: 'book', title: '📚 Feel-Good Story', description: 'A heartwarming story to lift your spirits' },
      { category: 'activity', title: '💬 Talk to Someone', description: 'Share your feelings with a loved one' }
    ],
    anxious: [
      { category: 'music', title: '🎵 Relaxing Sounds', description: 'Nature sounds and peaceful music' },
      { category: 'activity', title: '🧘 Breathing Exercise', description: 'Take deep breaths: in for 4, hold for 4, out for 4' },
      { category: 'game', title: '🧩 Calm Puzzle Game', description: 'Focus your mind with gentle puzzles' }
    ],
    angry: [
      { category: 'activity', title: '🏃 Physical Activity', description: 'Go for a walk or do some exercise' },
      { category: 'music', title: '🎵 Release Playlist', description: 'Music to help you let it out' },
      { category: 'activity', title: '🎨 Express Yourself', description: 'Draw or write about your feelings' }
    ],
    calm: [
      { category: 'book', title: '📚 Peaceful Reading', description: 'A gentle story for quiet time' },
      { category: 'music', title: '🎵 Ambient Music', description: 'Background sounds for relaxation' },
      { category: 'activity', title: '🧘 Meditation', description: 'Simple mindfulness exercises' }
    ],
    neutral: [
      { category: 'game', title: '🎮 Fun Learning Game', description: 'Educational and entertaining!' },
      { category: 'book', title: '📚 Adventure Story', description: 'An exciting tale to explore' },
      { category: 'activity', title: '🎨 Creative Time', description: 'Try something new and creative!' }
    ]
  };

  // Response Database
  const responses = {
    happy: [
      "That's wonderful! I'm so happy to hear you're feeling great! 😊",
      "Your happiness makes me happy too! Keep spreading those good vibes! ✨",
      "Amazing! Want to try something fun to keep that smile going?"
    ],
    sad: [
      "I'm sorry you're feeling sad. It's okay to feel this way. I'm here for you. 💙",
      "Your feelings are valid. Would you like to talk more about it?",
      "Sometimes it helps to do something calming. Let me suggest some activities."
    ],
    anxious: [
      "I understand you're feeling worried. Let's take it one step at a time. 🌟",
      "It's okay to feel anxious. Would some calming activities help?",
      "Take a deep breath with me. You're safe, and I'm here to help."
    ],
    angry: [
      "I can sense you're frustrated. Your feelings matter. 💪",
      "It's okay to feel angry. Let's find a healthy way to express it.",
      "Would you like to try an activity to help release those feelings?"
    ],
    calm: [
      "It's great that you're feeling calm and peaceful. 🌸",
      "That sounds like a good state of mind. What would you like to do?",
      "Peaceful moments are precious. Let's keep that going!"
    ],
    neutral: [
      "I'm listening. Tell me more about what's on your mind.",
      "Thank you for sharing. How can I help you today?",
      "I'm here to support you. What would you like to do?"
    ]
  };

  // Detect Emotion
  const detectEmotion = (userText) => {
    const lowerText = userText.toLowerCase();
    const emotionScores = {};

    for (const [emotion, keywords] of Object.entries(emotionKeywords)) {
      emotionScores[emotion] = 0;
      keywords.forEach(keyword => {
        if (lowerText.includes(keyword)) {
          emotionScores[emotion]++;
        }
      });
    }

    const detectedEmotion = Object.keys(emotionScores).reduce((a, b) =>
      emotionScores[a] > emotionScores[b] ? a : b
    );

    return emotionScores[detectedEmotion] > 0 ? detectedEmotion : 'neutral';
  };

  // Detect Intent
  const detectIntent = (userText) => {
    const lowerText = userText.toLowerCase();
    if (lowerText.includes('help') || lowerText.includes('support')) return 'seeking_help';
    if (lowerText.includes('play') || lowerText.includes('game')) return 'wants_activity';
    if (lowerText.includes('music') || lowerText.includes('song')) return 'wants_music';
    if (lowerText.includes('read') || lowerText.includes('book') || lowerText.includes('story')) return 'wants_reading';
    if (lowerText.includes('talk') || lowerText.includes('chat')) return 'conversation';
    return 'general_interaction';
  };

  // Get response based on emotion
  const getResponse = (emotion) => {
    const emotionResponses = responses[emotion] || responses.neutral;
    return emotionResponses[Math.floor(Math.random() * emotionResponses.length)];
  };

  useEffect(() => {
    if (!token) navigate("/");
  }, [token]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Update recommendations when emotion changes
  useEffect(() => {
    setRecommendations(recommendationsDB[currentEmotion] || recommendationsDB.neutral);
  }, [currentEmotion]);

  const handleSend = async () => {
    if (!text.trim()) return;

    try {
      setLoading(true);
      
      // Detect emotion and intent
      const emotion = detectEmotion(text);
      const intent = detectIntent(text);
      
      setCurrentEmotion(emotion);
      setMessageCount(prev => prev + 1);

      // Add user message
      setMessages(prev => [...prev, { role: "user", text, id: Date.now(), emotion }]);

      const r = await axios.post(
        "http://localhost:5000/api/chat",
        { text },
        { headers: { Authorization: "Bearer " + token } }
      );

      // Get bot response
      const botResponse = getResponse(emotion);

      setMessages(prev => [
        ...prev,
        { role: "bot", text: botResponse, id: Date.now() + 1, emotion, intent }
      ]);

      setText("");

    } catch (err) {
      console.log(err);
      alert("Error communicating with chatbot");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const emotionColors = {
    happy: 'bg-green-100 text-green-700',
    sad: 'bg-blue-100 text-blue-700',
    anxious: 'bg-yellow-100 text-yellow-700',
    angry: 'bg-red-100 text-red-700',
    calm: 'bg-green-100 text-green-700',
    neutral: 'bg-gray-100 text-gray-700'
  };

  const recCategoryColors = {
    music: 'bg-blue-100 text-blue-700',
    book: 'bg-orange-100 text-orange-700',
    game: 'bg-purple-100 text-purple-700',
    activity: 'bg-green-100 text-green-700'
  };

  return (
    <div className="min-h-screen w-full chat-bg flex items-center justify-center p-2 md:p-4" style={{ perspective: "1200px" }}>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, rotateX: -10 }}
        animate={{ opacity: 1, scale: 1, rotateX: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden" 
        style={{ 
          height: "90vh",
          transformStyle: "preserve-3d",
          boxShadow: "0 25px 50px rgba(99, 102, 241, 0.15)"
        }}>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 h-full">
          
          {/* Chat Section */}
          <div className="lg:col-span-3 flex flex-col border-r border-purple-100 bg-gradient-to-b from-white to-purple-50">
            
            {/* Header */}
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-r from-blue-400 to-purple-400 text-white p-4 md:p-6 flex justify-between items-center"
              style={{
                boxShadow: "0 8px 24px rgba(59, 130, 246, 0.3)"
              }}>
              <div className="flex items-center gap-3 md:gap-4">
                <motion.span 
                  animate={{ scale: [1, 1.2, 1], rotateZ: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-3xl md:text-4xl">🤖</motion.span>
                <div>
                  <h2 className="text-xl md:text-2xl font-bold">Autism Support Bot</h2>
                  <p className="text-xs md:text-sm opacity-90">I'm here to understand and help you!</p>
                </div>
              </div>
              <div className="flex items-center gap-2 md:gap-3">
                <motion.button
                  onClick={() => setShowHistory(!showHistory)}
                  whileHover={{ scale: 1.05, rotateY: 5 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white/20 hover:bg-white/30 px-3 md:px-4 py-2 rounded-full text-xs md:text-sm font-semibold transition">
                  📜 History
                </motion.button>
                <motion.button
                  onClick={() => setShowWorkflow(!showWorkflow)}
                  whileHover={{ scale: 1.05, rotateY: 5 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white/20 hover:bg-white/30 px-3 md:px-4 py-2 rounded-full text-xs md:text-sm font-semibold transition">
                  📊 Workflow
                </motion.button>
                <motion.button
                  onClick={handleLogout}
                  whileHover={{ scale: 1.05, rotateY: 5 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-red-500 hover:bg-red-600 px-4 md:px-6 py-2 rounded-full font-bold transition text-xs md:text-sm">
                  Logout
                </motion.button>
              </div>
            </motion.div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-gradient-to-b from-purple-50 to-pink-50">
              {messages.map((m, i) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, x: m.role === "user" ? 30 : -30, rotateY: m.role === "user" ? 10 : -10 }}
                  animate={{ opacity: 1, x: 0, rotateY: 0 }}
                  transition={{ duration: 0.4 }}
                  className={`flex gap-3 mb-4 md:mb-6 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}
                  style={{ transformStyle: "preserve-3d" }}>
                  
                  <motion.div 
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className={`w-8 md:w-9 h-8 md:h-9 rounded-full flex items-center justify-center flex-shrink-0 text-lg md:text-xl font-bold ${
                      m.role === 'bot' 
                        ? 'bg-gradient-to-br from-blue-400 to-purple-400 text-white' 
                        : 'bg-gradient-to-br from-yellow-300 to-orange-400 text-white'
                    }`}
                    style={{ boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)" }}>
                    {m.role === 'bot' ? '🤖' : '👤'}
                  </motion.div>
                  
                  <div className={`max-w-xs ${m.role === 'user' ? 'items-end' : ''} flex flex-col`}>
                    <motion.div 
                      whileHover={{ scale: 1.02, translateY: -2 }}
                      className={`p-3 md:p-4 rounded-2xl text-sm md:text-base ${
                        m.role === 'bot'
                          ? 'bg-white border-2 border-purple-200 text-gray-800 shadow-md'
                          : 'bg-gradient-to-r from-blue-400 to-purple-400 text-white shadow-lg'
                      }`}
                      style={{ 
                        boxShadow: m.role === 'bot' ? "0 4px 12px rgba(168, 85, 247, 0.2)" : "0 6px 20px rgba(59, 130, 246, 0.3)"
                      }}>
                      {m.text}
                    </motion.div>
                    {m.emotion && (
                      <div className="mt-2 flex flex-col gap-2">
                        <motion.span 
                          animate={{ scale: [1, 1.05, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className={`text-xs font-bold px-3 py-1 rounded-full ${emotionColors[m.emotion]}`}>
                          {m.emotion.toUpperCase()}
                        </motion.span>
                        {m.intent && (
                          <div className="text-xs bg-gradient-to-r from-purple-100 to-pink-100 p-2 rounded border border-purple-200">
                            <span className="font-bold">🧠 Analysis:</span> {m.intent.replace('_', ' ')}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
              
              {loading && (
                <motion.div
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="flex items-center gap-2 text-purple-600 my-4">
                  <motion.div 
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-2 md:w-3 h-2 md:h-3 bg-purple-600 rounded-full"></motion.div>
                  <motion.div 
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
                    className="w-2 md:w-3 h-2 md:h-3 bg-purple-600 rounded-full"></motion.div>
                  <motion.div 
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0.4 }}
                    className="w-2 md:w-3 h-2 md:h-3 bg-purple-600 rounded-full"></motion.div>
                  <span className="text-xs md:text-sm ml-2">Bot is thinking...</span>
                </motion.div>
              )}
              
              <div ref={bottomRef}></div>
            </div>

            {/* Input */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="p-4 md:p-6 bg-white border-t-2 border-purple-100">
              <div className="flex gap-2 md:gap-3">
                <motion.input
                  ref={inputRef}
                  whileFocus={{ scale: 1.02 }}
                  type="text"
                  value={text}
                  onChange={e => setText(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter" && !loading) { e.preventDefault(); handleSend(); } }}
                  onClick={(e) => { e.stopPropagation(); inputRef.current && inputRef.current.focus(); }}
                  placeholder="✨ Tell me how you feel..."
                  disabled={loading}
                  tabIndex={0}
                  className="flex-1 px-3 md:px-4 py-2 md:py-3 rounded-full border-2 border-purple-300 focus:border-purple-600 focus:outline-none text-sm md:text-base focus:shadow-lg focus:shadow-purple-300"
                />
                <motion.button
                  onClick={handleSend}
                  whileHover={{ scale: 1.08, rotate: 10 }}
                  whileTap={{ scale: 0.95 }}
                  disabled={loading}
                  className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 text-white font-bold disabled:opacity-50 text-lg md:text-xl hover:shadow-lg"
                  style={{ boxShadow: "0 4px 12px rgba(99, 102, 241, 0.4)" }}>
                  ➤
                </motion.button>
              </div>
            </motion.div>
          </div>

          {/* Recommendations Panel */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="hidden lg:flex flex-col bg-gradient-to-b from-purple-50 to-pink-50 p-6 overflow-y-auto border-l border-purple-100">
            <h3 className="text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">✨ Recommendations</h3>
            
            <div className="space-y-3 flex-1">
              {recommendations.map((rec, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ translateY: -4, scale: 1.02 }}
                  className={`bg-white p-4 rounded-2xl border-2 border-purple-200 cursor-pointer hover:shadow-lg transition ${
                    recCategoryColors[rec.category]
                  }`}
                  style={{ 
                    boxShadow: "0 2px 8px rgba(168, 85, 247, 0.1)" 
                  }}>
                  <div className={`text-xs font-bold px-2 py-1 rounded-full w-fit mb-2 ${recCategoryColors[rec.category]}`}>
                    {rec.category.toUpperCase()}
                  </div>
                  <div className="text-sm font-semibold text-gray-800">{rec.title}</div>
                  <div className="text-xs text-gray-600 mt-1">{rec.description}</div>
                </motion.div>
              ))}
            </div>

            {/* Stats */}
            <div className="mt-6 pt-6 border-t-2 border-purple-200 space-y-3">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-blue-100 to-purple-100 p-4 rounded-xl text-center border border-purple-200">
                <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">{messageCount}</div>
                <div className="text-xs uppercase text-gray-600 font-bold mt-1">Messages</div>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-pink-100 to-purple-100 p-4 rounded-xl text-center border border-purple-200">
                <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent capitalize">{currentEmotion}</div>
                <div className="text-xs uppercase text-gray-600 font-bold mt-1">Current Mood</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Workflow Modal */}
      {showWorkflow && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setShowWorkflow(false)}
          className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-2xl max-h-[90vh] overflow-y-auto w-full">
            
            <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-8 flex justify-between items-center">
              <h2 className="text-2xl font-bold">🔄 AI Chatbot Workflow Architecture</h2>
              <motion.button
                onClick={() => setShowWorkflow(false)}
                whileHover={{ scale: 1.1 }}
                className="bg-white/20 w-10 h-10 rounded-full flex items-center justify-center">
                ✕
              </motion.button>
            </div>

            <div className="p-8 space-y-8">
              {[
                {
                  num: 1,
                  title: '👤 User Interaction (Input Layer)',
                  desc: 'Child interacts with the chatbot via web application through text or voice input.',
                  tags: ['🎨 Child-friendly UI', '💬 Text Input', '🎤 Voice Support', '😊 Engaging Design']
                },
                {
                  num: 2,
                  title: '🧠 Data Processing (AI Layer)',
                  desc: 'Input is sent to the backend server where NLP engine processes the message, detects user intent, emotional tone, and behavioral patterns.',
                  tags: ['🔍 NLP Processing', '💡 Intent Detection', '😢 Emotion Analysis', '📊 Pattern Recognition']
                },
                {
                  num: 3,
                  title: '🎯 Decision Making (Recommendation Engine)',
                  desc: 'System analyzes preferences and mood using stored data to suggest personalized healing activities.',
                  tags: ['🎵 Music Playlists', '📚 Books & Stories', '🎮 Games & Activities', '⚽ Offline Engagement']
                },
                {
                  num: 4,
                  title: '💬 Output Generation (Response Layer)',
                  desc: 'The chatbot replies with empathetic, adaptive responses and provides links or suggestions to relevant platforms.',
                  tags: ['❤️ Empathetic Responses', '🔗 Platform Links', '📱 App Integration', '✨ Personalized Suggestions']
                },
                {
                  num: 5,
                  title: '📈 Feedback & Learning (Improvement Layer)',
                  desc: 'System stores interaction data securely and uses Machine Learning algorithms to improve response accuracy and personalization over time.',
                  tags: ['💾 Data Storage', '🤖 ML Improvement', '📊 Pattern Learning', '🔄 Continuous Adaptation']
                }
              ].map((step) => (
                <div key={step.num} className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white flex items-center justify-center font-bold flex-shrink-0">
                    {step.num}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-800 mb-2">{step.title}</h4>
                    <p className="text-gray-600 text-sm mb-3">{step.desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {step.tags.map((tag, idx) => (
                        <span key={idx} className="bg-purple-100 text-purple-700 text-xs font-bold px-3 py-1 rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* History Modal */}
      {showHistory && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
          onClick={() => setShowHistory(false)}>
          <motion.div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-screen overflow-y-auto"
            style={{
              boxShadow: "0 25px 50px rgba(99, 102, 241, 0.25)"
            }}>
            
            {/* History Header */}
            <div className="bg-gradient-to-r from-blue-400 to-purple-400 text-white p-6 sticky top-0">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">📜 Your Chat History</h2>
                <motion.button
                  onClick={() => setShowHistory(false)}
                  whileHover={{ scale: 1.2, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-white text-3xl font-bold">
                  ✕
                </motion.button>
              </div>
              <p className="text-sm opacity-90 mt-2">View your conversations, recommendations, and emotions</p>
            </div>

            {/* History Content */}
            <div className="p-6 space-y-6">
              
              {/* Chat Messages History */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}>
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                  💬 Chat Messages ({messages.length})
                </h3>
                <div className="bg-gradient-to-b from-blue-50 to-purple-50 rounded-2xl p-4 space-y-3 max-h-64 overflow-y-auto border-2 border-blue-200">
                  {messages.length === 0 ? (
                    <p className="text-gray-500 text-center py-4">No messages yet</p>
                  ) : (
                    messages.map((msg, idx) => (
                      <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className={`text-sm p-3 rounded-lg ${
                          msg.role === 'user' 
                            ? 'bg-blue-100 text-blue-800 ml-6' 
                            : 'bg-purple-100 text-purple-800 mr-6'
                        }`}>
                        <span className="font-semibold">{msg.role === 'user' ? '👤 You' : '🤖 Bot'}:</span> {msg.text}
                        {msg.emotion && (
                          <span className={`ml-2 px-2 py-1 rounded text-xs font-bold ${emotionColors[msg.emotion]}`}>
                            {msg.emotion.toUpperCase()}
                          </span>
                        )}
                      </motion.div>
                    ))
                  )}
                </div>
              </motion.div>

              {/* Emotions Detected */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}>
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                  😊 Emotions Detected
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                  {Object.entries(emotionColors).map(([emotion, colors]) => (
                    <motion.div
                      key={emotion}
                      whileHover={{ scale: 1.05, translateY: -5 }}
                      className={`${colors} p-4 rounded-2xl text-center font-bold cursor-pointer border-2 ${colors.replace('bg-', 'border-').replace('text-', '')}`}>
                      <div className="text-2xl mb-2">
                        {{happy: '😊', sad: '😢', anxious: '😰', angry: '😠', calm: '😌', neutral: '😐'}[emotion]}
                      </div>
                      <div className="capitalize text-sm">{emotion}</div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Music Recommendations */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}>
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                  🎵 Music Recommendations
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {['Happy Playlist', 'Calming Music', 'Relaxing Sounds', 'Release Playlist', 'Ambient Music', 'Upbeat Songs'].map((music, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={{ scale: 1.02, translateY: -4 }}
                      className="bg-gradient-to-r from-blue-100 to-blue-50 p-4 rounded-xl border-2 border-blue-300">
                      <div className="font-bold text-blue-800">🎵 {music}</div>
                      <div className="text-xs text-blue-600 mt-1">Perfect for your mood</div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Book Recommendations */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}>
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                  📚 Book Recommendations
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {['Feel-Good Story', 'Adventure Story', 'Peaceful Reading', 'Fantasy Tales', 'Self-Help Guide', 'Creative Stories'].map((book, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={{ scale: 1.02, translateY: -4 }}
                      className="bg-gradient-to-r from-orange-100 to-orange-50 p-4 rounded-xl border-2 border-orange-300">
                      <div className="font-bold text-orange-800">📚 {book}</div>
                      <div className="text-xs text-orange-600 mt-1">Recommended for you</div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Activity Recommendations */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}>
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                  🎨 Activity Recommendations
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {['Play Outside', 'Drawing', 'Breathing Exercise', 'Physical Activity', 'Creative Time', 'Meditation'].map((activity, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={{ scale: 1.02, translateY: -4 }}
                      className="bg-gradient-to-r from-green-100 to-green-50 p-4 rounded-xl border-2 border-green-300">
                      <div className="font-bold text-green-800">🎨 {activity}</div>
                      <div className="text-xs text-green-600 mt-1">Great for your wellbeing</div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Summary Stats */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="bg-gradient-to-r from-purple-100 to-pink-100 p-4 rounded-2xl border-2 border-purple-300">
                <h3 className="text-lg font-bold text-gray-800 mb-3">📊 Session Summary</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">{messages.length}</div>
                    <div className="text-xs text-gray-600">Messages</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">{recommendations.length}</div>
                    <div className="text-xs text-gray-600">Recommendations</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">{currentEmotion}</div>
                    <div className="text-xs text-gray-600">Current Mood</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">✨</div>
                    <div className="text-xs text-gray-600">Keep it up!</div>
                  </div>
                </div>
              </motion.div>

            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
