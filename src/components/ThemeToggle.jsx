import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [darkTheme, setDarkTheme] = useState(false);

  useEffect(() => {
    document.body.style.backgroundColor = darkTheme
      ? '#111827'
      : '#f8fafc';

    document.body.style.color = darkTheme
      ? '#f9fafb'
      : '#111827';

    return () => {
      document.body.style.backgroundColor = '';
      document.body.style.color = '';
    };
  }, [darkTheme]);

  return (
    <section
      style={{
        margin: '20px 0',
        padding: '20px',
        border: '1px solid #9ca3af',
        borderRadius: '8px',
      }}
    >
      <h2>Selector de tema</h2>

      <p>
        Tema seleccionado: {darkTheme ? 'oscuro' : 'claro'}
      </p>

      <button
        type="button"
        aria-pressed={darkTheme}
        onClick={() => setDarkTheme(!darkTheme)}
      >
        Cambiar a tema {darkTheme ? 'claro' : 'oscuro'}
      </button>
    </section>
  );
}