import React, { useState } from "react";

const withLoading = (WrappedComponent) => {
  return () => {
    const [isLoading, setLoading] = useState(false);

    return (
      <>
        {isLoading && <div className="spinner">Loading...</div>}
        <WrappedComponent isLoading={isLoading} setLoading={setLoading} />
      </>
    );
  };
};

export default withLoading;
