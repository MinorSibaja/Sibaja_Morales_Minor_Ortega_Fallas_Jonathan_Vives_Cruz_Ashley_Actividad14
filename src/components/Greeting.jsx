export const Greeting = () => {
  const handleClick = () => {
    alert('Hola profe bienvenido al proyecto colaborativo');
  };

  return (
    <div style={{ margin: '15px 0', padding: '10px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h3>Mensaje de bienvenida</h3>
      <button onClick={handleClick}>Mostrar Saludo</button>
    </div>
  );
};