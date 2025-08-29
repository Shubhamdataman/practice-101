import React from "react";
import { useLocation } from "react-router-dom";

const Home = () => {
  const location = useLocation();
  const { id, date } = location.state || {};
  return (
    <div>
      <h1>
        {id}-{date}
      </h1>
    </div>
  );
};

export default Home;
