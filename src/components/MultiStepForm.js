import React, { useContext, useState } from "react";
import "react-toastify/dist/ReactToastify.css";

import {
  Box,
  Button,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  TextField,
  Typography,
  useMediaQuery,
  Grid,
  FormControl,
  Select,
  MenuItem,
  IconButton,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { toast } from "react-toastify";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Add, Delete, Done, Save } from "@mui/icons-material";

const MultiStepForm = () => {
  const isMobile = useMediaQuery("(max-width:600px)");
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    department: "",
    position: "",
    taskName: "",
    assignedBy: "",
    startDate: "",
    deadline: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async () => {
    try {
      await axios.post(
        "http://192.168.191.150:4000/api/v1/createUser",
        formData
      );
      toast.success("Employee and task details submitted successfully!");
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        department: "",
        position: "",
        taskName: "",
        assignedBy: "",
        startDate: "",
        deadline: "",
      });
      navigate("/");
      setActiveStep(0);
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error("Failed to submit employee and task details.");
    }
  };

  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Box>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField
                  size="small"
                  label="First Name"
                  fullWidth
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  size="small"
                  label="Last Name"
                  fullWidth
                  variant="outlined"
                />
              </Grid>
            </Grid>
            <Box mt={2} display="flex" justifyContent="flex-end" gap={1}>
              <IconButton color="primary" aria-label="save">
                <Add />
              </IconButton>
              <IconButton color="error" aria-label="delete">
                <Done />
              </IconButton>
              <IconButton color="error" aria-label="delete">
                <Delete />
              </IconButton>
            </Box>
          </Box>
        );
      case 1:
        return (
          <Box>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField
                  size="small"
                  label="First Name"
                  fullWidth
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  size="small"
                  label="Last Name"
                  fullWidth
                  variant="outlined"
                />
              </Grid>
            </Grid>
            <Box mt={2} display="flex" justifyContent="flex-end" gap={1}>
              <IconButton color="primary" aria-label="save">
                <Add />
              </IconButton>
              <IconButton color="error" aria-label="delete">
                <Done />
              </IconButton>
              <IconButton color="error" aria-label="delete">
                <Delete />
              </IconButton>
            </Box>
          </Box>
        );
      case 2:
        return (
          <Box>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField
                  size="small"
                  label="First Name"
                  fullWidth
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  size="small"
                  label="Last Name"
                  fullWidth
                  variant="outlined"
                />
              </Grid>
            </Grid>
            <Box mt={2} display="flex" justifyContent="flex-end" gap={1}>
              <IconButton color="primary" aria-label="save">
                <Add />
              </IconButton>
              <IconButton color="error" aria-label="delete">
                <Done />
              </IconButton>
              <IconButton color="error" aria-label="delete">
                <Delete />
              </IconButton>
            </Box>
          </Box>
        );

      default:
        return <Typography>Error: Unknown step</Typography>;
    }
  };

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
          <TextField
            variant="outlined"
            size="small"
            fullWidth
            label="Receipt Type"
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <TextField
            variant="outlined"
            size="small"
            fullWidth
            label="Receipt No."
          />
        </Grid>
      </Grid>
      <Accordion
        expanded={activeStep === 0}
        onChange={() => setActiveStep((prev) => (prev === 0 ? -1 : 0))}
      >
        <AccordionSummary
          className="dm-accordion-container"
          expandIcon={<ExpandMoreIcon />}
        >
          <Typography sx={{ fontWeight: "bold" }}>Cash</Typography>
          <Typography sx={{ fontWeight: "bold" }}>2000/-</Typography>
        </AccordionSummary>
        <AccordionDetails>{renderStepContent(0)}</AccordionDetails>
      </Accordion>
      <Accordion
        expanded={activeStep === 1}
        onChange={() => setActiveStep((prev) => (prev === 1 ? -1 : 1))}
      >
        <AccordionSummary
          className="dm-accordion-container"
          expandIcon={<ExpandMoreIcon />}
        >
          <Typography sx={{ fontWeight: "bold" }}>Card</Typography>
          <Typography sx={{ fontWeight: "bold" }}>1000/-</Typography>
        </AccordionSummary>
        <AccordionDetails>{renderStepContent(1)}</AccordionDetails>
      </Accordion>
      <Accordion
        expanded={activeStep === 2}
        onChange={() => setActiveStep((prev) => (prev === 2 ? -1 : 2))}
      >
        <AccordionSummary
          className="dm-accordion-container"
          expandIcon={<ExpandMoreIcon />}
        >
          <Typography sx={{ fontWeight: "bold" }}>Credit card</Typography>
          <Typography sx={{ fontWeight: "bold" }}>500/-</Typography>
        </AccordionSummary>
        <AccordionDetails>{renderStepContent(2)}</AccordionDetails>
      </Accordion>
      {/* 
      <Box sx={{ mt: 2, display: "flex", justifyContent: "space-between" }}>
        {activeStep > 0 && (
          <Button onClick={() => setActiveStep((prev) => prev - 1)}>
            Back
          </Button>
        )}
        {activeStep === 3 ? (
          <Button variant="contained" color="primary" onClick={handleSubmit}>
            Submit
          </Button>
        ) : (
          <Button
            variant="contained"
            color="primary"
            onClick={() => setActiveStep((prev) => prev + 1)}
          >
            Next
          </Button>
        )}
      </Box> */}
    </Box>
  );
};

export default MultiStepForm;
