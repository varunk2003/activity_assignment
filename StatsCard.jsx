import React from "react";

// React.memo = Functional Pure Component
const StatsCard = React.memo(({ title, value, lastUpdated }) => {

  console.log("Render:", title);

  return (
    <div className="box">
      <h4>{title}</h4>
      <h2>{value}</h2>
      <small>{lastUpdated}</small>
    </div>
  );
});

export default StatsCard;
