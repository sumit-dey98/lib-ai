import Link from "next/link";
import Image from "next/image";

interface BookCardProps {
  title?: string,
  author?: string,
  slug?: string,
  coverURL?: string,
  coverColor?: string
}

const BookCard = ({title, author, slug, coverURL, coverColor}: BookCardProps) => {
  return (
    <Link href={`/books/${slug ?? ""}`} className="group block">
      <article className="book-card">
        <div className="book-card-cover-wrapper">
          {coverURL ? (
            <div className="relative" style={{ backgroundColor: coverColor ?? "var(--bg-card)" }}>
              <Image
                src={coverURL}
                alt={title ? `${title} cover` : "Book cover"}
                width={220}
                height={330}
                className="book-card-cover"
              />
            </div>
          ) : (
            <div className="book-card-cover-empty" style={{ backgroundColor: coverColor ?? "var(--bg-secondary)" }}>
              {title}
            </div>
          )}
          <div className="book-card-overlay group-hover:opacity-100">
            <p className="book-card-overlay-text">
              {title}
            </p>
          </div>
        </div>

        <div className="book-card-meta">
          <h3 className="book-card-title" title={title}>
            {title}
          </h3>
          <p className="book-card-author" title={author}>
            {author}
          </p>
        </div>
      </article>
    </Link>
  )
}
export default BookCard
