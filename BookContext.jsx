import React, { createContext, useState, useEffect } from "react";
import bookStore from "../flux/BookStore";

// Create Context
export const BookContext = createContext();

export const BookProvider = ({ children }) => {

  const [books, setBooks] = useState([]);

  // Load from Flux Store
  useEffect(() => {
    setBooks(bookStore.getBooks());

    const update = () => {
      setBooks([...bookStore.getBooks()]);
    };

    // Subscribe to Flux store
    bookStore.addChangeListener(update);

    // Cleanup
    return () => {
      bookStore.removeChangeListener(update);
    };
  }, []);

  return (
    <BookContext.Provider value={{ books }}>
      {children}
    </BookContext.Provider>
  );
};
