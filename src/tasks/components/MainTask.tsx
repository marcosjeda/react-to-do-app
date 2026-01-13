import MyButton from "@/common/components/MyButton";
import { TaskList } from "./TaskList";
import { useTasksManager } from "../hooks/useTasksManager";
import { useCallback, useState } from "react";
import type { Task } from "../types/task";

export default function MainTask() {
  const [task, setTask] = useState<Pick<Task, 'title' | 'description'>>({title: '', description: ''});
  const { tasks, createTask, errors, updateTask } = useTasksManager();

  const handleInputTitle = useCallback((e: React.FormEvent<HTMLInputElement>) => {
    setTask({ title: e.currentTarget.value, description: ''});
  }, [])

  const handleClickOnNew = useCallback(() => {
    createTask(task.title, task.description);
    setTask({title:"", description:""});
  }, [task])

  return (
    <main className="w-full max-w-125 mx-auto rounded-md p-5" data-testid="main-task">
      <section className="flex items-center justify-between">
        <h4>Crear tarea:</h4>
        <input data-testid="input-task-name" value={task?.title} onInput={ (e) => handleInputTitle(e)} className="rounded-sm bg-white" type="text"/>
        <MyButton 
          data-testid="button-task-create"
          buttonStyle="info" 
          onClick={ () => handleClickOnNew() }
          >Crear</MyButton>
      </section>
      <section data-testid="errors-container">
        { errors.map((error, index) => <small key={index}>{error}</small>) }
      </section>
      <section>
        <TaskList tasks={tasks} onTaskCompleted={(id) => { updateTask(id, { status:'completada' }) }} />
      </section>
    </main>
  );
}