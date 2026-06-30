import BookDetailsCard from "../../components/BookDetailsCard";
import { books } from "../../../data/books";

export default async function BookDetailPage({ params }) {
  const { id } = await params;
  const book = books.find((b) => b.id === Number(id));

  if (!book) {
    return (
      <div className="py-10 text-center">
        <p className="font-body text-xl">Livre introuvable.</p>
      </div>
    );
  }

  return (
    <div className="py-10 px-6">
      <BookDetailsCard book={book} />
    </div>
  );
}