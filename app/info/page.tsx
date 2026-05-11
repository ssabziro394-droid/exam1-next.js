'use client';

import { Header } from '@/components/Header';
import { Sidebar } from '@/components/Sidebar';

export default function InfoPage() {
  return (
    <div className="flex min-h-screen bg-slate-950">
      <Sidebar />
      <main className="flex-1 ml-64 p-8">
        <div className="space-y-6 max-w-4xl mx-auto">
          <Header title="System Information" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card p-8">
              <h3 className="text-xl font-bold mb-4 text-indigo-400">About CRM Pro</h3>
              <p className="text-slate-400 leading-relaxed">
                CRM Pro is a high-performance customer relationship management dashboard built with Next.js 14 and Redux Toolkit. 
                It leverages RTK Query for efficient data fetching and state management.
              </p>
            </div>

            <div className="glass-card p-8">
              <h3 className="text-xl font-bold mb-4 text-cyan-400">Tech Stack</h3>
              <ul className="space-y-2 text-slate-400">
                <li className="flex items-center space-x-2">
                  <span className="text-indigo-500">◈</span>
                  <span>Next.js (App Router)</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-indigo-500">◈</span>
                  <span>TypeScript</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-indigo-500">◈</span>
                  <span>Redux Toolkit & RTK Query</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-indigo-500">◈</span>
                  <span>TailwindCSS (Glassmorphism)</span>
                </li>
              </ul>
            </div>

            <div className="glass-card p-8 md:col-span-2">
              <h3 className="text-xl font-bold mb-4 text-purple-400">Features Implemented</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-slate-400">
                <div className="flex items-center space-x-3 p-3 bg-white/5 rounded-xl">
                  <span>🔐</span>
                  <span>Fake Auth & Protected Layouts</span>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-white/5 rounded-xl">
                  <span>📊</span>
                  <span>Real-time Client Management</span>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-white/5 rounded-xl">
                  <span>🔍</span>
                  <span>Global Search Filtering</span>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-white/5 rounded-xl">
                  <span>✅</span>
                  <span>Async Todo System</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}