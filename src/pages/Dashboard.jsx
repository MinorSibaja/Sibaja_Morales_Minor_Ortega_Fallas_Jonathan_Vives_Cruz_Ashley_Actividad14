import { Link } from 'react-router-dom';
import { menu } from '../menu';

export default function Dashboard(){
    return (
        <main>
            <h1>Dashboard</h1>
            {menu.map (({ to, label}) => (<link key={to} to={to}>
            <button>{label}</button> </link>))}
        </main>
    )
}