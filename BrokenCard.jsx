import React from "react";

const BrokenCard = () => {
  throw new Error("Component crashed!");
  return <div>Broken</div>;
};

export default BrokenCard;
