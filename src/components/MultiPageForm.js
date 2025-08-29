// import React, { useState } from "react";
// import {
//   Card,
//   CardContent,
//   Typography,
//   TableContainer,
//   Table,
//   TableHead,
//   TableRow,
//   TableCell,
//   TableBody,
//   Paper,
//   Box,
//   Modal,
//   Button,
//   TextField,
// } from "@mui/material";

// // Sample booking data with additional guest details
// const initialBookings = [
//   {
//     room: "101",
//     arrival: 2,
//     departure: 4,
//     guest: "Shubham",
//     contact: "123-456-7890",
//   },
//   {
//     room: "102",
//     arrival: 5,
//     departure: 10,
//     guest: "Uttkarsh",
//     contact: "456-789-1230",
//   },
//   {
//     room: "103",
//     arrival: 12,
//     departure: 15,
//     guest: "jeetu",
//     contact: "321-654-9870",
//   },
//   {
//     room: "104",
//     arrival: 20,
//     departure: 25,
//     guest: "Mradul",
//     contact: "654-321-0987",
//   },
// ];

// const rooms = ["101", "102", "103", "104"];
// const dates = Array.from({ length: 30 }, (_, i) => i + 1); // 1 to 30

// export default function RoomBookingCalendar() {
//   const [bookings, setBookings] = useState(initialBookings);
//   const [open, setOpen] = useState(false); // State to control modal visibility
//   const [selectedBooking, setSelectedBooking] = useState(null); // Store selected booking details

//   // Function to toggle booking on a specific room and date
//   const toggleBooking = (room, date) => {
//     // Check if the room is already booked for that date
//     const existingBooking = bookings.find(
//       (b) => b.room === room && date >= b.arrival && date <= b.departure
//     );

//     if (existingBooking) {
//       // If booked, remove the booking
//       setBookings((prevBookings) =>
//         prevBookings.filter(
//           (b) => !(b.room === room && date >= b.arrival && date <= b.departure)
//         )
//       );
//     } else {
//       // If not booked, add a new booking for the selected date
//       setBookings((prevBookings) => [
//         ...prevBookings,
//         {
//           room,
//           arrival: date,
//           departure: date + 1,
//           guest: "New Guest",
//           contact: "000-000-0000",
//         }, // Placeholder details
//       ]);
//     }
//   };

//   // Handle opening the modal with booking details
//   const handleOpen = (booking) => {
//     setSelectedBooking(booking);
//     setOpen(true);
//   };

//   // Handle closing the modal
//   const handleClose = () => {
//     setOpen(false);
//     setSelectedBooking(null);
//   };

//   return (
//     <Card sx={{ p: 2, boxShadow: 3, maxWidth: "100%", overflowX: "auto" }}>
//       <CardContent>
//         <Typography variant="h5" gutterBottom>
//           Room Booking Calendar
//         </Typography>
//         <TableContainer component={Paper}>
//           <Table sx={{ borderCollapse: "collapse" }}>
//             <TableHead>
//               <TableRow>
//                 <TableCell sx={{ minWidth: 50, fontWeight: "bold" }}>
//                   Room
//                 </TableCell>
//                 <TableCell sx={{ minWidth: 100, fontWeight: "bold" }}>
//                   Guest Name
//                 </TableCell>{" "}
//                 {/* New Guest Name Column */}
//                 {dates.map((date) => (
//                   <TableCell
//                     key={date}
//                     align="center"
//                     sx={{
//                       minWidth: 30,
//                       padding: "2px",
//                       fontSize: "12px",
//                       border: "1px solid #ddd",
//                     }}
//                   >
//                     {date}
//                   </TableCell>
//                 ))}
//               </TableRow>
//             </TableHead>
//             <TableBody>
//               {rooms.map((room) => {
//                 const roomBookings = bookings.filter((b) => b.room === room);

//                 return (
//                   <TableRow key={room}>
//                     <TableCell
//                       component="th"
//                       scope="row"
//                       sx={{ fontWeight: "bold" }}
//                     >
//                       {room}
//                     </TableCell>
//                     <TableCell sx={{ fontWeight: "bold" }}>
//                       {roomBookings.length > 0
//                         ? roomBookings[0].guest
//                         : "No Guest"}
//                     </TableCell>
//                     {dates.map((date) => {
//                       const booking = roomBookings.find(
//                         (b) => date >= b.arrival && date <= b.departure
//                       );

//                       return (
//                         <TableCell
//                           key={date}
//                           align="center"
//                           sx={{
//                             padding: "2px",
//                             position: "relative",
//                             height: 30,
//                             border: "1px solid #ddd",
//                             cursor: booking ? "pointer" : "default", // Only clickable if booked
//                           }}
//                           onClick={() => booking && handleOpen(booking)} // Show booking details if clicked
//                         >
//                           {booking && (
//                             <Box
//                               sx={{
//                                 position: "absolute",
//                                 top: "50%",
//                                 left: "50%",
//                                 transform: "translate(-50%, -50%)",
//                                 width: 15,
//                                 height: 15,
//                                 bgcolor: "primary.main",
//                                 borderRadius: "50%",
//                               }}
//                             />
//                           )}
//                         </TableCell>
//                       );
//                     })}
//                   </TableRow>
//                 );
//               })}
//             </TableBody>
//           </Table>
//         </TableContainer>

//         {/* Legend */}
//         <Box mt={2} display="flex" alignItems="center">
//           <Box
//             sx={{
//               width: 12,
//               height: 12,
//               bgcolor: "primary.main",
//               borderRadius: "50%",
//             }}
//           />
//           <Typography variant="body2" ml={1}>
//             Booked period
//           </Typography>
//         </Box>
//       </CardContent>

//       {/* Modal to display booking details */}
//       <Modal open={open} onClose={handleClose}>
//         <Box
//           sx={{
//             position: "absolute",
//             top: "50%",
//             left: "50%",
//             transform: "translate(-50%, -50%)",
//             bgcolor: "background.paper",
//             boxShadow: 24,
//             p: 4,
//             width: "300px",
//           }}
//         >
//           {selectedBooking && (
//             <>
//               <Typography variant="h6" gutterBottom>
//                 Booking Details
//               </Typography>
//               <Typography variant="body1" gutterBottom>
//                 <strong>Guest Name:</strong> {selectedBooking.guest}
//               </Typography>
//               <Typography variant="body1" gutterBottom>
//                 <strong>Contact:</strong> {selectedBooking.contact}
//               </Typography>
//               <Typography variant="body1" gutterBottom>
//                 <strong>Room:</strong> {selectedBooking.room}
//               </Typography>
//               <Typography variant="body1" gutterBottom>
//                 <strong>Arrival:</strong> {selectedBooking.arrival}
//               </Typography>
//               <Typography variant="body1" gutterBottom>
//                 <strong>Departure:</strong> {selectedBooking.departure}
//               </Typography>

//               <Button variant="contained" color="primary" onClick={handleClose}>
//                 Close
//               </Button>
//             </>
//           )}
//         </Box>
//       </Modal>
//     </Card>
//   );
// }
import React, { useState } from "react";
import axios from "axios";
import { Box, Typography, Button, CircularProgress } from "@mui/material";
import QrScanner from "react-qr-scanner";

const CheckOut = () => {
  const [scannedData, setScannedData] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleScan = async (data) => {
    if (data) {
      const visitorData = JSON.parse(data);
      setScannedData(visitorData);

      try {
        setLoading(true);
        const res = await axios.post("http://localhost:8082/checkout", {
          visitorId: visitorData.visitorId,
        });

        alert(res.data.message); // Display Checkout Success Message
      } catch (error) {
        console.error("Check-Out Failed:", error);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleError = (err) => {
    console.error("QR Scan Error:", err);
  };

  return (
    <Box sx={{ textAlign: "center", p: 3 }}>
      <Typography variant="h4">Visitor Check-Out</Typography>

      <QrScanner
        delay={300}
        onError={handleError}
        onScan={handleScan}
        style={{ width: "50%" }}
      />

      {scannedData && (
        <Box mt={3}>
          <Typography>Scanned Visitor ID: {scannedData.visitorId}</Typography>
          <Typography>Email: {scannedData.email}</Typography>
        </Box>
      )}

      {loading && <CircularProgress />}
    </Box>
  );
};

export default CheckOut;
