import { useLocation, useNavigate } from 'react-router-dom';
import { createEntry } from '../api/entries.js';
import EntryForm from '../components/EntryForm.jsx';

export default function EntryNew() {
  const navigate = useNavigate();
  const { state } = useLocation(); // error text passed from the check page

  const save = async (data) => {
    const res = await createEntry(data);
    navigate(`/entries/${res.data.entry._id}`);
  };

  return (
    <>
      <h1>Add a fix</h1>
      <EntryForm initial={state || {}} onSubmit={save} submitLabel="Save fix" />
    </>
  );
}
