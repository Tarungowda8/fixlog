import { useEffect, useState } from 'react';
import { listEntries } from '../api/entries.js';
import { errorMessage } from '../api/axios.js';
import EntryCard from '../components/EntryCard.jsx';
import TagFilter from '../components/TagFilter.jsx';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';

export default function Entries() {
  const [filters, setFilters] = useState({ q: '', tag: '', page: 1 });
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true; // ignore replies to outdated searches
    listEntries(filters)
      .then((res) => {
        if (!active) return;
        setData(res.data);
        setError('');
      })
      .catch((err) => active && setError(errorMessage(err)));
    return () => {
      active = false;
    };
  }, [filters]);

  const update = (changes) => setFilters({ ...filters, page: 1, ...changes });

  return (
    <>
      <h1>My fixes</h1>
      <input
        aria-label="Search"
        placeholder="Search title or error"
        value={filters.q}
        onChange={(e) => update({ q: e.target.value })}
      />
      <TagFilter value={filters.tag} onChange={(tag) => update({ tag })} />
      <ErrorMessage message={error} />
      {!data && !error && <Loader />}
      {data?.entries.length === 0 && <p>No entries found.</p>}
      {data?.entries.map((entry) => <EntryCard key={entry._id} entry={entry} />)}
      {data?.pages > 1 && (
        <p>
          <button disabled={filters.page === 1} onClick={() => update({ page: filters.page - 1 })}>Previous</button>
          {' '}Page {filters.page} of {data.pages}{' '}
          <button disabled={filters.page >= data.pages} onClick={() => update({ page: filters.page + 1 })}>Next</button>
        </p>
      )}
    </>
  );
}
