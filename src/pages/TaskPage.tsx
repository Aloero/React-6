import { useParams, useNavigate, Link } from 'react-router';
import { useGetTaskQuery, useDeleteTaskMutation } from '../store/tasksApi';
import TaskForm from '../components/TaskForm';
import { useState } from 'react';

export default function TaskPage() {
  const { taskId } = useParams();

  const navigate = useNavigate();
  const [deleteError, setDeleteError] = useState('');

  const { currentData: task, isFetching, isError, error, refetch } = useGetTaskQuery(taskId ?? '', { skip: !taskId });

  const [deleteTask, { isLoading: isDeleting }] =
    useDeleteTaskMutation();

  async function handleDelete() {
      if (!task) return;
      if (!window.confirm('Удалить задачу?')) return;

      setDeleteError('');
      try {
          await deleteTask(task.id).unwrap();
          navigate(`/users/${task.userId}/tasks`, { replace: true });
      } catch {
          setDeleteError('Не удалось удалить задачу');
      }
  }

  if (isFetching && !task) {
    return <p>Загрузка задачи</p>;
  }
  if (error && 'status' in error && error.status === 404) {
    return <p>Задача не найдена</p>;
  }

  if (isError && !task) {
    return (
      <div>
        <p>Не удалось загрузить задачу</p>
        <button onClick={() => refetch()}>
          Повторить
        </button>
      </div>
    );
  }

  if (!task) return null;
  return (
    <section>
      <Link to={`/users/${task.userId}/tasks`}>
        Назад к списку задач
      </Link>
        <h1>{task.title}</h1>
        <p>Статус: {task.status}</p>
        <p>ID задачи: {task.id}</p>
        <h2>Редактирование задачи</h2>
        <TaskForm key={task.id} task={task} />
        <button onClick={handleDelete} disabled={isDeleting}>
            {isDeleting ? 'Удаление...' : 'Удалить задачу'}
        </button>
        {deleteError && <p role="alert">{deleteError}</p>}
        {isFetching && <p>Обновление</p>}
        {isError && (
          <div>
            <p>Не удалось обновить задачу</p>
            <button onClick={() => refetch()}>
              Повторить
            </button>
          </div>
        )}
    </section>
  );
}