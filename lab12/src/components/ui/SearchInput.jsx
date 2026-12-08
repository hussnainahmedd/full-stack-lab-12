import styles from './SearchInput.module.css';

/**
 * A CONTROLLED input: the parent owns the value (state) and passes it down.
 * It has no state of its own. Whenever the user types, onChange gives the
 * parent the new text.
 */
function SearchInput({ value, onChange, label = 'Search', placeholder = 'Type to search...' }) {
  return (
    <label className={styles.field}>
      <span className={styles.label}>{label}</span>
      <input
        className={styles.input}
        type="search"
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

export default SearchInput;
