import { API_URL } from '../config';
import { useFetch } from '../hooks/useFetch';
import ErrorMessage from './ui/ErrorMessage';
import Spinner from './ui/Spinner';
import UserCard from './UserCard';
import styles from './UsersSection.module.css';

// A hard-coded user with NO address and NO company. It proves the
// UserCard is safe: it must show the fallback texts and must not crash.
const DEMO_USER = { id: 'demo', name: 'Demo User', email: 'demo@example.com' };

function UsersSection() {
  const { data: users, loading, error, refetch } = useFetch(`${API_URL}/users`);

  if (loading) {
    return (
      <section className={styles.section}>
        <h2>Users</h2>
        <Spinner label="Loading users..." />
      </section>
    );
  }
  if (error) {
    return (
      <section className={styles.section}>
        <h2>Users</h2>
        <ErrorMessage message={error} onRetry={refetch} />
      </section>
    );
  }

  return (
    <section className={styles.section}>
      <h2>Users</h2>
      <p className={styles.count}>
        {users.length} users from the API, plus one hard-coded user without an address
      </p>
      <div className={styles.grid}>
        {users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
        <UserCard key={DEMO_USER.id} user={DEMO_USER} />
      </div>
    </section>
  );
}

export default UsersSection;
