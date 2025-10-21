import { Typography } from "@mui/material";
import { Button, ButtonProps, styled } from "@mui/material";
import { CloudArrowUp } from "@phosphor-icons/react"; // Adjust this import according to your setup
import React, { useState } from "react";

// Define the styled button with appropriate ButtonProps
const StyledButton = styled(Button)<ButtonProps>(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "0.5rem",
  height: "100%",
  minWidth: "12rem",
  color: "#949494",
  borderColor: "rgba(220, 223, 228, 1)", // Default border color (not black)
  borderRadius: "8px", // Border radius similar to OutlinedInput
  padding: "14px 12px", // Padding to match text field style
  fontSize: "16px",
  fontWeight: 500,
  lineHeight: 1.5,
  textTransform: "none", // Keep text as is

  "&:hover": {
    borderColor: "#A5C700", // Hover border color
    boxShadow: "0px 2px 6px rgba(0, 0, 0, 0.15)" // Slightly stronger shadow on hover
  },

  "&.Mui-focused": {
    borderColor: "#8CBF00", // Focused border color
    boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.2)" // Stronger shadow when focused
  },

  "& .MuiButton-label": {
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  }
}));

const FileUploadButton = ({ ...props }) => {
  const [fileName, setFileName] = useState<string>("");

  // Handle file change event
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name); // Set file name (with extension)
    }
  };

  return (
    <StyledButton component="label" variant="outlined" disableRipple {...props}>
      {fileName ? (
        // If a file is selected, show file name instead of "Upload Excel" and icon
        <Typography sx={{ color: "#A8C820" }}>{fileName}</Typography>
      ) : (
        <>
          Upload Excel
          <CloudArrowUp size={20} weight="fill" />
        </>
      )}
      <input
        type="file"
        accept=".xlsx, .xls"
        style={{ display: "none" }}
        onChange={handleFileChange} // Call handleFileChange when a file is selected
      />
    </StyledButton>
  );
};

export default FileUploadButton;
