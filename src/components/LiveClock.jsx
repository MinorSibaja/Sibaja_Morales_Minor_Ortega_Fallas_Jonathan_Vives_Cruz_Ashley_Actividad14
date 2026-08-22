import { useEffect, useState } from 'react';

export default function LiveClock() {
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentDate(new Date());
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  const formattedTime = currentDate.toLocaleTimeString('es-CR');

  const formattedDate = currentDate.toLocaleDateString('es-CR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <section
      style={{
        margin: '20px 0',
        padding: '20px',
        border: '1px solid #cccccc',
        borderRadius: '8px',
        textAlign: 'center',
      }}
    >
      <h2>Reloj en tiempo real</h2>

      <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>
        {formattedTime}
      </p>

      <p>{formattedDate}</p>
    </section>
  );
}