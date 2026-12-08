import { PAKISTANI_USERS } from '../data/pakistaniUsers';
import UserCard from './UserCard';
import styles from './UsersSection.module.css';

// A hard-coded user with NO address and NO company. It proves the
// UserCard is safe: it must show the fallback texts and must not crash.
const DEMO_USER = { id: 'demo', name: 'Demo User', email: 'demo@example.com' };

// The users shown here are Pakistani users kept in the app (src/data/).
// The posts on this page still come from the JSONPlaceholder API.
function UsersSection() {
  return (
    <section className={styles.section}>
      <h2>Users</h2>
      <p className={styles.count}>
        {PAKISTANI_USERS.length} Pakistani users, plus one hard-coded user without an address
      </p>
      <div className={styles.grid}>
        {PAKISTANI_USERS.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
        <UserCard key={DEMO_USER.id} user={DEMO_USER} />
      </div>
    </section>
  );
}

export default UsersSection;
