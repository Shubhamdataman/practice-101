import { Box, Grid, TextField, useMediaQuery } from "@mui/material";
import React from "react";

const C2P = () => {
  const isMobile = useMediaQuery("(max-width:600px)");
  return (
    <Box
      sx={{
        width: isMobile ? "95%" : "85%",
        margin: "auto",
        // mt: 1,
        // padding: isMobile ? 2 : 5,
      }}
    >
      <Grid container spacing={2} sx={{ mb: 1 }}>
        <Grid item xs={12} md={6}>
          <TextField variant="outlined" size="small" fullWidth label="Amount" />
        </Grid>
        <Grid item xs={12} md={6}>
          <TextField
            variant="outlined"
            size="small"
            fullWidth
            label="Authorized By"
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <TextField variant="outlined" size="small" fullWidth label="Remark" />
        </Grid>
      </Grid>
    </Box>
  );
};

export default C2P;
