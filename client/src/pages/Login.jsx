import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { errorMessage } from '../api/axios.js';
import ErrorMessage from '../components/ErrorMessage.jsx';

export default function Login() {
  const { user, login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to="/" replace />;

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await login(form);
    } catch (err) {
      setError(errorMessage(err));
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit}>
      <h1>Log in</h1>
      <label>Email
        <input type="email" name="email" value={form.email} onChange={change} required />
      </label>
      <label>Password
        <input type="password" name="password" value={form.password} onChange={change} required />
      </label>
      <ErrorMessage message={error} />
      <button disabled={busy}>Log in</button>
      <p>New here? <Link to="/register">Sign up</Link></p>
    </form>
  );
}
