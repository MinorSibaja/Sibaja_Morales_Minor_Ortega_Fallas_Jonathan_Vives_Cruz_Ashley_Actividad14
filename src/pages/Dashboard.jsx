import { Link } from 'react-router-dom';
import { menu } from '../menu';
import TaskList from '../components/TaskList';
import LiveClock from '../components/LiveClock';
import ThemeToggle from '../components/ThemeToggle';

export default function Dashboard() {
  return (
    <main style={{ padding: '20px' }}>
      <h1>Dashboard colaborativo</h1>

      {/* Funcionalidades desarrolladas por Jonathan */}
      <ThemeToggle />
      <TaskList />
      <LiveClock />

      {menu.map(({ to, label }) => (
        <Link key={to} to={to}>
          <button type="button">{label}</button>
        </Link>
      ))}
    </main>
  );
}