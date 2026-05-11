export interface Client {
  id: string;
  name: string;
  avatar: string;
  age: number | string;
  role: string;
  DataCreated: string;
  createdAt: string;
  email?: string;
  phone?: string;
  company?: string;
  address?: string;
}

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  userId?: string;
}
