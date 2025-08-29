import React from "react";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (

    <AppBar position="fixed" color="primary">
      <Toolbar>
    
        <Typography
          variant="h6"
          component="div"
          sx={{ flexGrow: 1, fontWeight: "bold" }}
        >
          My Todo App
        </Typography>

    
        <Box>
          <Button color="inherit" component={Link} to="/">
            Home
          </Button>
          
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
