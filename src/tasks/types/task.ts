export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'pendiente' | 'completada' | 'cancelada';
  createdAt: Date;
}

export type TaskStatus = Task['status'];