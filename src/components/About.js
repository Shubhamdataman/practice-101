import React, { useState, useEffect } from 'react';
import { Box, Typography, Divider, Button, Skeleton } from '@mui/material';

const GatePass = () => {
  const [isLoading, setIsLoading] = useState(true);

  const visitorData = {
    name: "Mr. John Doe",
    departure: "Luxembourg",
    arrivalDate: "03 July 2022",
    validFrom: "03 July 2022",
    validUntil: "06 July 2022",
    submittedAt: "01 June 2022",
    passID: "32546d44b48d3a4g3hac2a8",
    status: "No Quarantine with Vaccine",
  };

  useEffect(() => {
    // Simulate QR code loading delay
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Box
      sx={{
        maxWidth: 600,
        mx: 'auto',
        p: 4,
        boxShadow: 3,
        borderRadius: 2,
        backgroundColor: '#fff',
      }}
    >
      {/* Header */}
      <Typography variant="h4" align="center" fontWeight="bold">
        THAILAND PASS
      </Typography>
      <Divider sx={{ my: 2 }} />

      {/* Travel Label */}
      <Typography
        variant="subtitle1"
        align="center"
        sx={{ backgroundColor: '#007bff', color: '#fff', p: 1, borderRadius: 1 }}
      >
        AIR TRAVEL
      </Typography>

      {/* Visitor Info */}
      <Box sx={{ textAlign: 'center', my: 3 }}>
        <Typography variant="h5" fontWeight="bold">{visitorData.name}</Typography>
      </Box>

      {/* QR Code Placeholder */}
      <Box display="flex" justifyContent="center" my={3}>
        {isLoading ? (
          <Skeleton variant="rectangular" width={200} height={200} />
        ) : (
          <Box
            sx={{
              width: 200,
              height: 200,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: '#f0f0f0',
              border: '1px solid #ccc',
              borderRadius: 1,
            }}
          >
            <Typography variant="body2" color="textSecondary">
              QR Code Loaded
            </Typography>
          </Box>
        )}
      </Box>

      {/* Travel Info */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', my: 2 }}>
        <Box>
          <Typography variant="subtitle2">Departure from</Typography>
          <Typography fontWeight="bold">{visitorData.departure}</Typography>
        </Box>
        <Box>
          <Typography variant="subtitle2">Arrival Date</Typography>
          <Typography fontWeight="bold">{visitorData.arrivalDate}</Typography>
        </Box>
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', my: 2 }}>
        <Box>
          <Typography variant="subtitle2">Valid from</Typography>
          <Typography fontWeight="bold">{visitorData.validFrom}</Typography>
        </Box>
        <Box>
          <Typography variant="subtitle2">Valid until</Typography>
          <Typography fontWeight="bold">{visitorData.validUntil}</Typography>
        </Box>
      </Box>

      <Box sx={{ my: 2 }}>
        <Typography variant="subtitle2">Submitted at</Typography>
        <Typography fontWeight="bold">{visitorData.submittedAt}</Typography>
      </Box>

      {/* Pass ID */}
      <Box sx={{ my: 2 }}>
        <Typography variant="subtitle2">Thailand Pass ID</Typography>
        <Typography fontWeight="bold" sx={{ wordBreak: 'break-all' }}>
          {visitorData.passID}
        </Typography>
      </Box>

      {/* Status */}
      <Box
        sx={{
          textAlign: 'center',
          mt: 3,
          p: 1,
          backgroundColor: '#28a745',
          color: '#fff',
          borderRadius: 1,
        }}
      >
        <Typography fontWeight="bold">{visitorData.status}</Typography>
      </Box>

      {/* Buttons */}
      <Box display="flex" justifyContent="center" mt={3}>
        <Button
          variant="contained"
          color="primary"
          sx={{ mx: 1 }}
          onClick={() => window.print()}
        >
          Print Pass
        </Button>
        <Button
          variant="outlined"
          color="secondary"
          sx={{ mx: 1 }}
          onClick={() => alert('Download Coming Soon!')}
        >
          Download
        </Button>
      </Box>
    </Box>
  );
};

export default GatePass;
