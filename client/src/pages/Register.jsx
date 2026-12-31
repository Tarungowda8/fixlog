import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { errorMessage } from '../api/axios.js';
import ErrorMessage from '../components/ErrorMessage.jsx';

export default function Register() {
  const { user, register } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to="/" replace />;

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await register(form);
    } catch (err) {
      setError(errorMessage(err));
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit}>
      <h1>Sign up</h1>
      <label>Name
        <input name="name" value={form.name} onChange={change} required />
      </label>
      <label>Email
        <input type="email" name="email" value={form.email} onChange={change} required />
      </label>
      <label>Password
        <input type="password" name="password" value={form.password} onChange={change} minLength={8} required />
      </label>
      <ErrorMessage message={error} />
      <button disabled={busy}>Sign up</button>
      <p>Have an account? <Link to="/login">Log in</Link></p>
    </form>
  );
}
