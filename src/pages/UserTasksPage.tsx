import { useGetTasksQuery } from '../store/tasksApi';
import { useParams, useSearchParams } from 'react-router';
import type { TaskStatus } from '../types';
import AddTaskForm from '../components/AddTaskForm';
import { Link } from 'react-router';

export default function UserTasksPage() {
  const { userId } = useParams();

    const [searchParams, setSearchParams] = useSearchParams();

    const rawStatus = searchParams.get('status');

    const status: TaskStatus | undefined = rawStatus === 'todo' || rawStatus === 'doing' || rawStatus === 'done' ? rawStatus : undefined;

  const { currentData: tasks, isFetching, isError, refetch } = useGetTasksQuery({ userId: userId ?? '', status }, { skip: !userId });



  if (!userId) return <p>Сотрудник не найден</p>;

  return (
    <section>
      <h2>Задачи сотрудника</h2>
      <AddTaskForm key={userId} userId={userId} />
        <select
            value={status ?? 'all'}
            onChange={event => {
                const value = event.target.value;

                setSearchParams(previous => {
                const next = new URLSearchParams(previous);

                if (value === 'all') {
                    next.delete('status');
                } else {
                    next.set('status', value);
                }

                return next;
                });
            }}
            >
            <option value="all">Все задачи</option>
            <option value="todo">К выполнению</option>
            <option value="doing">В работе</option>
            <option value="done">Выполненные</option>
        </select>

      <button onClick={() => refetch()} disabled={isFetching}>
        Обновить
      </button>
        {isFetching && (
        <p>{tasks ? 'Обновление задач...' : 'Загрузка задач...'}</p>
        )}
        {isError && (
        <div>
            <p>
            {tasks
                ? 'Не удалось обновить задачи'
                : 'Не удалось загрузить задачи'}
            </p>
            <button onClick={() => refetch()}>
            Повторить
            </button>
        </div>
        )}
    {tasks && (tasks.length === 0 ? (
        <p>У сотрудника пока нет задач</p>
      ) : (
        <ul>
            {tasks.map(task => (
            <li key={task.id}>
                <h3>
                    <Link to={`/tasks/${task.id}`}>
                        {task.title}
                    </Link>
                </h3>
                <p>Статус: {task.status}</p>
            </li>
          ))}
        </ul>
    ))}
    </section>
  );
}