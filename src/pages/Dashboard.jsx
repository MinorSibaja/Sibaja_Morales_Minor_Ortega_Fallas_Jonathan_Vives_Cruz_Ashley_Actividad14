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

/*import { Link } from 'react-router-dom';
import { menu } from '../menu';
<<<<<<< HEAD
import LiveClock from '../components/LiveClock';
=======
import TaskList from '../components/TaskList';
>>>>>>> origin/feature-jonathan-lista-tareas

export default function Dashboard() {
  return (
    <main style={{ padding: '20px' }}>
      <h1>Dashboard colaborativo</h1>

      {/* Funcionalidad desarrollada por Jonathan *//*}
<<<<<<< HEAD
      <LiveClock />
=======
      <TaskList />
>>>>>>> origin/feature-jonathan-lista-tareas

      {menu.map(({ to, label }) => (
        <Link key={to} to={to}>
          <button type="button">{label}</button>
        </Link>
      ))}
    </main>
  );
}*/

import { Link } from 'react-router-dom';
import { menu } from '../menu';
import TaskList from '../components/TaskList';
import LiveClock from '../components/LiveClock';

export default function Dashboard() {
  return (
    <main style={{ padding: '20px' }}>
      <h1>Dashboard colaborativo</h1>

      {/* Funcionalidades desarrolladas por Jonathan */}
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