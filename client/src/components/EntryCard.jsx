import { Link } from 'react-router-dom';

export default function EntryCard({ entry, score }) {
  return (
    <article className="card">
      <h3>
        <Link to={`/entries/${entry._id}`}>{entry.title}</Link>
        {score !== undefined && <span className="score">{score}% match</span>}
      </h3>
      <p className="clip">{entry.errorText}</p>
      <p className="muted">
        {entry.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
        Worked {entry.workedCount} time(s)
      </p>
    </article>
  );
}
