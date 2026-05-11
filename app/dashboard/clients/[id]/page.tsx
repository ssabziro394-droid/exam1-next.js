'use client';

import { use } from 'react';
import { useGetClientByIdQuery } from '@/services/api';
import { Header } from '@/components/Header';
import Link from 'next/link';

export default function ClientDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data: client, isLoading, isError } = useGetClientByIdQuery(id);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Header title="Client Details" />
        <div className="glass-card p-12 animate-pulse bg-white/5 h-96" />
      </div>
    );
  }

  if (isError || !client) {
    return (
      <div className="space-y-6 text-center py-20">
        <h2 className="text-2xl text-red-400 font-bold">Client not found</h2>
        <Link href="/dashboard/clients" className="btn-primary mt-4 inline-block">Back to Clients</Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Link href="/dashboard/clients" className="text-slate-400 hover:text-white transition-colors">
          ← Back
        </Link>
        <Header title={`Profile: ${client.name}`} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="glass-card p-8 flex flex-col items-center text-center">
          <div className="relative mb-6">
            <img
              src={client.avatar}
              alt={client.name}
              className="w-48 h-48 rounded-3xl object-cover border-4 border-indigo-500/20 shadow-2xl shadow-indigo-500/10"
            />
            <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 border-4 border-slate-900 rounded-full" title="Online" />
          </div>
          <h2 className="text-2xl font-bold text-slate-100">{client.name}</h2>
          <p className="text-indigo-400 font-semibold mb-4">{client.role}</p>
          
          <div className="flex space-x-2 mb-8">
            <button className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-indigo-500/20 hover:text-indigo-400 transition-all">✉️</button>
            <button className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-indigo-500/20 hover:text-indigo-400 transition-all">📞</button>
            <button className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-indigo-500/20 hover:text-indigo-400 transition-all">💬</button>
          </div>

          <div className="w-full space-y-3 pt-6 border-t border-slate-800">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Status</span>
              <span className="text-green-400 font-medium">Active</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Tier</span>
              <span className="text-amber-400 font-medium">Premium</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-8">
          <div className="glass-card p-8">
            <h3 className="text-xl font-bold mb-6 border-b border-slate-800 pb-4">Detailed Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <p className="text-sm text-slate-500 mb-1">Email Address</p>
                <p className="font-medium text-slate-200">{client.email || `${client.name.toLowerCase().replace(' ', '.')}@example.com`}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500 mb-1">Phone Number</p>
                <p className="font-medium text-slate-200">{client.phone || '+1 (555) 000-0000'}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500 mb-1">Company</p>
                <p className="font-medium text-slate-200">{client.company || 'Innovate Systems Ltd.'}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500 mb-1">Location</p>
                <p className="font-medium text-slate-200">{client.address || 'San Francisco, CA'}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500 mb-1">Age</p>
                <p className="font-medium text-slate-200">{client.age} years</p>
              </div>
              <div>
                <p className="text-sm text-slate-500 mb-1">Client ID</p>
                <p className="font-medium text-slate-200">#CL-2024-{client.id}</p>
              </div>
            </div>
          </div>

          <div className="glass-card p-8">
            <div className="flex justify-between items-center mb-6 border-b border-slate-800 pb-4">
              <h3 className="text-xl font-bold">Assigned Tasks</h3>
              <span className="px-2 py-1 bg-indigo-500/10 text-indigo-400 text-xs font-bold rounded">3 PENDING</span>
            </div>
            <div className="space-y-4">
              {[
                { title: 'Finalize project contract', date: 'Due in 2 days', color: 'indigo' },
                { title: 'Update billing information', date: 'Due tomorrow', color: 'amber' },
                { title: 'Schedule follow-up meeting', date: 'Due in 5 days', color: 'emerald' },
              ].map((task, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10 hover:border-indigo-500/30 transition-all cursor-pointer group">
                  <div className="flex items-center space-x-4">
                    <div className={`w-2 h-10 rounded-full bg-${task.color}-500`} />
                    <div>
                      <p className="font-bold text-slate-200 group-hover:text-indigo-400 transition-colors">{task.title}</p>
                      <p className="text-xs text-slate-500">{task.date}</p>
                    </div>
                  </div>
                  <button className="text-slate-500 hover:text-white transition-colors">箭</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
