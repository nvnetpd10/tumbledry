import React from "react";
import { TablePagination } from "@mui/material";
import DataTable from "@saleor/components/DataTable/DataTable";
const CustomTable = ({ rows, rowsPerPageOptions = [5, 10, 25] }) => {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(rowsPerPageOptions[0]);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = event => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Define columns for DataTable
  const columns = [
    { name: "Garment Name", field: "garmentName", width: 150, align: "left" },
    { name: "Quantity", field: "quantity", width: 150, align: "center" },
    { name: "Amount", field: "amount", width: 150, align: "center" }
  ];

  return (
    <>
      <DataTable
        rows={rows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)} // Paginate rows
        columns={columns} // Pass columns to DataTable
      />

      {/* Pagination */}
      <TablePagination
        rowsPerPageOptions={rowsPerPageOptions}
        component="div"
        count={rows.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </>
  );
};

export default CustomTable;
