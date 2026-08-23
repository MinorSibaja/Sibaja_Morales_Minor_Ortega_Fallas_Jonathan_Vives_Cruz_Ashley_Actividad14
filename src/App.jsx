import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Contacto from './pages/Contacto';
import Acerca from './pages/Acerca';
import Equipo from './pages/Equipo';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/acerca" element={<Acerca />} />
        <Route path="/equipo" element={<Equipo />} />
      </Routes>
    </BrowserRouter>
  );
}