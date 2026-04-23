export interface Task {
  id: string;
  title: string;
  due: string; // Formato YYYY-MM-DD
  level: 'low' | 'medium' | 'high';
  desc: string;
  status: 'todo' | 'doing' | 'done';
}