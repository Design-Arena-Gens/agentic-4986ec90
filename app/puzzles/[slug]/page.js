import Link from "next/link";

export default function PuzzlePlaceholder({ params }) {
  const { slug } = params;
  return (
    <main className="container" style={{ padding: 24 }}>
      <Link href="/" className="link">? Back</Link>
      <h1 style={{ marginTop: 8, marginBottom: 8, fontSize: 28 }}>Category: {slug}</h1>
      <p style={{ color: "#94a3b8" }}>
        This is a placeholder page for the "{slug}" word search. The homepage is live and ready; puzzle gameplay will be added next.
      </p>
    </main>
  );
}
