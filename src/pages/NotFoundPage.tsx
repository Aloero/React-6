import { Link } from 'react-router';

export default function NotFoundPage() {
  return (
    <section>
      <h1>404</h1>
      <h2>Страница не найдена</h2>
      <p>Такой страницы не существует.</p>
      <Link to="/users">Вернуться к команде</Link>
    </section>
  );
}