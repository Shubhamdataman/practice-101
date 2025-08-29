import { Check, Close } from "@mui/icons-material";
import {
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  Paper,
  Tab,
  Tabs,
  TextField,
  Typography,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import React, { useState } from "react";
import Receipt from "./Receipt";
import C2P from "./C2P";
import C2O from "./C2O";
function TabPanel({ children, value, index }) {
  return value === index && <Box sx={{ p: 2 }}>{children}</Box>;
}

const PaymentDialog = ({ openDialog, handleClose }) => {
  const [tabValue, setTabValue] = useState(0);
  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  return (
    <Dialog
      open={openDialog}
      fullWidth
      maxWidth="md"
      sx={{ backdropFilter: "blur(4px)" }}
    >
      <DialogTitle
        sx={{
          bgcolor: " #8c8c8c",
          color: "white",
          p: 0.5,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Box>
            <IconButton
              color="inherit"
              onClick={handleClose}
              aria-label="close"
            >
              <Check sx={{ mr: 1 }} />
            </IconButton>
            <IconButton
              color="inherit"
              onClick={handleClose}
              aria-label="close"
            >
              <Close sx={{ mr: 1 }} />
            </IconButton>
          </Box>
          <Typography variant="h6">Payment</Typography>
        </Box>
      </DialogTitle>
      <DialogContent sx={{ p: 2 }}>
        <Grid container spacing={2} sx={{ mt: 0.2 }}>
          <Grid item xs={12} md={4}>
            <TextField
              label="Reg. No."
              variant="outlined"
              size="small"
              fullWidth
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField
              label="Customer Name"
              variant="outlined"
              size="small"
              fullWidth
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField
              label="Room No."
              variant="outlined"
              size="small"
              fullWidth
            />
          </Grid>
        </Grid>
        <Paper sx={{ width: "100%", mt: 1, p: 2 }}>
          <Box
            sx={{
              maxWidth: { xs: 320, sm: 500, md: 600 },
              bgcolor: "background.paper",
            }}
          >
            <Tabs
              value={tabValue}
              onChange={handleTabChange}
              variant="scrollable"
              scrollButtons="auto"
              aria-label="scrollable auto tabs example"
              sx={{
                "& .MuiTab-root": {
                  bgcolor: "#e0e0e0",
                  borderRadius: "4px 4px 0 0",
                  mr: 0.5,
                  "&.Mui-selected": { bgcolor: "white" },
                },
              }}
            >
              <Tab label="Receipt" />
              <Tab label="Credit to Customer" />
              <Tab label="Credit to Organisation" />
            </Tabs>
          </Box>

          <TabPanel value={tabValue} index={0}>
            <Receipt />
          </TabPanel>
          <TabPanel value={tabValue} index={1}>
            <C2P />
          </TabPanel>
          <TabPanel value={tabValue} index={2}>
            <C2O />
          </TabPanel>
        </Paper>
        <Grid container spacing={2} sx={{ mt: 0.5 }}>
          <Grid item xs={6} md={2}>
            <TextField size="small" fullWidth defaultValue="0" label="Amount" />
          </Grid>
          <Grid item xs={6} md={2}>
            <TextField
              size="small"
              fullWidth
              defaultValue="0"
              label="Receipt"
            />
          </Grid>
          <Grid item xs={6} md={2}>
            <TextField
              size="small"
              fullWidth
              defaultValue="0"
              label="Credited"
            />
          </Grid>
          <Grid item xs={6} md={2}>
            <TextField
              size="small"
              fullWidth
              defaultValue="0"
              label="Balance"
            />
          </Grid>
          <Grid item xs={6} md={2}>
            <TextField
              size="small"
              fullWidth
              defaultValue="2000"
              label="Collected"
            />
          </Grid>
          <Grid item xs={6} md={2}>
            <TextField
              size="small"
              fullWidth
              defaultValue="2000"
              label="Return"
            />
          </Grid>
        </Grid>
      </DialogContent>
    </Dialog>
  );
};

export default PaymentDialog;
