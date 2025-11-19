import Link from "next/link";

const all = [
  "daily","animals","food","geography","movies","sports","science","music"
];

export default function PuzzlesIndex() {
  return (
    <main className="container" style={{ padding: 24 }}>
      <Link href="/" className="link">? Back</Link>
      <h1 style={{ marginTop: 8, marginBottom: 16, fontSize: 28 }}>All Categories</h1>
      <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0,1fr))', gap: 10, listStyle: 'none', padding: 0 }}>
        {all.map(c => (
          <li key={c}>
            <Link className="card" href={`/puzzles/${c}`}>
              <div className="card__meta">
                <h3 style={{ margin: 0 }}>{c[0].toUpperCase()+c.slice(1)}</h3>
                <p style={{ margin: 0, color: '#94a3b8' }}>Start the {c} word search</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
