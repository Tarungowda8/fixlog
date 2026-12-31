import { Link } from 'react-router-dom';
import EntryCard from './EntryCard.jsx';

export default function MatchList({ matches, errorText }) {
  if (matches.length === 0) {
    return (
      <p>
        No similar fix yet.{' '}
        <Link to="/entries/new" state={{ errorText }}>Save this error</Link> once you solve it.
      </p>
    );
  }

  return matches.map(({ entry, score }) => (
    <EntryCard key={entry._id} entry={entry} score={score} />
  ));
}
