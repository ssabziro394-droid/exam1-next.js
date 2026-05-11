'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }
    
    // Fake registration
    localStorage.setItem('user', JSON.stringify({ ...formData, id: '1' }));
    router.push('/login');
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 overflow-hidden bg-slate-950">
      {/* Animated Background Blobs */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
      <div className="absolute top-0 -right-4 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000" />

      <div className="glass-card w-full max-w-lg p-10 relative z-10 border-white/5 shadow-[0_0_50px_-12px_rgba(79,70,229,0.2)]">
        <div className="text-center mb-10">
          <div className="inline-block p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 mb-4">
            <span className="text-3xl">🛡️</span>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white mb-2">
            Create <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">Account</span>
          </h1>
          <p className="text-slate-400">Join the next generation of client management</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-xl text-sm text-center animate-shake">
              {error}
            </div>
          )}

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-300 ml-1">Full Name</label>
            <div className="relative group">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors">👤</span>
              <input
                type="text"
                className="input-field pl-12 h-12 bg-white/5 border-white/10 hover:border-white/20 transition-all"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-300 ml-1">Email Address</label>
            <div className="relative group">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors">✉️</span>
              <input
                type="email"
                className="input-field pl-12 h-12 bg-white/5 border-white/10 hover:border-white/20 transition-all"
                placeholder="name@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-300 ml-1">Password</label>
            <div className="relative group">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors">🔒</span>
              <input
                type="password"
                className="input-field pl-12 h-12 bg-white/5 border-white/10 hover:border-white/20 transition-all"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
            </div>
          </div>

          <button type="submit" className="btn-primary w-full h-12 text-lg font-bold shadow-indigo-500/25">
            Get Started
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-white/5 text-center">
          <p className="text-slate-400">
            Already a member?{' '}
            <Link href="/login" className="text-indigo-400 hover:text-indigo-300 font-bold underline underline-offset-4 transition-all">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}