import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "./productSlice";

const ProductPage = () => {
  const dispatch = useDispatch();
  const { list, loading } = useSelector(s => s.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h2>Products</h2>

      {list.map(p => (
        <div key={p.id}>
          {p.title} - ${p.price}
        </div>
      ))}
    </div>
  );
};

export default ProductPage;
