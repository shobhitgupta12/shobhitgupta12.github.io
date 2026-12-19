import { useEffect, useRef } from 'react'
import { ArrowLeft } from 'lucide-react'
import { bookCategories, totalBooks } from './data/books'

const shelves = bookCategories.map((category, index) => ({
  ...category,
  startNumber: bookCategories
    .slice(0, index)
    .reduce((total, item) => total + item.books.length, 1),
}))

export default function BooksPage({ onClose }: { onClose: () => void }) {
  const backRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    backRef.current?.focus({ preventScroll: true })
  }, [])

  return (
    <div className="reading-page">
      <header className="reading-header">
        <button className="reading-logo" onClick={onClose} aria-label="Back to Shobhit Gupta’s portfolio">
          SG<span>.</span>
        </button>
        <button className="reading-back" ref={backRef} onClick={onClose}>
          <ArrowLeft size={16} aria-hidden="true" /> Back to portfolio
        </button>
      </header>

      <main className="reading-main">
        <div className="reading-hero" aria-labelledby="reading-title">
          <div>
            <p className="reading-eyebrow">Reading list</p>
            <h1 id="reading-title">Books I’ve read<span>.</span></h1>
            <p className="reading-intro">
              A running shelf of the books I’ve finished, grouped by what they taught me.
            </p>
          </div>
          <div className="reading-summary" role="group" aria-label="Reading list summary">
            <div>
              <strong>{totalBooks}</strong>
              <span>Books</span>
            </div>
            <div>
              <strong>{bookCategories.length}</strong>
              <span>Themes</span>
            </div>
          </div>
        </div>

        <div className="reading-groups">
          {shelves.map((shelf, index) => (
            <section className="reading-group" key={shelf.id} aria-labelledby={`shelf-${shelf.id}`}>
              <div className="reading-group-head">
                <div className="reading-group-title">
                  <span className="reading-group-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <h2 id={`shelf-${shelf.id}`}>{shelf.title}</h2>
                </div>
                <span className="reading-group-count">
                  {shelf.books.length} {shelf.books.length === 1 ? 'book' : 'books'}
                </span>
              </div>
              <p className="reading-group-note">{shelf.description}</p>
              <ol className="book-list">
                {shelf.books.map((book, bookIndex) => (
                  <li key={book.title}>
                    <span className="book-number" aria-hidden="true">
                      {String(shelf.startNumber + bookIndex).padStart(2, '0')}
                    </span>
                    <h3>{book.title}</h3>
                    <p>{book.author}</p>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>

        <footer className="reading-footer">
          <p>That’s {totalBooks} books and counting.</p>
          <button className="reading-back" onClick={onClose}>
            <ArrowLeft size={16} aria-hidden="true" /> Back to portfolio
          </button>
        </footer>
      </main>
    </div>
  )
}
