# Documentación del conflicto de merge

## Información general

* Archivo afectado: `src/pages/Dashboard.jsx`
* Branch actual: `feature-jonathan-reloj`
* Branch fusionada: `feature-jonathan-lista-tareas`
* Comando utilizado:

```bash
git merge origin/feature-jonathan-lista-tareas
```

## Conflicto encontrado

Las dos branches modificaban la misma sección de `Dashboard.jsx`.

La branch `feature-jonathan-reloj` importaba y mostraba el componente `LiveClock`, mientras que `feature-jonathan-lista-tareas` importaba y mostraba el componente `TaskList`.

Git identificó el conflicto mediante los siguientes marcadores:

```text
<<<<<<< HEAD
Contenido de feature-jonathan-reloj
=======
Contenido de feature-jonathan-lista-tareas
>>>>>>> origin/feature-jonathan-lista-tareas
```

## Decisión tomada

Se decidió conservar ambas funcionalidades porque no eran cambios incompatibles. Tanto la lista de tareas como el reloj debían estar disponibles en el dashboard final.

## Resolución

Se eliminaron manualmente los marcadores del conflicto y se conservaron los dos imports:

```jsx
import TaskList from '../components/TaskList';
import LiveClock from '../components/LiveClock';
```

También se renderizaron ambos componentes:

```jsx
<TaskList />
<LiveClock />
```

## Resultado

`Dashboard.jsx` quedó integrado con las dos funcionalidades. Después de la resolución se verificó la aplicación mediante `npm run build`.
