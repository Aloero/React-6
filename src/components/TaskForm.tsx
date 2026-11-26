import { useState, type FormEvent } from 'react';
import type { Task, TaskStatus } from '../types';
import { useUpdateTaskMutation } from '../store/tasksApi';

interface TaskFormProps {
  task: Task;
}

export default function TaskForm({ task }: TaskFormProps) {
  const [title, setTitle] = useState(task.title);
  const [status, setStatus] = useState<TaskStatus>(task.status);
  const [message, setMessage] = useState('');
  const [updateTask, { isLoading }] = useUpdateTaskMutation();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim()) {
      setMessage('Введите название задачи');
      return;
    }
    try {
      await updateTask({
        id: task.id,
        title: title.trim(),
        status,
      }).unwrap();

      setMessage('Задача сохранена');
    } catch {
      setMessage('Не удалось сохранить задачу');
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Название
        <input value={title} onChange={event => setTitle(event.target.value)} />
      </label>
      <label>
        Статус
        <select value={status} onChange={event => setStatus(event.target.value as TaskStatus)}>
          <option value="todo">К выполнению</option>
          <option value="doing">В работе</option>
          <option value="done">Выполнено</option>
        </select>
      </label>
      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Сохранение...' : 'Сохранить'}
      </button>
      {message && <p role="status">{message}</p>}
    </form>
  );
}