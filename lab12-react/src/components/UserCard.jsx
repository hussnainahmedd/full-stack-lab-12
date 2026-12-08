import Avatar from './ui/Avatar';
import Button from './ui/Button';
import Card from './ui/Card';
import styles from './UserCard.module.css';

function UserCard({ user, isFavorite, onToggleFavorite, onSelect }) {
  // Nested properties: company and address are OBJECTS inside the user object
  const { name, email, company, address } = user;

  const footer = (
    <>
      <Button size="sm" onClick={() => onSelect(user)}>
        View details
      </Button>
      <Button
        size="sm"
        variant={isFavorite ? 'secondary' : 'ghost'}
        aria-pressed={isFavorite}
        onClick={() => onToggleFavorite(user.id)}
      >
        {isFavorite ? 'Favorited' : 'Add to favorites'}
      </Button>
    </>
  );

  return (
    <Card highlighted={isFavorite} footer={footer}>
      <div className={styles.row}>
        <Avatar name={name} />
        <div>
          <h2 className={styles.name}>{name}</h2>
          <p className={styles.meta}>{email}</p>
        </div>
      </div>
      {/* Optional chaining (?.) prevents a crash if company or address is missing */}
      <p className={styles.meta}>
        {company?.name ?? 'No company'} &bull; {address?.city ?? 'Unknown city'}
      </p>
    </Card>
  );
}

export default UserCard;
