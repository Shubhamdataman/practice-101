import React, { useState, useEffect, useRef } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Typography,
} from "@mui/material";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import StopIcon from "@mui/icons-material/Stop";

const QrScanner = () => {
  const [hasCamera, setHasCamera] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const videoRef = useRef(null);

  // ✅ Check if camera is available
  useEffect(() => {
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      setHasCamera(true);
    }

    // ✅ Cleanup function to stop camera on unmount
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject;
        const tracks = stream.getTracks();
        tracks.forEach((track) => track.stop());
      }
    };
  }, []);

  // ✅ Start Camera
  const startCamera = async () => {
    try {
      if (videoRef.current) {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" }, // Use back camera
        });
        videoRef.current.srcObject = stream;
        setCameraActive(true);
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      setCameraActive(false);
    }
  };

  // ✅ Stop Camera
  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject;
      const tracks = stream.getTracks();
      tracks.forEach((track) => track.stop());
      videoRef.current.srcObject = null;
      setCameraActive(false);
    }
  };

  return (
    <Box sx={{ maxWidth: 400, mx: "auto", mt: 4 }}>
      <Card sx={{ boxShadow: 4, borderRadius: 2 }}>
        <CardHeader
          title="QR Scanner"
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        />
        <CardContent>
          {!hasCamera ? (
            <Typography variant="body1" color="error" textAlign="center">
              Camera access is not available on this device or browser.
            </Typography>
          ) : (
            <Box
              sx={{
                position: "relative",
                aspectRatio: "16/9",
                bgcolor: "#f0f0f0",
                borderRadius: 2,
                overflow: "hidden",
              }}
            >
              {!cameraActive && (
                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    bgcolor: "rgba(0, 0, 0, 0.5)",
                    color: "#fff",
                  }}
                >
                  <Typography>
                    Click "Start Camera" to scan a QR code
                  </Typography>
                </Box>
              )}
              <video
                ref={videoRef}
                autoPlay
                playsInline
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: cameraActive ? "block" : "none",
                }}
              />
            </Box>
          )}

          <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
            {hasCamera && (
              <Button
                variant="contained"
                color={cameraActive ? "error" : "primary"}
                onClick={cameraActive ? stopCamera : startCamera}
                startIcon={cameraActive ? <StopIcon /> : <CameraAltIcon />}
                sx={{ minWidth: 150 }}
              >
                {cameraActive ? "Stop Camera" : "Start Camera"}
              </Button>
            )}
          </Box>

          {cameraActive && (
            <Typography
              textAlign="center"
              variant="body2"
              color="text.secondary"
              sx={{ mt: 2 }}
            >
              Position the QR code within the camera view to scan
            </Typography>
          )}
        </CardContent>
      </Card>
    </Box>
  );
};

export default QrScanner;
