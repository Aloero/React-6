import UsersPage from './pages/UsersPage';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import FavoritesPage from './pages/FavoritesPage';
import Header from './components/Header';
import UserLayout from './components/UserLayout';
import UserProfilePage from './pages/UserProfilePage';
import UserTasksPage from './pages/UserTasksPage';
import { lazy, Suspense } from 'react';
import NotFoundPage from './pages/NotFoundPage';

const TaskPage = lazy(() => import('./pages/TaskPage'));

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/users" replace />} />
          <Route path="/users" element={<UsersPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/users/:userId" element={<UserLayout />}>
            <Route index element={<UserProfilePage />} />
            <Route path="tasks" element={<UserTasksPage />} />
          </Route>

          <Route
            path="/tasks/:taskId"
            element={
              <Suspense fallback={<p>Загрузка страницы...</p>}>
                <TaskPage />
              </Suspense>
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App
