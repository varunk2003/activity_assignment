import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { addBook } from "../flux/BookActions";
import { useNavigate } from "react-router-dom";

const AddBook = () => {
  const navigate = useNavigate();

  const initialValues = {
    title: "",
    author: "",
    price: ""
  };

  const validationSchema = Yup.object({
    title: Yup.string().required("Title is required"),
    author: Yup.string().required("Author is required"),
    price: Yup.number().required("Price is required").positive("Price must be positive")
  });

  const handleSubmit = (values, { resetForm }) => {
    // Create book object
    const newBook = { 
      id: Date.now(), 
      ...values,
      description: "No description yet",
      cover: "https://via.placeholder.com/150"
    };

    addBook(newBook);  // Flux Action
    resetForm();
    navigate("/home"); // SPA navigation
  };

  return (
    <div className="fade">
      <h2>Add New Book</h2>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        <Form style={{ display: "flex", flexDirection: "column", gap: "1rem", maxWidth: "400px" }}>
          <label>Title</label>
          <Field name="title" />
          <ErrorMessage name="title" component="div" className="error" />

          <label>Author</label>
          <Field name="author" />
          <ErrorMessage name="author" component="div" className="error" />

          <label>Price</label>
          <Field name="price" type="number" />
          <ErrorMessage name="price" component="div" className="error" />

          <button type="submit">Add Book</button>
        </Form>
      </Formik>
    </div>
  );
};

export default AddBook;
