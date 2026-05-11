import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Client, Todo } from '../types';

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://6993274e8f29113acd4028d6.mockapi.io/api/' }),
  tagTypes: ['Client', 'Todo'],
  endpoints: (builder) => ({
    // Clients
    getClients: builder.query<Client[], void>({
      query: () => 'add',
      providesTags: ['Client'],
    }),
    getClientById: builder.query<Client, string>({
      query: (id) => `add/${id}`,
      providesTags: (result, error, id) => [{ type: 'Client', id }],
    }),
    addClient: builder.mutation<Client, Partial<Client>>({
      query: (body) => ({
        url: 'add',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Client'],
    }),
    updateClient: builder.mutation<Client, { id: string; body: Partial<Client> }>({
      query: ({ id, body }) => ({
        url: `add/${id}`,
        method: 'PUT',
        body,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Client', id }, 'Client'],
    }),
    deleteClient: builder.mutation<{ success: boolean; id: string }, string>({
      query: (id) => ({
        url: `add/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Client'],
    }),

    // Todos (Mocking if needed, or using same API if it has /todo)
    // For now I'll use the same base for todos or separate it if the user wants dummyjson
    getTodos: builder.query<Todo[], void>({
      query: () => 'todo', // Assuming /todo exists or using dummyjson
      providesTags: ['Todo'],
    }),
    addTodo: builder.mutation<Todo, Partial<Todo>>({
      query: (body) => ({
        url: 'todo',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Todo'],
    }),
    deleteTodo: builder.mutation<void, string>({
      query: (id) => ({
        url: `todo/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Todo'],
    }),
    updateTodo: builder.mutation<Todo, { id: string; body: Partial<Todo> }>({
      query: ({ id, body }) => ({
        url: `todo/${id}`,
        method: 'PUT',
        body,
      }),
      invalidatesTags: ['Todo'],
    }),
  }),
});

export const {
  useGetClientsQuery,
  useGetClientByIdQuery,
  useAddClientMutation,
  useUpdateClientMutation,
  useDeleteClientMutation,
  useGetTodosQuery,
  useAddTodoMutation,
  useDeleteTodoMutation,
  useUpdateTodoMutation,
} = api;
