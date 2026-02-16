export default function SearchBox({ value, onChange }) {
  return (
    <input
      className="search-box"
      type="text"
      placeholder="🔍 Search by name or email..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}