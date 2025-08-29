import React from "react";
import { useTranslation } from "react-i18next";
import { Box, TextField, Button, Typography } from "@mui/material";

const ContactForm = () => {
  const { t } = useTranslation();

  return (
    <Box sx={{ padding: 4, maxWidth: 500, margin: "0 auto" }}>
      <Typography variant="h5" mb={3}>
        {t("form.contactFormTitle")}
      </Typography>

      <TextField fullWidth label={t("form.phone")} sx={{ mb: 2 }} />
      <TextField
        fullWidth
        label={t("form.message")}
        multiline
        rows={4}
        sx={{ mb: 2 }}
      />

      <Button variant="contained" color="primary">
        {t("form.submit")}
      </Button>
    </Box>
  );
};

export default ContactForm;
