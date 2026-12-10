import { Link } from 'react-router-dom';

export default function Button({ to, variant = 'outline', className = '', children, ...props }) {
  const classes = [
    'inline-flex min-h-11 items-center justify-center gap-2 border px-4 py-2 text-sm font-semibold',
    'transition-colors motion-reduce:transition-none',
    variant === 'solid' ? 'button-solid' : 'button-outline',
    className,
  ].join(' ');

  if (to) return <Link to={to} className={classes} {...props}>{children}</Link>;
  return <button type="button" className={classes} {...props}>{children}</button>;
}
