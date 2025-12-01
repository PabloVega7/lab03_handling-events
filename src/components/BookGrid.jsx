import { useState } from "react";
import BookCard from "./BookCard.jsx";
import AddCard from "./AddCard.jsx";
import Modal from "./Modal.jsx";
import books from "../../data/books.json";

export default function BookGrid() {
  const [booksList, setBooksList] = useState(books);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBookId, setSelectedBookId] = useState(null);

  const handleAddClick = () => {
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  const handleModalSubmit = () => {
    setIsModalOpen(false);
    // Form submission does nothing for now as per requirements
  };

  const handleRemoveBook = (bookId) => {
    setBooksList(booksList.filter((book) => (book.isbn13 ?? book.title) !== bookId));
    // If removed book was selected, clear selection
    if (selectedBookId === bookId) {
      setSelectedBookId(null);
    }
  };

  const handleBookClick = (bookId) => {
    if (selectedBookId === bookId) {
      setSelectedBookId(null);
    } else {
      setSelectedBookId(bookId);
    }
  };

  return (
    <main className="content">
      <div className="grid">
        {/* Add button = its own column in the grid */}
        <AddCard onClick={handleAddClick} />

        {/* Render list from books.json */}
        {booksList.map((book, i) => {
          const bookId = book.isbn13 ?? i;
          return (
            <BookCard
              key={bookId}
              book={book}
              isSelected={selectedBookId === bookId}
              onRemove={() => handleRemoveBook(bookId)}
              onClick={() => handleBookClick(bookId)}
            />
          );
        })}
      </div>
      <Modal isOpen={isModalOpen} onClose={handleModalClose} onSubmit={handleModalSubmit} />
    </main>
  );
}
