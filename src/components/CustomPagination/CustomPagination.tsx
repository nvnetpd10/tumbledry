import React from "react";
import { Box, IconButton, Select, MenuItem, Typography } from "@mui/material";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";

const CustomPagination = ({
  count,
  page,
  rowsPerPage,
  onPageChange,
  onRowsPerPageChange
}) => {
  return (
    <Box
      style={{
        alignItems: "center",
        background: "#fff",
        display: "flex",
        gap: 16,
        justifyContent: "flex-end"
      }}
    >
      <Box sx={{ alignItems: "center", display: "flex" }}>
        <Typography
          fontFamily="Poppins"
          variant="body2"
          sx={{ marginRight: 1 }}
        >
          Rows per Page
        </Typography>

        <Select
          value={rowsPerPage}
          onChange={onRowsPerPageChange}
          size="small"
          sx={{
            borderRadius: "8px",
            fontSize: "14px",
            "& .MuiSelect-select": {
              padding: "6px 10px"
            },
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: "#808080"
            },
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: "#808080"
            },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: "#808080",
              borderWidth: "2px"
            }
          }}
        >
          {[10, 25, 50].map(size => (
            <MenuItem key={size} value={size}>
              {size}
            </MenuItem>
          ))}
        </Select>
      </Box>

      <Box>
        <IconButton
          onClick={e => {
            e.preventDefault();
            onPageChange(e, page - 1);
          }}
          disabled={page === 0}
          sx={{
            marginLeft: 1,
            border: "1px solid #e0e0e0",
            borderRadius: "8px",
            padding: "4px"
          }}
        >
          <CaretLeft size={22} />
        </IconButton>

        <IconButton
          onClick={e => {
            e.preventDefault();
            onPageChange(e, page + 1);
          }}
          disabled={page >= Math.ceil(count / rowsPerPage) - 1}
          sx={{
            marginLeft: 1,
            border: "1px solid #e0e0e0",
            borderRadius: "8px",
            padding: "4px"
          }}
        >
          <CaretRight size={22} />
        </IconButton>
      </Box>
    </Box>
  );
};

export default CustomPagination;
