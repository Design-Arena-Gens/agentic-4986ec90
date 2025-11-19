import Link from "next/link";
import Image from "next/image";

const categories = [
  { slug: "daily", name: "Daily Mix", emoji: "???", color: "#6C5CE7" },
  { slug: "animals", name: "Animals", emoji: "??", color: "#00B894" },
  { slug: "food", name: "Food", emoji: "??", color: "#E17055" },
  { slug: "geography", name: "Geography", emoji: "??", color: "#0984E3" },
  { slug: "movies", name: "Movies", emoji: "??", color: "#D63031" },
  { slug: "sports", name: "Sports", emoji: "??", color: "#00CEC9" },
  { slug: "science", name: "Science", emoji: "??", color: "#6C5CE7" },
  { slug: "music", name: "Music", emoji: "??", color: "#E84393" }
];

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="hero__bg" />
        <div className="container">
          <div className="brand">
            <div className="brand__logo" aria-hidden>WS</div>
            <h1 className="brand__title">WordSearch</h1>
          </div>

          <p className="hero__subtitle">Play beautiful, modern word search puzzles. Quick to start. Fun to master.</p>

          <div className="hero__actions">
            <Link href="/puzzles/daily" className="btn btn--primary">Play Daily Puzzle</Link>
            <a href="#categories" className="btn btn--ghost">Browse Categories</a>
          </div>

          <div className="search">
            <input
              type="text"
              placeholder="Search themes e.g. 'oceans', 'planets', 'desserts'"
              className="search__input"
              aria-label="Search puzzle themes"
            />
            <button className="search__button">Search</button>
          </div>
        </div>
        <div className="grid-motif" aria-hidden>
          {Array.from({ length: 9 }).map((_, i) => (
            <span key={i} />
          ))}
        </div>
      </section>

      <section className="categories" id="categories">
        <div className="container">
          <div className="section-head">
            <h2>Popular Categories</h2>
            <Link href="/puzzles" className="link">View all</Link>
          </div>

          <div className="category-grid">
            {categories.map((c) => (
              <Link key={c.slug} href={`/puzzles/${c.slug}`} className="card" style={{
                borderColor: c.color
              }}>
                <div className="card__emoji" style={{ backgroundColor: c.color + "20" }}>{c.emoji}</div>
                <div className="card__meta">
                  <h3>{c.name}</h3>
                  <p>Play curated words in {c.name.toLowerCase()}.</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <div className="cta__box">
            <div className="cta__text">
              <h3>New puzzle, every day.</h3>
              <p>Come back daily for a fresh challenge with unique word lists and delightful layouts.</p>
            </div>
            <Link href="/puzzles/daily" className="btn btn--primary">Play now</Link>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer__inner">
          <span>? {new Date().getFullYear()} WordSearch</span>
          <nav className="footer__nav">
            <Link href="/puzzles" className="link">Puzzles</Link>
            <a className="link" href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a>
          </nav>
        </div>
      </footer>
    </main>
  );
}
