import styles from './Card.module.css';

/**
 * Reusable container.
 *  - title:    optional heading
 *  - footer:   optional JSX placed in the footer area (a "slot")
 *  - children: the main content
 */
function Card({ title, footer, children }) {
  return (
    <section className={styles.card}>
      {title && <h3 className={styles.title}>{title}</h3>}
      <div className={styles.body}>{children}</div>
      {footer && <div className={styles.footer}>{footer}</div>}
    </section>
  );
}

export default Card;
