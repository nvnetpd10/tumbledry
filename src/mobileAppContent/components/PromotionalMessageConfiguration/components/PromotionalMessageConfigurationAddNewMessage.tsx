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
import { CloudArrowUp, XCircle } from "@phosphor-icons/react";
import ButtonMui from "@saleor/components/ButtonMui";
import DateRangeSelector from "@saleor/components/DateRangeSelector/DateRangeSelector";
import InputTextMui from "@saleor/components/InputTextMui";
import useFormValidate from "@saleor/hooks/useFormValidate.ts";
import { DateRange } from "materialui-daterange-picker";
// import axios from "axios";
import moment from "moment";
import React, { useState } from "react";
const PromotionalMessageConfigurationAddNewMessage = ({
  setIsAddNewMessage,
  appSelected,
  ...props
}) => {
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = React.useRef(null);
  const [dateRange, setDateRange] = useState<DateRange>({});
  const [messageFormData, setMessageFormData] = useState({
    selectedFile: null,
    messageContent: null,
    dateRange: {}
  });
  const { errors, validate } = useFormValidate(messageFormData, [
    { key: "selectedFile", title: "Customer List" },
    { key: "messageContent", title: "Message" },
    { key: "dateRange", title: "Date Range" }
  ]);
  // Handle file selection
  const handleFileChange = event => {
    errors.selectedFile = null;
    setMessageFormData(prevData => ({
      ...prevData,
      selectedFile: event.target.files[0]
    }));
  };

  const handleDragOver = event => {
    event.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = event => {
    event.preventDefault();
    setDragActive(false);
  };

  const handleDrop = event => {
    event.preventDefault();
    setDragActive(false);
    if (event.dataTransfer.files && event.dataTransfer.files[0]) {
      setMessageFormData(prevData => ({
        ...prevData,
        selectedFile: event.dataTransfer.files[0]
      }));
    }
  };
  const handleDateChange = range => {
    errors.dateRange = null;
    setDateRange(range);
  };
  // Handle form submission
  const handleSubmit = async () => {
    messageFormData.dateRange = dateRange;
    const validationErrors = validate();
    if (Object.keys(validationErrors).length === 0) {
      // Create FormData object
      const formData = new FormData();
      formData.append("file", messageFormData.selectedFile);
      formData.append("messageContent", messageFormData.messageContent);
      formData.append(
        "startDate",
        moment(messageFormData.dateRange.startDate).format("D MMM YY")
      );
      formData.append(
        "endDate",
        moment(messageFormData.dateRange.endDate).format("D MMM YY")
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
      setIsAddNewMessage(false);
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
          Add Promotional Message Configuration for {appSelected}
        </Typography>

        {/* Upload Excel Section */}
        <Box>
          <InputLabel>Upload Customers</InputLabel>
          <Box
            display={"flex"}
            sx={{
              border:
                dragActive || messageFormData.selectedFile
                  ? "2px dashed #A8C820"
                  : "1px dashed grey",
              textAlign: "center",
              cursor: "pointer",
              width: "100%",
              height: "4rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            {!messageFormData.selectedFile ? (
              <Button
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                endIcon={
                  !messageFormData.selectedFile && <CloudArrowUp size={20} />
                }
                onClick={() => fileInputRef.current.click()}
                sx={{
                  padding: "1rem",
                  color: dragActive ? "#A8C820" : "black",
                  height: "100%",
                  textTransform: "none"
                }}
                fullWidth
              >
                <Typography>Click to Upload Excel</Typography>
              </Button>
            ) : (
              <Box gap={2} display={"flex"} alignItems={"center"}>
                <Typography color={"#A8C820"}>
                  {messageFormData.selectedFile.name}
                </Typography>
                <XCircle
                  size={20}
                  color={"red"}
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    setMessageFormData(prevData => ({
                      ...prevData,
                      selectedFile: null
                    }));
                    fileInputRef.current.value = null;
                  }}
                />
              </Box>
            )}
            <Input
              inputRef={fileInputRef}
              type="file"
              hidden
              onChange={handleFileChange}
              inputProps={{ accept: ".xls,.xlsx,.csv" }}
              style={{ display: "none" }}
            />
          </Box>
          {/* Show error message */}
          {errors.selectedFile && (
            <Typography color="error">{errors.selectedFile}</Typography>
          )}
        </Box>

        {/* Promotional Message Content */}
        <Box>
          <InputLabel>Enter Promotional Message Content*</InputLabel>
          <InputTextMui
            required
            fullWidth
            placeholder="Enter Promotional Message Content"
            value={messageFormData.messageContent}
            onChange={e => {
              errors.messageContent = null;
              setMessageFormData(prevData => ({
                ...prevData,
                messageContent: e.target.value
              }));
            }}
          />
          {/* Show error message */}
          {errors.messageContent && (
            <Typography color="error">{errors.messageContent}</Typography>
          )}
        </Box>

        {/* Date Range Picker */}
        <Box>
          <InputLabel>Select Duration</InputLabel>
          <DateRangeSelector
            dateRange={dateRange}
            handleDateChange={handleDateChange}
          />
          {/* Show error message */}
          {errors.dateRange && (
            <Typography color="error">{errors.dateRange}</Typography>
          )}
          {/* <DateRangePicker
            startText="Start Date"
            endText="End Date"
            value={dateRange}
            onChange={newValue => setDateRange(newValue)}
            renderInput={(startProps, endProps) => (
              <>
                <TextField {...startProps} sx={{ mr: 2 }} />
                <TextField {...endProps} />
              </>
            )}
          /> */}
        </Box>

        {/* Buttons */}
        <Box sx={{ display: "flex", gap: 2 }}>
          <ButtonMui buttonType="primary" onClick={handleSubmit} fullWidth>
            Save
          </ButtonMui>
          <ButtonMui
            buttonType="secondary"
            onClick={() => setIsAddNewMessage(false)}
            fullWidth
          >
            Cancel
          </ButtonMui>
        </Box>
      </Stack>
    </LocalizationProvider>
  );
};

export default PromotionalMessageConfigurationAddNewMessage;
