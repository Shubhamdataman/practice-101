import React, { useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import HeartbeatLoader from "./components/Tabb";

const App = () => {
  const [loading, setLoading] = useState(true);

  return (
    <Box sx={{ p: 2 }}>
      {loading ? <HeartbeatLoader /> : <div>Data Loaded!</div>}
      <Typography>hi shubham</Typography>
    </Box>
  );
};

export default App;
