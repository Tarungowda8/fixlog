import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { deleteEntry, getEntry, markWorked } from '../api/entries.js';
import { errorMessage } from '../api/axios.js';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';

export default function EntryDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [entry, setEntry] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getEntry(id)
      .then((res) => setEntry(res.data.entry))
      .catch((err) => setError(errorMessage(err)));
  }, [id]);

  const worked = async () => {
    try {
      setEntry((await markWorked(id)).data.entry);
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  const remove = async () => {
    if (!window.confirm('Delete this entry?')) return;
    try {
      await deleteEntry(id);
      navigate('/entries');
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  if (!entry) return error ? <ErrorMessage message={error} /> : <Loader />;

  return (
    <>
      <h1>{entry.title}</h1>
      <h3>Error</h3>
      <pre>{entry.errorText}</pre>
      {entry.cause && (
        <>
          <h3>Cause</h3>
          <pre>{entry.cause}</pre>
        </>
      )}
      <h3>Fix</h3>
      <pre>{entry.fix}</pre>
      <p className="muted">
        {entry.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
        Worked {entry.workedCount} time(s)
      </p>
      <ErrorMessage message={error} />
      <p className="actions">
        <button onClick={worked}>This fix worked</button>
        <Link to={`/entries/${id}/edit`}>Edit</Link>
        <button className="danger" onClick={remove}>Delete</button>
      </p>
    </>
  );
}
