import TaskManager from './components/TaskManager';
import PostsPage from './components/PostsPage';
import UsersSection from './components/UsersSection';
import styles from './App.module.css';

function App() {
  return (
    <>
      <header className={styles.header}>
        <h1 className={styles.title}>Post Explorer</h1>
        <span className={styles.badge}>Lab 12 — State, reusable components and API</span>
      </header>

      <main className={styles.main}>
        <TaskManager />
        <PostsPage />
        <UsersSection />
      </main>

      <footer className={styles.footer}>
        Data: JSONPlaceholder — https://jsonplaceholder.typicode.com
      </footer>
    </>
  );
}

export default App;
