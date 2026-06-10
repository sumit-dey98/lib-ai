import HeroSection from "@/components/home/HeroSection";
import {sampleBooks} from "@/lib/constants";
import BookCard from "@/components/home/BookCard";

const Page = () => {
  return (
    <main className="min-h-screen bg-(--bg-primary)">
      <HeroSection/>

      <section className="wrapper pb-20 pt-10 sm:pt-12 lg:pt-16">
        <div className="mb-8 sm:mb-10">
          <h2
            className="font-serif text-[2rem] font-semibold tracking-[-0.03em] text-(--text-primary) sm:text-[2.5rem] lg:text-[2.85rem]">
            Recent Books
          </h2>
        </div>

        <div className="library-books-grid gap-y-10 md:gap-y-12 xl:gap-x-12">
          {sampleBooks.map((book) => (
            <BookCard
              key={book._id}
              title={book.title}
              author={book.author}
              slug={book.slug}
              coverURL={book.coverURL}
              coverColor={book.coverColor}
            />
          ))}
        </div>
      </section>
    </main>
  );
};

export default Page;
