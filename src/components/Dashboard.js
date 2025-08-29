import React from "react";
import { useLanguage } from "../LanguageContext";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import {
  Box,
  Typography,
  Button,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
} from "@mui/material";

const Dashboard = () => {
  const { language, changeLanguage } = useLanguage();
  const { t } = useTranslation();

  return (
    <Box sx={{ padding: 4, textAlign: "center" }}>
      <Typography variant="h4" mb={3}>
        {t("dashboard.title")}
      </Typography>

      <FormControl
        sx={{
          minWidth: 200,
          mb: 3,
          marginLeft: "auto",
          backgroundColor: "rgba(255,255,255,0.6)",
        }}
      >
        <InputLabel id="language-label">Select Language</InputLabel>
        <Select
          labelId="language-label"
          value={language}
          label="Select Language"
          onChange={(e) => changeLanguage(e.target.value)}
        >
          <MenuItem value="en">
            <img
              src="https://flagcdn.com/w40/us.png"
              alt="English"
              width="20"
              style={{ marginRight: 10 }}
            />
            English
          </MenuItem>
          <MenuItem value="hi">
            <img
              src="https://flagcdn.com/w40/in.png"
              alt="Hindi"
              width="20"
              style={{ marginRight: 10 }}
            />
            हिन्दी
          </MenuItem>
        </Select>
      </FormControl>
      <Box>
        <Button
          variant="contained"
          component={Link}
          to="/user-form"
          sx={{ mr: 2 }}
        >
          {t("form.userFormTitle")}
        </Button>
        <Button variant="outlined" component={Link} to="/contact-form">
          {t("form.contactFormTitle")}
        </Button>
      </Box>
    </Box>
  );
};

export default Dashboard;
