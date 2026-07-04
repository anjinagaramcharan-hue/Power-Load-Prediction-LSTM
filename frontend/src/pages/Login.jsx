import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BrainCircuit, Mail, Lock } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // In a real app, perform auth logic here.
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-dark-900 bg-grid-pattern flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neonBlue/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neonGreen/10 rounded-full blur-[100px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass w-full max-w-md p-8 rounded-3xl z-10 relative neon-border"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="bg-dark-800 p-4 rounded-2xl mb-4 shadow-[0_0_15px_rgba(0,243,255,0.2)]">
            <BrainCircuit className="w-10 h-10 text-neonBlue" />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-wide">Welcome to <span className="text-neonBlue">Grid</span><span className="text-neonGreen">AI</span></h1>
          <p className="text-gray-400 text-sm mt-2 text-center">Power Load Prediction via LSTM</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-4">
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-neonBlue transition-colors" />
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-dark-800/50 border border-dark-700 rounded-xl px-12 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-neonBlue focus:ring-1 focus:ring-neonBlue transition-all text-sm"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-neonBlue transition-colors" />
              <input 
                type="password" 
                placeholder="Password" 
                className="w-full bg-dark-800/50 border border-dark-700 rounded-xl px-12 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-neonBlue focus:ring-1 focus:ring-neonBlue transition-all text-sm"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input type="checkbox" className="rounded border-gray-600 bg-dark-800 text-neonBlue focus:ring-neonBlue/50" />
              <span className="text-gray-400">Remember me</span>
            </label>
            <a href="#" className="text-neonBlue hover:text-neonGreen transition-colors">Forgot Password?</a>
          </div>

          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full bg-gradient-to-r from-neonBlue to-sky-600 hover:to-neonGreen text-dark-900 font-bold py-3 rounded-xl shadow-[0_0_15px_rgba(0,243,255,0.4)] transition-all uppercase tracking-widest text-sm"
          >
            Access Dashboard
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}
