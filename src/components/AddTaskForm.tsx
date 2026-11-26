import { useState, type FormEvent } from 'react';
import type { TaskStatus } from '../types';
import { useAddTaskMutation } from '../store/tasksApi';

interface AddTaskFormProps {
  userId: string;
}

export default function AddTaskForm({ userId }: AddTaskFormProps) {
  const [title, setTitle] = useState('');
  const [status, setStatus] = useState<TaskStatus>('todo');
  const [message, setMessage] = useState('');
  const [addTask, { isLoading }] = useAddTaskMutation();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim()) {
      setMessage('Введите название задачи');
      return;
    }

    try {
      await addTask({
        userId,
        title: title.trim(),
        status,
      }).unwrap();
      setTitle('');
      setStatus('todo');
      setMessage('Задача создана');
    } catch {
      setMessage('Не удалось создать задачу');
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h3>Новая задача</h3>
      <input placeholder="Название задачи" value={title} onChange={event => setTitle(event.target.value)}/>
      <select value={status} onChange={event => setStatus(event.target.value as TaskStatus)}>
        <option value="todo">К выполнению</option>
        <option value="doing">В работе</option>
        <option value="done">Выполнено</option>
      </select>
      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Создание...' : 'Добавить задачу'}
      </button>
      {message && <p role="status">{message}</p>}
    </form>
  );
}