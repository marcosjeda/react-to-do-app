import { useState, useCallback } from 'react';
import type { Task, TaskStatus } from '../types/task';

export const useTasksManager = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [errors, setErrors] = useState<string[]>([]);

  const getTasksByStatus = useCallback(
    (status: TaskStatus) => {
      return tasks.filter((task) => task.status === status);
    }, [tasks]
  );

  const createTask = useCallback(
    (title: string, description: string) => {
      setTasks(prevTasks => {
        if (!(title.trim())) {
          setErrors([`Debe ingresar un nombre`]);
          return prevTasks;
        }

        const pendingTasks = prevTasks.filter(task => task.status === 'pendiente');
        if (pendingTasks.some(task => task.title === title)) {
          setErrors([`La tarea "${ title }" ya existe`]);
          return prevTasks;
        }

        const newTask: Task = {
          id: Date.now().toString(),
          title,
          description,
          status: 'pendiente',
          createdAt: new Date(),
        };
        return [...prevTasks, newTask];
      })
    },
    []
  );

  const updateTask = useCallback(
    (id: string, updates: Partial<Omit<Task, 'id' | 'createdAt'>>) => {
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.id === id ? { ...task, ...updates } : task
        )
      );
    },
    []
  );

  return {
    tasks,
    getTasksByStatus,
    createTask,
    updateTask,
    errors
  };
};

