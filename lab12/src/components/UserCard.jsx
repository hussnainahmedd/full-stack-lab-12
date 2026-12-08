import Card from './ui/Card';
import styles from './UserCard.module.css';

// Receives the WHOLE user object as one prop and reads its nested
// properties. Optional chaining (?.) and ?? fallbacks protect every
// nested value, so a user without address or company still renders.
function UserCard({ user }) {
  const { name, email, address, company } = user;

  return (
    <Card title={name ?? 'Unknown user'}>
      <p className={styles.meta}>{email ?? 'No email'}</p>
      <p className={styles.meta}>City: {address?.city ?? 'Unknown city'}</p>
      <p className={styles.meta}>Company: {company?.name ?? 'No company'}</p>
      <p className={styles.meta}>
        Coordinates: {address?.geo?.lat ?? 'Unknown'}, {address?.geo?.lng ?? 'Unknown'}
      </p>
    </Card>
  );
}

export default UserCard;
