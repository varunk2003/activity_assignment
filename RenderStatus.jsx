import React from "react";

const RenderStatus = ({ render }) => {
  return (
    <div className="status-box">
      {render()}
    </div>
  );
};

export default RenderStatus;
