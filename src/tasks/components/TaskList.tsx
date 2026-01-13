import React from 'react';
import type { Task } from '@/tasks/types/task';
import { MdiCheckDecagram } from '@/common/components/icons/MdiCheckDecagram';
import { MdiCheckCircleOutline } from '@/common/components/icons/MdiCheckCircleOutline';

interface TaskListProps {
  tasks: Task[];
  onTaskCompleted: (id: string) => void
}

export const TaskList: React.FC<TaskListProps> = ({ tasks, onTaskCompleted }) => {
  return (
    <ul className='w-full py-2' data-testid="task-list-ul">
      {tasks.map((task, index) => (
        <li className='bg-blue-400 px-4 py-2 my-1 flex items-center justify-between' key={index}>
          <span>{task.title}</span>
          {
            task.status === 'pendiente' ?
            <button 
              type='button' 
              title='Marcar como lista' 
              className='cursor-pointer self-end'
              onClick={() => onTaskCompleted(task.id)}
            >
              <MdiCheckCircleOutline width={20} height={20} className='text-green-500' />
          </button> :
            <button 
              type='button' 
              title='La tarea fue completada' 
              className='self-end'
            >
              <MdiCheckDecagram />
            </button>
          }
        </li>
      ))}
    </ul>
  );
};