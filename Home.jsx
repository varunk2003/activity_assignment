import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import withLoading from "../hoc/withLoading";
import bookStore from "../flux/BookStore";

const Home = ({ isLoading, setLoading }) => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    setLoading(true);
    setBooks(bookStore.getBooks()); // Load initial books
    bookStore.addChangeListener(updateBooks);
    setLoading(false);

    return () => bookStore.removeChangeListener(updateBooks);
  }, []);

  const updateBooks = () => {
    setBooks([...bookStore.getBooks()]);
  };

  return (
    <div className="fade">
      <h1>BookVerse</h1>
      <Link to="/add-book">Add New Book</Link>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
        {books.map(book => (
          <div key={book.id} style={{ border: "1px solid #ccc", padding: "1rem" }}>
            <img src={book.cover} alt={book.title} width="100" />
            <h3>{book.title}</h3>
            <p>{book.author}</p>
            <Link to={`/book/${book.id}`}>View Details</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default withLoading(Home);
