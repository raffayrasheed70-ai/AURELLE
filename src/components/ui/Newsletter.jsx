import { useState } from 'react';
import { Check } from 'lucide-react';
import { subscribe } from '../../services/api';
import { isEmail } from '../../services/dates';
import Field from './Field';

export default function Newsletter({ compact = false }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState('idle');
  const submit = async (e) => {
    e.preventDefault();
    if (!isEmail(email)) return setError('Enter a valid email address, such as name@example.com.');
    setError(''); setStatus('sending');
    await subscribe(email);
    setStatus('done');
  };
  if (status === 'done') return <p className="success-line" role="status"><Check size={18} /> You are on the list. (Demo: no email is sent.)</p>;
  return (
    <form className={`newsletter ${compact ? 'compact' : ''}`} onSubmit={submit} noValidate>
      <Field label="Email address" type="email" value={email} error={error} autoComplete="email" onChange={(e) => setEmail(e.target.value)} />
      <button className="btn btn-gold" type="submit" disabled={status === 'sending'}><span>{status === 'sending' ? 'Subscribing…' : 'Subscribe'}</span></button>
    </form>
  );
}
