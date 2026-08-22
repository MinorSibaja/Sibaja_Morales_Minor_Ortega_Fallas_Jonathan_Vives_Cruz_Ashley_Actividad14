import { useState } from 'react';

export default function TaskList() {
  const [taskText, setTaskText] = useState('');
  const [tasks, setTasks] = useState([]);

  const addTask = (event) => {
    event.preventDefault();

    const cleanText = taskText.trim();

    if (!cleanText) {
      return;
    }

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        text: cleanText,
        completed: false,
      },
    ]);

    setTaskText('');
  };

  const toggleTask = (taskId) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter((task) => task.id !== taskId));
  };

  return (
    <section
      style={{
        margin: '20px 0',
        padding: '20px',
        border: '1px solid #cccccc',
        borderRadius: '8px',
      }}
    >
      <h2>Lista de tareas</h2>

      <form onSubmit={addTask}>
        <input
          type="text"
          value={taskText}
          onChange={(event) => setTaskText(event.target.value)}
          placeholder="Escriba una tarea"
        />

        <button type="submit" style={{ marginLeft: '10px' }}>
          Agregar
        </button>
      </form>

      {tasks.length === 0 ? (
        <p>No hay tareas registradas.</p>
      ) : (
        <ul>
          {tasks.map((task) => (
            <li key={task.id} style={{ marginTop: '10px' }}>
              <span
                style={{
                  textDecoration: task.completed ? 'line-through' : 'none',
                }}
              >
                {task.text}
              </span>

              <button
                type="button"
                onClick={() => toggleTask(task.id)}
                style={{ marginLeft: '10px' }}
              >
                {task.completed ? 'Pendiente' : 'Completar'}
              </button>

              <button
                type="button"
                onClick={() => deleteTask(task.id)}
                style={{ marginLeft: '5px' }}
              >
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}