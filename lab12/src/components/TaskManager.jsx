import { useState } from 'react';
import Button from './ui/Button';
import Card from './ui/Card';
import SearchInput from './ui/SearchInput';
import ButtonGroup from './ButtonGroup';
import styles from './TaskManager.module.css';

const FILTERS = ['All', 'Active', 'Done'];

function TaskManager() {
  // Local state only — no API in this component
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Read Lab 12 manual', done: true },
    { id: 2, text: 'Build the Post Explorer', done: false },
    { id: 3, text: 'Prepare for the viva', done: false },
  ]);
  const [text, setText] = useState('');
  const [filter, setFilter] = useState('All');

  const addTask = (event) => {
    event.preventDefault(); // stop the browser from reloading the page
    if (text.trim() === '') return; // empty or whitespace-only: do not add
    // ADD: spread the old items into a new array and append the new one
    setTasks((current) => [...current, { id: Date.now(), text: text.trim(), done: false }]);
    setText(''); // clear the input after adding
  };

  // UPDATE: map returns a new array; only the matching item is replaced
  const toggleTask = (id) => {
    setTasks((current) =>
      current.map((task) => (task.id === id ? { ...task, done: !task.done } : task)),
    );
  };

  // REMOVE: filter returns a new array without the item
  const removeTask = (id) => {
    setTasks((current) => current.filter((task) => task.id !== id));
  };

  const clearCompleted = () => {
    setTasks((current) => current.filter((task) => !task.done));
  };

  // Derived values: calculated while rendering, NOT stored in state
  const remaining = tasks.filter((task) => !task.done).length;
  const completed = tasks.length - remaining;
  const visibleTasks = tasks.filter((task) => {
    if (filter === 'Active') return !task.done;
    if (filter === 'Done') return task.done;
    return true;
  });

  const footer = (
    <span className={styles.counters}>
      {remaining} task(s) remaining &bull; {completed} completed
    </span>
  );

  return (
    <Card title="Task Manager" footer={footer}>
      <form onSubmit={addTask} className={styles.form}>
        <SearchInput
          value={text}
          onChange={setText}
          label="New task"
          placeholder="What needs to be done?"
        />
        <Button type="submit">Add</Button>
      </form>

      <div className={styles.filters}>
        <ButtonGroup size="sm">
          {FILTERS.map((name) => (
            <Button
              key={name}
              variant={filter === name ? 'primary' : 'secondary'}
              aria-pressed={filter === name}
              onClick={() => setFilter(name)}
            >
              {name}
            </Button>
          ))}
        </ButtonGroup>
        <Button variant="secondary" size="sm" disabled={completed === 0} onClick={clearCompleted}>
          Clear completed
        </Button>
      </div>

      {visibleTasks.length === 0 ? (
        <p>No tasks to show</p>
      ) : (
        <ul className={styles.list}>
          {visibleTasks.map((task) => (
            <li key={task.id} className={styles.item}>
              <label className={styles.label}>
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => toggleTask(task.id)}
                />
                <span className={task.done ? styles.done : ''}>{task.text}</span>
              </label>
              <Button variant="danger" size="sm" onClick={() => removeTask(task.id)}>
                Delete
              </Button>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

export default TaskManager;
