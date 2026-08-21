import { Link } from 'react-router-dom';
import { menu } from '../menu';
import { Counter } from '../components/Counter';
import { Greeting } from '../components/Greeting';

export default function Dashboard() {
  return (
    <main style={{ padding: '20px' }}>
      <h1>Dashboard</h1>
      
      {/* Funcionalidades */}
      <Greeting />
      <Counter />

      {menu.map(({ to, label }) => (
        <Link key={to} to={to}>
          <button>{label}</button>
        </Link>
      ))}
    </main>
  );
}