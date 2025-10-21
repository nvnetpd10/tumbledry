import React, { useState } from "react";
import {
  Box,
  Button,
  Stack,
  Typography,
  ToggleButton,
  ToggleButtonGroup
} from "@mui/material";
import { useHistory } from "react-router";
import StoreListPopUp from "./StoreListPopUp";
import ConfirmSavePopUp from "./ConfirmSavePopUp";

const ServiceWorkflow: React.FC = () => {
  const history = useHistory();

  const [openDialog, setOpenDialog] = useState({
    enable: false,
    dialog: "payment"
  });

  const [workflowOptions, setWorkflowOptions] = useState({
    sendToWorkshop: "no",
    receiveFromWorkshop: "no",
    markReady: "no",
    delivery: "no",
    discount: "no",
    tax: "no",
    active: "no"
  });

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selectedStores, setSelectedStores] = useState<
    { id: string; clientCode: string; clientName: string }[]
  >([]);

  const handleToggle = (key: string, value: string) => {
    setWorkflowOptions(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSave = () => {
    setConfirmOpen(false);
    history.push("/master-data/store-information");
  };

  return (
    <Box
      sx={{
        backgroundColor: "#fff",
        paddingTop: "0.5rem",
        borderRadius: "1rem",
        fontFamily: "Poppins"
      }}
    >
      {/* Header */}
      <Typography
        sx={{
          fontSize: "16px",
          fontWeight: 600,
          marginBottom: "1.5rem",
          color: "#333",
          backgroundColor: "rgba(254, 247, 237, 1)",
          padding: "12px 16px",
          borderRadius: "8px",
          fontFamily: "Poppins"
        }}
      >
        Select workflow for garment stages and configuration for discount, and
        tax at store level.
      </Typography>

      {/* Store Selector */}
      <Box sx={{ marginBottom: "1.5rem" }}>
        <Typography
          sx={{
            fontWeight: 400,
            marginBottom: "10px",
            fontSize: "14px",
            color: "rgba(0, 0, 0, 1)",
            fontFamily: "Poppins"
          }}
        >
          Select Store
        </Typography>
        <Box
          sx={{
            border: "1px solid #E0E0E0",
            borderRadius: "8px",
            padding: "8px 16px",
            backgroundColor: "#fff"
          }}
        >
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
          >
            {/* Display selected stores */}
            {selectedStores.length > 0 ? (
              <Typography fontSize="16px" fontWeight={500} color="#333">
                {selectedStores
                  .map(s => `${s.clientCode} - ${s.clientName}`)
                  .join(", ")}
              </Typography>
            ) : (
              <Typography
                fontSize="16px"
                color="text.secondary"
                fontFamily="Poppins"
              >
                No store selected
              </Typography>
            )}

            <Button
              variant="contained"
              sx={{
                backgroundColor: "#fff",
                color: "#E77A50",
                textTransform: "none",
                fontWeight: 600,
                fontSize: "16px",
                padding: "4px 12px",
                border: "none",
                boxShadow: "none",
                fontFamily: "Poppins",
                "&:hover": {
                  backgroundColor: "#fff",
                  boxShadow: "none",
                  border: "none"
                }
              }}
              onClick={() =>
                setOpenDialog({ enable: true, dialog: "storeList" })
              }
            >
              SELECT
            </Button>
          </Stack>
        </Box>
      </Box>

      {/* Workflow Options */}
      <Stack spacing={2}>
        {[
          {
            key: "sendToWorkshop",
            label:
              'Select "Yes", if you send your garments to workshop (or to a vendor) for processing and want to track outgoing garments. If selected "Yes", this option would set the garment status as "Unprocessed" and garment is available on "Send to workshop" screen just after the order generation.'
          },
          {
            key: "receiveFromWorkshop",
            label:
              'Select "Yes", if you want to track the incoming garments post processing from workshop (or vendor). If selected "Yes", this option would set the garment status as "To be received from workshop" and garment is available on "Receive from workshop" screen just after the order generation.'
          },
          {
            key: "markReady",
            label:
              'Select "Yes", if you do not want to track the outgoing or incoming garments post processing from workshop (or vendor). If selected "Yes", this option would set the garment status as "Ready" (in pressing queue) and garment is available on "Mark for delivery" screen just after the order generation.'
          },
          {
            key: "delivery",
            label:
              'Select "Yes", if you do not want to track the garments at any stage. If selected "Yes", this option would set the garment status as "Ready" and garment is available on "Delivery" screen just after the order generation.'
          },
          { key: "discount", label: "Discount will be applicable." },
          { key: "tax", label: "Taxes are applicable on this service." },
          { key: "active", label: "This service is active." }
        ].map(option => (
          <Box key={option.key} sx={{ padding: "16px", paddingLeft: "10px" }}>
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="flex-start"
            >
              <Typography
                sx={{
                  fontSize: "14px",
                  color: "rgba(36, 36, 36, 1)",
                  flex: 1,
                  marginRight: "13px",
                  lineHeight: 1.5,
                  fontFamily: "Poppins"
                }}
              >
                {option.label}
              </Typography>

              <Box
                sx={{
                  border: "1px solid #F5F5F5",
                  borderRadius: "8px",
                  backgroundColor: "#F5F5F5",
                  display: "inline-block",
                  fontFamily: "Poppins"
                }}
              >
                <ToggleButtonGroup
                  value={
                    workflowOptions[option.key as keyof typeof workflowOptions]
                  }
                  exclusive
                  onChange={(e, newValue) =>
                    newValue && handleToggle(option.key, newValue)
                  }
                  sx={{
                    border: "1px solid rgba(161, 161, 161, 1)",
                    borderRadius: "8px",
                    "& .MuiToggleButton-root": {
                      border: "none",
                      textTransform: "none",
                      fontWeight: 600,
                      fontSize: "12px",
                      padding: "6px 20px",
                      borderRadius: "7px",
                      color: "rgba(161, 161, 161, 1)",
                      backgroundColor: "transparent",
                      transition: "all 0.3s ease",
                      "&.Mui-selected": {
                        backgroundColor: "#E77A50",
                        color: "#fff",
                        transition: "all 0.3s ease",
                        "&:hover": { backgroundColor: "#D86B47" }
                      },
                      "&:hover": { backgroundColor: "#F5F5F5" },
                      "&:not(:last-child)": { marginRight: "2px" }
                    }
                  }}
                >
                  <ToggleButton value="yes">Yes</ToggleButton>
                  <ToggleButton value="no">No</ToggleButton>
                </ToggleButtonGroup>
              </Box>
            </Stack>
          </Box>
        ))}
      </Stack>

      {/* Footer */}
      <Stack
        direction="row"
        justifyContent="flex-end"
        spacing={2}
        sx={{ mt: 3 }}
      >
        <Button
          variant="outlined"
          onClick={() => history.push("/master-data/store-information")}
          sx={{
            borderColor: "black",
            color: "black",
            textTransform: "none",
            fontWeight: 700,
            fontSize: "14px",
            borderRadius: "8px",
            padding: "8px 24px",
            fontFamily: "Poppins",
            "&:hover": { borderColor: "black", backgroundColor: "#F5F5F5" }
          }}
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={() => setConfirmOpen(true)}
          sx={{
            backgroundColor: "#E77A50",
            textTransform: "none",
            fontWeight: 600,
            borderRadius: "8px",
            padding: "8px 24px",
            fontFamily: "Poppins",
            boxShadow: "none", // 👈 removes shadow
            "&:hover": { backgroundColor: "#D86B47", boxShadow: "none" } // 👈 removes shadow on hover too
          }}
        >
          Save
        </Button>
      </Stack>

      {/* Store List Popup */}
      <StoreListPopUp
        openDialog={openDialog}
        setOpenDialog={setOpenDialog}
        handleClose={() => setOpenDialog(prev => ({ ...prev, enable: false }))}
        setSelectedStores={setSelectedStores}
        selectedStores={selectedStores}
      />

      <ConfirmSavePopUp
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleSave}
      />
    </Box>
  );
};

export default ServiceWorkflow;
