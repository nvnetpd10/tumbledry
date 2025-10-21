import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  styled
} from "@mui/material";
import React from "react";

// Styled Select Component
const StyledSelect = styled(Select)(({ theme }) => ({
  "& .MuiSelect-select": {
    boxShadow: "none",
    textTransform: "none",
    fontSize: "16px",
    lineHeight: 1.5,
    fontWeight: 500,
    borderRadius: "8px",
    padding: "14px 12px",
    color: "#000",
    "&:active": {
      boxShadow: "none",
      borderColor: "#000"
    },
    "&:focus": {
      boxShadow: "unset"
    }
  },
  "& .MuiOutlinedInput-notchedOutline": {
    borderColor: "rgba(220, 223, 228, 1)" // Default border color
  },
  "&:hover .MuiOutlinedInput-notchedOutline": {
    borderColor: "#A5C700" // Hover border color
  },
  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
    borderColor: "#8CBF00" // Focused border color
  },
  "&.MuiOutlinedInput-root": {
    boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
    borderRadius: "8px" // Subtle shadow
  },
  "&:hover": {
    boxShadow: "0px 2px 6px rgba(0, 0, 0, 0.15)" // Slightly stronger shadow on hover
  },
  "&.Mui-focused": {
    boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.2)" // Stronger shadow when focused
  }
}));

// Styled FormControl
const StyledFormControl = styled(FormControl)({
  minWidth: 120,
  "& .MuiInputLabel-root": {
    color: "#000",
    fontSize: "16px",
    fontWeight: 500
  },
  "& .MuiOutlinedInput-root": {
    borderRadius: "8px"
  }
});

const CustomSelect = ({ options, fullWidth=false, ...props }) => (
  <StyledFormControl fullWidth={fullWidth} variant="outlined">
    <StyledSelect {...props}>
      {options.map((option, index) => (
        <MenuItem key={index} value={option}>
          {option}
        </MenuItem>
      ))}
    </StyledSelect>
  </StyledFormControl>
);

export default CustomSelect;
