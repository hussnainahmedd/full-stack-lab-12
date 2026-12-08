import styles from './Button.module.css';

/**
 * Reusable button.
 *  - variant: 'primary' | 'secondary' | 'danger'
 *  - size:    'sm' | 'md'
 *  - ...rest: any other prop (onClick, disabled, aria-*, ...) goes straight to <button>
 */
function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...rest
}) {
  const classes = [styles.button, styles[variant], styles[size], className]
    .filter(Boolean)
    .join(' ');

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}

export default Button;
