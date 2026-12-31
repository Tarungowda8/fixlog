export default function TagFilter({ value, onChange }) {
  return (
    <input
      aria-label="Filter by tag"
      placeholder="Filter by tag, e.g. react"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
