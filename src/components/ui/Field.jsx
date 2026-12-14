import { useId } from 'react';

export default function Field({ label, error, as = 'input', children, className = '', ...props }) {
  const id = useId();
  const Tag = as;
  return (
    <div className={`field ${error ? 'invalid' : ''} ${className}`}>
      <label htmlFor={id}>{label}</label>
      <Tag id={id} aria-invalid={!!error} aria-describedby={error ? `${id}-e` : undefined} {...props}>{children}</Tag>
      {error && <small id={`${id}-e`} className="error" role="alert">{error}</small>}
    </div>
  );
}
