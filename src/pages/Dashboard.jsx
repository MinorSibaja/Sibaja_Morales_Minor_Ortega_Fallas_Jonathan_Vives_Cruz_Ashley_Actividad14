/*import { Link } from 'react-router-dom';
import { menu } from '../menu';

export default function Dashboard(){
    return (
        <main>
            <h1>Dashboard</h1>
            {menu.map (({ to, label}) => (<link key={to} to={to}>
            <button>{label}</button> </link>))}
        </main>
    )
}*/

import { Link } from 'react-router-dom';
import { menu } from '../menu';
import ThemeToggle from '../components/ThemeToggle';

export default function Dashboard() {
  return (
    <main style={{ padding: '20px' }}>
      <h1>Dashboard colaborativo</h1>

      {/* Tercera funcionalidad desarrollada por Jonathan */}
      <ThemeToggle />

      {menu.map(({ to, label }) => (
        <Link key={to} to={to}>
          <button type="button">{label}</button>
        </Link>
      ))}
    </main>
  );
}