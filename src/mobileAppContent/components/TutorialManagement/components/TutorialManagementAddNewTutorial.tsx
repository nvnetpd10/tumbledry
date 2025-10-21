import {
  Box,
  Button,
  Input,
  InputLabel,
  Stack,
  TextField,
  Typography
} from "@mui/material";
import { AdapterMoment } from "@mui/x-date-pickers/AdapterMoment";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import ButtonMui from "@saleor/components/ButtonMui";
import CustomFileUploadButton from "@saleor/components/CustomFileUploadButton/CustomFileUploadButton";
import InputTextMui from "@saleor/components/InputTextMui";
import useFormValidate from "@saleor/hooks/useFormValidate.ts";
import { DateRange } from "materialui-daterange-picker";
// import axios from "axios";
import moment from "moment";
import React, { useState } from "react";
const TutorialManagementAddNewTutorial = ({
  setIsAddNewTutorial,
  appSelected,
  ...props
}) => {
  const [dateRange, setDateRange] = useState<DateRange>({});
  const [tutorialFormData, setTutorialFormData] = useState({
    selectedFile: null,
    tutorialDescription: ""
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const { errors, validate } = useFormValidate(tutorialFormData, [
    { key: "selectedFile", title: "File" },
    { key: "tutorialDescription", title: "Turtorial Description" }
  ]);

  const handleUploadFileChange = file => {
    setSelectedFile(file);
    setTutorialFormData(prevData => ({ ...prevData, selectedFile: file }));
  };
  // Handle form submission
  const handleSubmit = async () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length === 0) {
      // Create FormData object
      const formData = new FormData();
      formData.append("file", tutorialFormData.selectedFile);
      formData.append(
        "tutorialDescription",
        tutorialFormData.tutorialDescription
      );
      for (const [key, value] of formData.entries()) {
        if (value instanceof File) {
          console.log(
            `${key}: ${value.name}, ${value.type}, ${value.size} bytes`
          );
        } else {
          console.log(key, value);
        }
      }
      setIsAddNewTutorial(false);
      // try {
      //   const response = await axios.post(
      //     "https://your-backend-endpoint/upload", // Replace with your backend endpoint
      //     formData,
      //     {
      //       headers: {
      //         "Content-Type": "multipart/form-data"
      //       }
      //     }
      //   );
      //   alert("File uploaded successfully!");
      //   console.log(response.data);
      // } catch (error) {
      //   console.error("Error uploading file:", error);
      //   alert("Failed to upload file. Please try again.");
      // }
    }
  };

  return (
    <LocalizationProvider dateAdapter={AdapterMoment}>
      <Stack spacing={3} {...props}>
        <Typography variant="h6" sx={{ fontWeight: "bold" }}>
          Tutorial Management for {appSelected}
        </Typography>

        {/* Upload File Section */}
        <Box>
          <InputLabel>Upload Tutorial*</InputLabel>
          <Box sx={{ height: "4rem" }}>
            <CustomFileUploadButton
              selectedFile={selectedFile}
              onChange={handleUploadFileChange}
              placeholder="Upload file (pdf or video or audio)"
              accept="application/pdf, video/*, audio/*"
            />
          </Box>
          {errors.selectedFile && (
            <Typography color="error">{errors.selectedFile}</Typography>
          )}
        </Box>
        {/* Tutorial Description */}
        <Box>
          <InputLabel>Tutorial Title/Description*</InputLabel>
          <InputTextMui
            required
            fullWidth
            placeholder="Enter Tutorial Title/Description"
            value={tutorialFormData.tutorialDescription}
            onChange={e => {
              errors.description = null;
              setTutorialFormData(prevData => ({
                ...prevData,
                tutorialDescription: e.target.value
              }));
            }}
          />
          {/* Show error message */}
          {errors.tutorialDescription && (
            <Typography color="error">{errors.tutorialDescription}</Typography>
          )}
        </Box>

        {/* Buttons */}
        <Box sx={{ display: "flex", gap: 2 }}>
          <ButtonMui buttonType="primary" onClick={handleSubmit} fullWidth>
            Add Tutorial
          </ButtonMui>
          <ButtonMui
            buttonType="secondary"
            onClick={() => setIsAddNewTutorial(false)}
            fullWidth
          >
            Cancel
          </ButtonMui>
        </Box>
      </Stack>
    </LocalizationProvider>
  );
};

export default TutorialManagementAddNewTutorial;
