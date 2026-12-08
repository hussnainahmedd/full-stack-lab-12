import styles from './Button.module.css';

/**
 * Reusable button.
 *  - variant: 'primary' | 'secondary' | 'danger' | 'ghost'
 *  - size:    'sm' | 'md' | 'lg'
 *  - ...rest: any other prop (onClick, disabled, aria-label, ...) goes straight to <button>
 */
function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  type = 'button',
  ...rest
}) {
  const classes = [styles.button, styles[variant], styles[size], fullWidth && styles.full, className]
    .filter(Boolean)
    .join(' ');

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}

export default Button;
