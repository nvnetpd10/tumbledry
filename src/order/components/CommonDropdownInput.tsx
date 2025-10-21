import React from "react";
import {
  Box,
  TextField,
  MenuItem,
  Select,
  FormControl,
  SelectChangeEvent,
  Typography
} from "@mui/material";
import FilterSelectMui from "@saleor/components/FilterSelect/CommonFilter";

interface DropdownOption {
  label: string;
  value: string;
}

interface CommonDropdownInputProps {
  label: string;
  value: number | string | null;
  onValueChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  dropdownOptions: DropdownOption[];
  dropdownValue: string;
  onDropdownChange: (event: SelectChangeEvent<string>) => void;
  placeholder?: string;
}

const CommonDropdownInput: React.FC<CommonDropdownInputProps> = ({
  label,
  value,
  onValueChange,
  filterItems,
  filterValue,
  filterItemSet,
  placeholder,
  dropdownOptions,
  dropdownValue,
  onDropdownChange
}) => {
  return (
    <Box
      display="flex"
      alignItems="center"
      border="1px solid #ccc"
      borderRadius="0.8rem"
      overflow="hidden"
      minWidth={22}
      //   sx={{ maxWidth: 500 }}
    >
      <Box
        sx={{
          backgroundColor: "#FFF7ED",
          padding: "12px 16px",
          minWidth: 120,
          fontWeight: 500,
          textAlign: "center"
        }}
      >
        {label}
      </Box>

      <TextField
        // type="number"
        placeholder={placeholder}
        value={value}
        onChange={onValueChange}
        variant="outlined"
        sx={{
          flex: 1,
          input: {
            padding: "12px",
            textAlign: "left",
            borderRadius: "0px",
            borderLeft: "1px solid #ccc",
            borderRight: "1px solid #ccc"
          },
          "& .MuiOutlinedInput-notchedOutline": {
            border: "none",
            borderRadius: "0px",
            borderLeft: "1px solid #ccc",
            borderRight: "1px solid #ccc"
          },
          "& .Mui-focused .MuiOutlinedInput-notchedOutline": {
            border: "none"
          }
        }}
      />
      <FilterSelectMui
        // noLabel
        searchable={false}
        items={filterItems}
        value={filterValue}
        onChange={e => {
          filterItemSet(e.target?.value);
        }}
        sx={{
          "& .MuiTypography-root": {
            color: "#8A8A8A !important",
            fontSize: "0.917rem",
            fontWeight: 500
            // marginTop: "2px"
          },
          "& .MuiOutlinedInput-notchedOutline": {
            border: "none"
            // border: "2px solid #8A8A8A !important",
            // borderRadius: "0.7rem"
          },
          "& .MuiOutlinedInput-input": {
            padding: "12px 8px 12px 8px"
          }
        }}
        MenuProps={{
          PaperProps: {
            sx: {
              backgroundColor: "#F4F4F4",
              borderRadius: "12px",
              boxShadow: 3,
              border: "2px solid #E7E7E7"
              // padding: 1,
              // mt: 1
            }
          }
        }}
      />
      {/* <FormControl variant="standard" sx={{ minWidth: 150, padding: "0.4rem" }}>
        <Select
          value={dropdownValue}
          onChange={onDropdownChange}
          sx={{ backgroundColor: "#fff" }}
          disableUnderline
        >
          {dropdownOptions.length > 0 ? (
            dropdownOptions.map(option => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))
          ) : (
            <MenuItem disabled>
              <Typography>No results found</Typography>
            </MenuItem>
          )}
        </Select>
      </FormControl> */}
    </Box>
  );
};

export default CommonDropdownInput;
