import React, { useState } from "react";
import { Box, useMediaQuery } from "@mui/material";
import LoadingIndicator from "./LoadingIndicator";
import NoDataMessage from "./NoDataMessage";
import CheckOutTable from "./CheckOutTable";
import MobileCards from "./MobileCards";
const SlipDataGrid = () => {
  const [details, setDetails] = useState([
    {
      id: 1,
      name: "John Doe",
      mobile: "9876543210",
      purpose: "Meeting",
      checkIn: "10:30 AM",
    },
    {
      id: 2,
      name: "Alice Johnson",
      mobile: "8765432109",
      purpose: "Delivery",
      checkIn: "11:00 AM",
    },
    {
      id: 3,
      name: "Michael Smith",
      mobile: "7654321098",
      purpose: "Interview",
      checkIn: "12:15 PM",
    },
    {
      id: 4,
      name: "Emma Williams",
      mobile: "6543210987",
      purpose: "Maintenance",
      checkIn: "01:45 PM",
    },
    {
      id: 5,
      name: "Sophia Brown",
      mobile: "5432109876",
      purpose: "Consultation",
      checkIn: "03:20 PM",
    },
    {
      id: 6,
      name: " Brown",
      mobile: "5432109876",
      purpose: "Consultation",
      checkIn: "03:20 PM",
    },
  ]);
  const [loading, setLoading] = useState(false);

  const isMobile = useMediaQuery("(max-width:1100px)");

  return (
    <Box
      sx={{
        mt: 2,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
      }}
    >
      {loading ? (
        <LoadingIndicator />
      ) : details.length === 0 ? (
        <NoDataMessage />
      ) : isMobile ? (
        <MobileCards details={details} />
      ) : (
        <CheckOutTable details={details} />
      )}
    </Box>
  );
};

export default SlipDataGrid;
