import React from 'react';
import BookCard from '../components/BookCard';
import books from '../data/books';
import './Books.css';

function Books() {
  return (
    <div className="books-container">
      <h1 className="books-title">Our Collection</h1>
      <div className="books-grid">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
}

export default Books;
