// import React, { useState } from "react";
// import {
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   TextField,
//   InputAdornment,
//   CircularProgress,
//   Typography,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Button,
//   Card,
//   CardContent,
//   useMediaQuery,
// } from "@mui/material";
// import { PiMagnifyingGlass } from "react-icons/pi";

// const sampleColumns = [
//   {
//     index: 1,
//     label: "Code",
//     field: "Code",
//     visible: true,
//     width: "20%",
//     align: "left",
//   },
//   {
//     index: 2,
//     label: "Name",
//     field: "Name",
//     visible: true,
//     width: "40%",
//     align: "left",
//   },
//   {
//     index: 3,
//     label: "Category",
//     field: "Category",
//     visible: true,
//     width: "40%",
//     align: "left",
//   },
// ];

// const sampleData = [
//   { Code: "P001", Name: "Product A", Category: "Electronics" },
//   { Code: "P002", Name: "Product B", Category: "Grocery" },
//   { Code: "P003", Name: "Product C", Category: "Stationery" },
// ];

// export default function Scanner() {
//   const [open, setOpen] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");
//   const isMobile = useMediaQuery("(max-width:600px)");
//   const filteredItems = sampleData.filter((item) =>
//     Object.values(item).some((val) =>
//       val.toLowerCase().includes(searchTerm.toLowerCase())
//     )
//   );

//   const handleRowClick = (item) => {
//     alert(`Clicked on: ${item.Name}`);
//   };

//   return (
//     <Dialog
//       open={open}
//       onClose={() => setOpen(false)}
//       sx={{
//         "& .MuiDialog-paper": {
//           width: isMobile ? "90%" : "600px",
//           backgroundColor: "#f9f9f9",
//           overflow: "unset",
//           overflowY: "auto",
//           borderRadius: "10px",
//         },
//       }}
//     >
//       <DialogTitle
//         sx={{
//           fontWeight: "bold",
//           backgroundColor: "#2dd4bf",
//           color: "#ffffff",
//           padding: "1px",
//           paddingLeft: "10px",
//           height: "25px",
//           fontSize: "14px",
//           boxShadow: "0px 2px 10px rgba(0, 0, 0, 0.3)",
//         }}
//       >
//         Product List
//       </DialogTitle>

//       <DialogContent
//         sx={{ display: "flex", flexDirection: "column", padding: "5px" }}
//       >
//         <div
//           style={{
//             position: "sticky",
//             top: 5,
//             backgroundColor: "#f9f9f9",
//             zIndex: 1,
//           }}
//         >
//           <TextField
//             value={searchTerm}
//             size="small"
//             autoComplete="off"
//             placeholder="Search..."
//             onChange={(e) => setSearchTerm(e.target.value)}
//             sx={{
//               "& .MuiOutlinedInput-root": {
//                 borderRadius: 5,
//                 backgroundColor: "#ffffff",
//                 height: "35px",
//                 "&:hover .MuiOutlinedInput-notchedOutline": {
//                   borderColor: "#2dd4bf",
//                 },
//                 "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
//                   borderColor: "#2dd4bf",
//                 },
//               },
//               pb: "10px",
//             }}
//             InputProps={{
//               startAdornment: (
//                 <InputAdornment position="start">
//                   <PiMagnifyingGlass fontSize="small" color="#2dd4bf" />
//                 </InputAdornment>
//               ),
//             }}
//           />
//         </div>

//         <div
//           style={{
//             flexGrow: 1,
//             overflowY: "auto",
//             maxHeight: "calc(80vh - 56px)",
//           }}
//         >
//           {false ? (
//             <div
//               style={{
//                 display: "flex",
//                 justifyContent: "center",
//                 alignItems: "center",
//                 height: "100%",
//               }}
//             >
//               <CircularProgress />
//             </div>
//           ) : isMobile ? (
//             filteredItems.length > 0 ? (
//               filteredItems.map((item) => (
//                 <Card
//                   key={item.Code}
//                   onClick={() => handleRowClick(item)}
//                   sx={{
//                     mb: 2,
//                     cursor: "pointer",
//                     backgroundColor: "#ccfbf1",
//                     "&:hover": { backgroundColor: "#ccfbf1" },
//                   }}
//                 >
//                   <CardContent>
//                     {sampleColumns
//                       .filter((column) => column.visible)
//                       .map((column) => (
//                         <Typography
//                           key={column.index}
//                           variant="body2"
//                           sx={{
//                             fontSize: "13px",
//                             color:
//                               column.label === "Name"
//                                 ? "#1976d2"
//                                 : "textSecondary",
//                             fontWeight:
//                               column.label === "Name" ? "bold" : "normal",
//                             marginBottom:
//                               column.label === "Name" ? "5px" : "2px",
//                           }}
//                         >
//                           {column.label}: {item[column.field] || ""}
//                         </Typography>
//                       ))}
//                   </CardContent>
//                 </Card>
//               ))
//             ) : (
//               <Typography
//                 variant="body2"
//                 sx={{
//                   textAlign: "center",
//                   color: "textSecondary",
//                   marginTop: "20px",
//                 }}
//               >
//                 No record found
//               </Typography>
//             )
//           ) : (
//             <TableContainer
//               component={Paper}
//               sx={{
//                 maxHeight: "300px",
//                 overflowY: "auto",
//                 borderRadius: "10px",
//                 border: "1px solid #ccfbf1",
//               }}
//             >
//               <Table stickyHeader>
//                 <TableHead>
//                   <TableRow>
//                     {sampleColumns
//                       .filter((col) => col.visible)
//                       .map((column) => (
//                         <TableCell
//                           key={column.index}
//                           sx={{
//                             backgroundColor: "#2dd4bf",
//                             color: "#ffffff",
//                             padding: "7px",
//                             height: "35px",
//                             fontWeight: "bold",
//                             width: column.width,
//                             textAlign: column.align,
//                           }}
//                         >
//                           {column.label}
//                         </TableCell>
//                       ))}
//                   </TableRow>
//                 </TableHead>
//                 <TableBody>
//                   {filteredItems.length === 0 ? (
//                     <TableRow>
//                       <TableCell
//                         colSpan={
//                           sampleColumns.filter((col) => col.visible).length
//                         }
//                         sx={{
//                           textAlign: "center",
//                           padding: "20px",
//                           fontSize: "14px",
//                           color: "#888",
//                         }}
//                       >
//                         No record found
//                       </TableCell>
//                     </TableRow>
//                   ) : (
//                     filteredItems.map((item) => (
//                       <TableRow
//                         key={item.Code}
//                         hover
//                         onClick={() => handleRowClick(item)}
//                         sx={{ cursor: "pointer" }}
//                       >
//                         {sampleColumns
//                           .filter((col) => col.visible)
//                           .map((column) => (
//                             <TableCell
//                               key={column.index}
//                               sx={{
//                                 padding: "5px",
//                                 height: "30px",
//                                 border: "1px solid #f4f4f5",
//                                 fontSize: "11px",
//                               }}
//                               align={column.align}
//                             >
//                               {item[column.field] || ""}
//                             </TableCell>
//                           ))}
//                       </TableRow>
//                     ))
//                   )}
//                 </TableBody>
//               </Table>
//             </TableContainer>
//           )}
//         </div>
//       </DialogContent>

//       <DialogActions>
//         <Button
//           variant="contained"
//           onClick={() => setOpen(false)}
//           sx={{
//             backgroundColor: "#2dd4bf",
//             height: "35px",
//             fontSize: "12px",
//             fontWeight: "bold",
//             "&:hover": {
//               backgroundColor: "#2dd4bf",
//             },
//           }}
//         >
//           Close
//         </Button>
//       </DialogActions>
//     </Dialog>
//   );
// }
// import React from "react";
// import { CSVLink } from "react-csv";

// const data = [
//   { id: 1, name: "Shubham", email: "shubham@example.com" },
//   { id: 2, name: "Rahul", email: "rahul@example.com" },
//   { id: 3, name: "Neha", email: "neha@example.com" },
// ];

// const headers = [
//   { label: "ID", key: "id" },
//   { label: "Name", key: "name" },
//   { label: "Email", key: "email" },
// ];

// const csvReport = {
//   filename: "User_Report.csv",
//   headers: headers,
//   data: data,
// };

// const ExportCSV = () => {
//   return (
//     <div style={{ padding: 20 }}>
//       <h2>User List Export</h2>
//       <CSVLink {...csvReport}>
//         <button
//           style={{
//             padding: "10px 20px",
//             backgroundColor: "green",
//             color: "white",
//           }}
//         >
//           Export to CSV
//         </button>
//       </CSVLink>
//     </div>
//   );
// };

// export default ExportCSV;
// import React, { useState } from "react";
// import { CSVLink } from "react-csv";

// const initialUsers = [
//   { id: 1, name: "Shubham", email: "shubham@example.com", role: "Admin" },
//   { id: 2, name: "Amit", email: "amit@example.com", role: "User" },
//   { id: 3, name: "Neha", email: "neha@example.com", role: "User" },
//   { id: 4, name: "Priya", email: "priya@example.com", role: "Admin" },
// ];

// const headers = [
//   { label: "ID", key: "id" },
//   { label: "Name", key: "name" },
//   { label: "Email", key: "email" },
//   { label: "Role", key: "role" },
// ];

// const UserTableWithExport = () => {
//   const [filterRole, setFilterRole] = useState("All");

//   // Filter data by role
//   const filteredUsers =
//     filterRole === "All"
//       ? initialUsers
//       : initialUsers.filter((user) => user.role === filterRole);

//   const csvReport = {
//     filename: "Filtered_User_List.csv",
//     headers: headers,
//     data: filteredUsers,
//   };

//   return (
//     <div style={{ padding: 20 }}>
//       <h2>User List</h2>

//       {/* Filter Dropdown */}
//       <div style={{ marginBottom: 10 }}>
//         <label>Filter by Role: </label>
//         <select
//           value={filterRole}
//           onChange={(e) => setFilterRole(e.target.value)}
//         >
//           <option value="All">All</option>
//           <option value="Admin">Admin</option>
//           <option value="User">User</option>
//         </select>
//       </div>

//       {/* Table */}
//       <table border="1" cellPadding="10" style={{ marginBottom: 20 }}>
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Name</th>
//             <th>Email</th>
//             <th>Role</th>
//           </tr>
//         </thead>
//         <tbody>
//           {filteredUsers.map((user) => (
//             <tr key={user.id}>
//               <td>{user.id}</td>
//               <td>{user.name}</td>
//               <td>{user.email}</td>
//               <td>{user.role}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       {/* CSV Export Button */}
//       <CSVLink {...csvReport}>
//         <button
//           style={{
//             padding: "10px 20px",
//             backgroundColor: "#007bff",
//             color: "#fff",
//           }}
//         >
//           Export Filtered Data to CSV
//         </button>
//       </CSVLink>
//     </div>
//   );
// };

// export default UserTableWithExport;
import React, { useState } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Checkbox,
} from '@mui/material';

const initialRows = [
  { id: 1, name: 'Rahul', age: 25, checked: false, disabled: false },
  { id: 2, name: 'Priya', age: 30, checked: false, disabled: false },
  { id: 3, name: 'Amit', age: 22, checked: false, disabled: false },
];

export default function ConfirmCheckboxDataGrid() {
  const [rows, setRows] = useState(initialRows);
  const [open, setOpen] = useState(false);
  const [selectedRowId, setSelectedRowId] = useState(null);

  const handleCheckboxClick = (rowId) => {
    setSelectedRowId(rowId);
    setOpen(true);
  };

  const handleConfirmYes = () => {
    setRows((prevRows) =>
      prevRows.map((row) =>
        row.id === selectedRowId
          ? { ...row, checked: true, disabled: true }
          : row
      )
    );
    setOpen(false);
    setSelectedRowId(null);
  };

  const handleConfirmNo = () => {
    setOpen(false);
    setSelectedRowId(null);
  };

  const columns = [
    { field: 'name', headerName: 'Name', width: 150 },
    { field: 'age', headerName: 'Age', width: 100 },
    {
      field: 'action',
      headerName: 'Confirm',
      width: 150,
      renderCell: (params) => (
        <Checkbox
          checked={params.row.checked}
          disabled={params.row.disabled}
          onClick={() => handleCheckboxClick(params.row.id)}
        />
      ),
    },
  ];

  return (
    <>
      <div style={{ height: 300, width: '100%' }}>
        <DataGrid rows={rows} columns={columns} pageSize={5} />
      </div>

      <Dialog open={open} onClose={handleConfirmNo}>
        <DialogTitle>Confirmation</DialogTitle>
        <DialogContent>Do you want to confirm this action?</DialogContent>
        <DialogActions>
          <Button onClick={handleConfirmNo}>No</Button>
          <Button onClick={handleConfirmYes} variant="contained" color="primary">
            Yes
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
