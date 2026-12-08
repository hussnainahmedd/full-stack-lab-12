import { useState } from 'react';
import UserDetails from './components/UserDetails';
import UserList from './components/UserList';
import styles from './App.module.css';

function App() {
  // State lives in App because TWO branches need it (the list and the details screen)
  const [selectedUser, setSelectedUser] = useState(null); // null = show the list
  const [favorites, setFavorites] = useState([]); // array of user ids

  const toggleFavorite = (userId) => {
    setFavorites((current) =>
      current.includes(userId)
        ? current.filter((id) => id !== userId) // remove: filter creates a new array
        : [...current, userId], // add: spread creates a new array
    );
  };

  return (
    <>
      <header className={styles.header}>
        <h1 className={styles.title}>User Directory</h1>
        <span className={styles.badge}>{favorites.length} favorite(s)</span>
      </header>

      <main className={styles.main}>
        {selectedUser ? (
          <UserDetails
            user={selectedUser}
            isFavorite={favorites.includes(selectedUser.id)}
            onToggleFavorite={toggleFavorite}
            onBack={() => setSelectedUser(null)}
          />
        ) : (
          <UserList favorites={favorites} onToggleFavorite={toggleFavorite} onSelect={setSelectedUser} />
        )}
      </main>
    </>
  );
}

export default App;
