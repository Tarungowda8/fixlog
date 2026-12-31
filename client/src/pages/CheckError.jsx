import { useState } from 'react';
import { matchEntries } from '../api/entries.js';
import { errorMessage } from '../api/axios.js';
import MatchList from '../components/MatchList.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';

export default function CheckError() {
  const [errorText, setErrorText] = useState('');
  const [matches, setMatches] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const res = await matchEntries(errorText);
      setMatches(res.data.matches);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <h1>Solve it once</h1>
      <form onSubmit={submit}>
        <label>Paste your error
          <textarea
            rows={7}
            maxLength={5000}
            required
            value={errorText}
            onChange={(e) => {
              setErrorText(e.target.value);
              setMatches(null);
            }}
          />
        </label>
        <button disabled={busy}>{busy ? 'Searching…' : 'Find fixes'}</button>
      </form>
      <ErrorMessage message={error} />
      {matches && <MatchList matches={matches} errorText={errorText} />}
    </>
  );
}
