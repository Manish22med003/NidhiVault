import { useState } from 'react';
import { Lock, Unlock } from 'lucide-react';
import { motion } from 'motion/react';

interface LockScreenProps {
  onUnlock: () => void;
}

export const LockScreen = ({ onUnlock }: LockScreenProps) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === '989797') {
      onUnlock();
    } else {
      setError('Incorrect password');
      setTimeout(() => setError(''), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 w-full max-w-md"
      >
        <div className="flex justify-center mb-6">
          <Lock className="w-20 h-20 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-white text-center mb-2">NidhiVault</h1>
        <p className="text-white/80 text-center mb-8">Your Personal Financial Operating System</p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter Password"
              className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-white/60 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50"
              autoFocus
            />
          </div>
          {error && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-red-300 text-sm text-center"
            >
              {error}
            </motion.p>
          )}
          <button
            type="submit"
            className="w-full bg-white text-purple-900 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-white/90 transition-colors"
          >
            <Unlock className="w-5 h-5" />
            Unlock
          </button>
        </form>
        
        <p className="text-white/60 text-xs text-center mt-6">
          Default password: 989797
        </p>
      </motion.div>
    </div>
  );
};
