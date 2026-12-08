import { Children, cloneElement, isValidElement } from 'react';
import styles from './ButtonGroup.module.css';

/**
 * Gives every child Button the same size (and, when given, the same
 * variant) using Children.map + cloneElement. A child keeps its own
 * props when the group does not pass that prop.
 */
function ButtonGroup({ children, size = 'md', variant, className = '' }) {
  const extra = { size };
  if (variant) extra.variant = variant;

  return (
    <div className={`${styles.group} ${className}`}>
      {Children.map(children, (child) =>
        isValidElement(child) ? cloneElement(child, extra) : child,
      )}
    </div>
  );
}

export default ButtonGroup;
