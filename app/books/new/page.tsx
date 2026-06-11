import UploadBookForm from "@/components/forms/UploadBookForm";

const NewBookPage = () => {
  return (
    <main className="min-h-screen bg-(--bg-primary)">
      <section className="wrapper pt-28 pb-14">
        <div className="new-book-wrapper">
          <header className="mb-7">
            <h1 className="font-serif text-[34px] font-semibold tracking-[-0.03em] text-(--text-primary) sm:text-[40px]">
              Add a New Book
            </h1>
            <p className="mt-3 text-sm leading-6 text-(--text-secondary)">
              Upload a PDF to generate your interactive interview
            </p>
          </header>

          <UploadBookForm />
        </div>
      </section>
    </main>
  );
};

export default NewBookPage;
