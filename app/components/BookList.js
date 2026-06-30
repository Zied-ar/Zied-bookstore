import BookCard from "./BookCard";

export default function BookList({ books }) {
  if (!books.length) {
    return (
      <p className="font-body text-center text-gray-500 py-10">
        Aucun livre trouvé.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto p-6">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}