import { useState } from 'react';
import { errorMessage } from '../api/axios.js';
import ErrorMessage from './ErrorMessage.jsx';

export default function EntryForm({ initial = {}, onSubmit, submitLabel }) {
  const [form, setForm] = useState({
    title: initial.title || '',
    errorText: initial.errorText || '',
    cause: initial.cause || '',
    fix: initial.fix || '',
    tags: (initial.tags || []).join(', '),
  });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      const tags = form.tags.split(',').map((t) => t.trim()).filter(Boolean);
      await onSubmit({ ...form, tags });
    } catch (err) {
      setError(errorMessage(err));
      setSaving(false);
    }
  };

  return (
    <form onSubmit={submit}>
      <label>Title
        <input name="title" value={form.title} onChange={change} maxLength={120} required />
      </label>
      <label>Error message
        <textarea name="errorText" value={form.errorText} onChange={change} rows={6} maxLength={5000} required />
      </label>
      <label>Cause (optional)
        <textarea name="cause" value={form.cause} onChange={change} rows={2} maxLength={2000} />
      </label>
      <label>Fix
        <textarea name="fix" value={form.fix} onChange={change} rows={4} maxLength={5000} required />
      </label>
      <label>Tags (comma separated, up to 5)
        <input name="tags" value={form.tags} onChange={change} />
      </label>
      <ErrorMessage message={error} />
      <button disabled={saving}>{saving ? 'Saving…' : submitLabel}</button>
    </form>
  );
}
