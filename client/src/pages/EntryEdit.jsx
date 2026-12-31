import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getEntry, updateEntry } from '../api/entries.js';
import { errorMessage } from '../api/axios.js';
import EntryForm from '../components/EntryForm.jsx';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';

export default function EntryEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [entry, setEntry] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getEntry(id)
      .then((res) => setEntry(res.data.entry))
      .catch((err) => setError(errorMessage(err)));
  }, [id]);

  const save = async (data) => {
    await updateEntry(id, data);
    navigate(`/entries/${id}`);
  };

  if (!entry) return error ? <ErrorMessage message={error} /> : <Loader />;

  return (
    <>
      <h1>Edit fix</h1>
      <EntryForm initial={entry} onSubmit={save} submitLabel="Update" />
    </>
  );
}
