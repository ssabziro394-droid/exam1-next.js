'use client';

export function Header({ title }: { title: string }) {
  return (
    <header className="glass-panel sticky top-0 z-40 w-full px-8 py-4 border-b flex justify-between items-center">
      <h1 className="text-xl font-semibold text-slate-100">{title}</h1>
      
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-3 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
          <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-sm font-bold">
            AD
          </div>
          <span className="text-sm font-medium text-slate-300">Admin User</span>
        </div>
      </div>
    </header>
  );
}
