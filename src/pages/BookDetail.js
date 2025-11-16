import React from "react";
import { useParams } from "react-router-dom";
import books from "../data/books";
import "./BookDetail.css";

const BookDetail = () => {
  const { id } = useParams();
  const book = books.find(b => b.id === parseInt(id));

  if (!book) return <p className="not-found">Book not found!</p>;

  return (
    <div className="book-detail-container">
      <div className="book-detail-card">
        <img src={book.image} alt={book.title} className="book-detail-image" />
        <h1 className="book-detail-title">{book.title}</h1>
        <p className="book-detail-author">Author: {book.author}</p>
        <p className="book-detail-description">{book.description}</p>
        <p className="book-detail-price">{book.price}</p>
        <button className="book-detail-button">Add to Cart</button>
      </div>
    </div>
  );
};

export default BookDetail;
