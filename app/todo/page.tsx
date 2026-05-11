'use client';

import { useState } from 'react';
import { useGetTodosQuery, useAddTodoMutation, useDeleteTodoMutation, useUpdateTodoMutation } from '@/services/api';
import { Header } from '@/components/Header';
import { Sidebar } from '@/components/Sidebar';
import { ConfirmModal } from '@/components/ConfirmModal';

export default function TodoPage() {
  const { data: todos, isLoading, isError } = useGetTodosQuery();
  const [addTodo, { isLoading: isAdding }] = useAddTodoMutation();
  const [deleteTodo, { isLoading: isDeleting }] = useDeleteTodoMutation();
  const [updateTodo] = useUpdateTodoMutation();

  const [newTodo, setNewTodo] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [todoToDelete, setTodoToDelete] = useState<string | null>(null);

  const filteredTodos = todos?.filter(todo => 
    todo.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodo.trim()) return;
    try {
      await addTodo({ title: newTodo, completed: false }).unwrap();
      setNewTodo('');
    } catch (err) {
      alert('Failed to add todo');
    }
  };

  const openDeleteConfirm = (id: string) => {
    setTodoToDelete(id);
    setIsConfirmOpen(true);
  };

  const handleDelete = async () => {
    if (todoToDelete) {
      try {
        await deleteTodo(todoToDelete).unwrap();
        setTodoToDelete(null);
      } catch (err) {
        alert('Failed to delete todo');
      }
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-950">
      <Sidebar />
      <main className="flex-1 ml-64 p-8">
        <div className="space-y-6 max-w-4xl mx-auto">
          <Header title="Todo Management" />

          <div className="glass-card p-8">
            <form onSubmit={handleAdd} className="flex space-x-4 mb-8">
              <input
                type="text"
                placeholder="What needs to be done?"
                className="input-field flex-1"
                value={newTodo}
                onChange={(e) => setNewTodo(e.target.value)}
              />
              <button
                type="submit"
                disabled={isAdding || !newTodo.trim()}
                className="btn-primary"
              >
                {isAdding ? 'Adding...' : 'Add Task'}
              </button>
            </form>

            <div className="mb-6 relative">
              <input
                type="text"
                placeholder="Search tasks..."
                className="input-field pl-10 bg-white/5"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <span className="absolute left-3 top-2.5 text-slate-500">🔍</span>
            </div>

            {isLoading ? (
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-14 glass-panel animate-pulse rounded-xl" />
                ))}
              </div>
            ) : isError ? (
              <p className="text-center text-red-400 py-10">Failed to load todos.</p>
            ) : filteredTodos?.length === 0 ? (
              <p className="text-center text-slate-500 py-10">No tasks found.</p>
            ) : (
              <div className="space-y-3">
                {filteredTodos?.map((todo) => (
                  <div
                    key={todo.id}
                    className="flex items-center justify-between p-4 glass-panel rounded-xl group hover:border-indigo-500/30 transition-all"
                  >
                    <div className="flex items-center flex-1 space-x-4">
                      <input
                        type="checkbox"
                        checked={todo.completed}
                        onChange={() => updateTodo({ id: todo.id, body: { completed: !todo.completed } })}
                        className="w-5 h-5 rounded border-slate-700 bg-slate-800 text-indigo-600 focus:ring-indigo-500"
                      />
                      <input
                        type="text"
                        value={todo.title}
                        onChange={(e) => updateTodo({ id: todo.id, body: { title: e.target.value } })}
                        className={`bg-transparent border-none focus:ring-0 text-slate-200 transition-all flex-1 ${todo.completed ? 'line-through text-slate-500' : ''}`}
                      />
                    </div>
                    <button
                      onClick={() => openDeleteConfirm(todo.id)}
                      className="opacity-0 group-hover:opacity-100 p-2 text-slate-500 hover:text-red-400 transition-all"
                    >
                      🗑️
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <ConfirmModal
          isOpen={isConfirmOpen}
          onClose={() => setIsConfirmOpen(false)}
          onConfirm={handleDelete}
          title="Delete Task?"
          message="This action cannot be undone. Are you sure you want to remove this task?"
          isLoading={isDeleting}
        />
      </main>
    </div>
  );
}