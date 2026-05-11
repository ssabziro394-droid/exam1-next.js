'use client';

import { useState } from 'react';
import { useGetClientsQuery, useDeleteClientMutation, useAddClientMutation, useUpdateClientMutation } from '@/services/api';
import { Header } from '@/components/Header';
import { ClientModal } from '@/components/ClientModal';
import { ConfirmModal } from '@/components/ConfirmModal';
import { Client } from '@/types';
import Link from 'next/link';

export default function ClientsPage() {
  const { data: clients, isLoading, isError, refetch } = useGetClientsQuery();
  const [deleteClient, { isLoading: isDeleting }] = useDeleteClientMutation();
  const [addClient, { isLoading: isAdding }] = useAddClientMutation();
  const [updateClient, { isLoading: isUpdating }] = useUpdateClientMutation();

  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [clientToDelete, setClientToDelete] = useState<string | null>(null);
  const [editingClient, setEditingClient] = useState<Client | null>(null);

  const filteredClients = clients?.filter((client) =>
    client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    client.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const openDeleteConfirm = (id: string) => {
    setClientToDelete(id);
    setIsConfirmOpen(true);
  };

  const handleDelete = async () => {
    if (clientToDelete) {
      try {
        await deleteClient(clientToDelete).unwrap();
        setClientToDelete(null);
      } catch (err) {
        alert('Failed to delete client');
      }
    }
  };

  const handleOpenAdd = () => {
    setEditingClient(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (client: Client) => {
    setEditingClient(client);
    setIsModalOpen(true);
  };

  const handleModalSubmit = async (data: Partial<Client>) => {
    try {
      if (editingClient) {
        await updateClient({ id: editingClient.id, body: data }).unwrap();
      } else {
        await addClient({
          ...data,
          DataCreated: new Date().toISOString(),
          createdAt: Date.now().toString(),
        }).unwrap();
      }
      setIsModalOpen(false);
    } catch (err) {
      alert('Failed to save client');
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Header title="Clients" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="glass-card h-48 animate-pulse bg-white/5" />
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="space-y-6 text-center py-20">
        <h2 className="text-2xl text-red-400 font-bold">Error loading clients</h2>
        <button onClick={() => refetch()} className="btn-primary mt-4">Retry</button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Header title="Clients" />
      
      <div className="flex justify-between items-center mb-8">
        <div className="relative w-72">
          <input
            type="text"
            placeholder="Search clients..."
            className="input-field pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <span className="absolute left-3 top-2.5 text-slate-500">🔍</span>
        </div>
        <button onClick={handleOpenAdd} className="btn-primary flex items-center space-x-2">
          <span>➕</span>
          <span>Add Client</span>
        </button>
      </div>

      <ClientModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleModalSubmit}
        initialData={editingClient}
        isLoading={isAdding || isUpdating}
      />

      <ConfirmModal
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleDelete}
        title="Delete Client?"
        message="Are you sure you want to remove this client? This will permanently delete their data."
        isLoading={isDeleting}
      />

      {!filteredClients || filteredClients.length === 0 ? (
        <div className="text-center py-20 glass-card">
          <p className="text-slate-400">No clients found matching your search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredClients.map((client) => (
            <div key={client.id} className="glass-card p-6 group hover:border-indigo-500/50 transition-all duration-500">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <img
                    src={client.avatar}
                    alt={client.name}
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-white/10"
                  />
                  <div>
                    <h3 className="font-bold text-lg text-slate-100">{client.name}</h3>
                    <p className="text-sm text-indigo-400 font-medium">{client.role}</p>
                  </div>
                </div>
                <div className="flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => handleOpenEdit(client)}
                    className="p-2 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 border border-indigo-500/20 transition-all"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => openDeleteConfirm(client.id)}
                    className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 transition-all"
                  >
                    🗑️
                  </button>
                </div>
              </div>
              
              <div className="space-y-2 mb-6">
                <div className="flex items-center text-sm text-slate-400">
                  <span className="mr-2">🎂</span> Age: {client.age}
                </div>
                <div className="flex items-center text-sm text-slate-400">
                  <span className="mr-2">📅</span> Joined: {new Date(client.DataCreated).toLocaleDateString()}
                </div>
              </div>

              <Link
                href={`/dashboard/clients/${client.id}`}
                className="block w-full py-2 text-center text-sm font-medium rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
              >
                View Full Profile
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
