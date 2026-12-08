import styles from './Card.module.css';

/**
 * Reusable container.
 *  - title:       optional heading
 *  - footer:      optional JSX placed in the footer area (a "slot")
 *  - highlighted: adds an accent border
 *  - children:    the main content
 */
function Card({ title, footer, highlighted = false, children }) {
  return (
    <section className={`${styles.card} ${highlighted ? styles.highlighted : ''}`}>
      {title && <h3 className={styles.title}>{title}</h3>}
      <div className={styles.body}>{children}</div>
      {footer && <div className={styles.footer}>{footer}</div>}
    </section>
  );
}

export default Card;
