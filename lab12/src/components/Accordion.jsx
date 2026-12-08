import { Children, useState } from 'react';
import styles from './Accordion.module.css';

/**
 * <AccordionItem> does nothing by itself. It is only a container that
 * carries a "title" prop. The <Accordion> parent READS that prop from
 * each child (child.props.title) to build the header buttons.
 */
export function AccordionItem({ children }) {
  return <>{children}</>;
}

function Accordion({ children }) {
  // Children.toArray() turns the children into a real array and adds keys
  const items = Children.toArray(children);
  const [openIndex, setOpenIndex] = useState(null); // null = nothing open

  // Guard: if the list shrank (a post was deleted), a stored index may no
  // longer exist. Never open an item that is not there.
  const safeOpenIndex = openIndex !== null && openIndex < items.length ? openIndex : null;

  return (
    <div className={styles.accordion}>
      {items.map((item, index) => (
        <div key={item.key} className={styles.item}>
          <button
            type="button"
            aria-expanded={index === safeOpenIndex}
            className={`${styles.header} ${index === safeOpenIndex ? styles.open : ''}`}
            onClick={() => setOpenIndex(index === safeOpenIndex ? null : index)}
          >
            <span className={styles.title}>{item.props.title}</span>
            <span className={styles.chevron}>{index === safeOpenIndex ? '▲' : '▼'}</span>
          </button>
          {/* Only the open item is rendered, so its data is only fetched when opened */}
          {index === safeOpenIndex && <div className={styles.panel}>{item}</div>}
        </div>
      ))}
    </div>
  );
}

export default Accordion;
