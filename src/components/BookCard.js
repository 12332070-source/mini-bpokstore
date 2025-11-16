import { Link } from "react-router-dom";
import "./BookCard.css";

const BookCard = ({ book }) => {
  return (
    <div className="book-card">
      <img src={book.image} alt={book.title} className="book-image" />
      <h2 className="book-title">{book.title}</h2>
      <p className="book-author">{book.author}</p>
      <p className="book-price">{book.price}</p>
      <Link to={`/books/${book.id}`} className="book-link">
        View Details
      </Link>
    </div>
  );
};

export default BookCard;
