import React from "react";
import CustomDialogMui from "@saleor/components/CustomDialogMui/CustomDialogMui";
import { Box, Typography, Stack } from "@mui/material";
import { packageTypeString } from "../utils";

const PackageInfoModal = ({ open, handleClose, selectedRow }) => {
  const dicountedServices = selectedRow?.packageService?.edges
    ?.map(service => service?.node?.service?.name)
    .join(", ");

  return (
    <CustomDialogMui
      open={open}
      handleClose={handleClose}
      title=""
      sx={{
        fontFamily: '"Poppins", sans-serif',
        "& *": {
          fontFamily: '"Poppins", sans-serif !important'
        },
        "& .MuiDialog-paper": {
          borderRadius: "1.2rem",
        },
        "& .MuiDialogContent-root": {
          maxHeight: "fit-content",
          overflowY: "auto"
        }
      }}
    >
      <Stack spacing={3} sx={{ color: "#000000 !important"}}>
        <Box>
          <Typography sx={{ fontWeight: 700, fontSize: "1rem" }}>
            {selectedRow?.name}
          </Typography>
        </Box>
        <Stack spacing={0.5}>
          <Box sx={{ display: "flex", gap: 0.6 }}>
            <Typography sx={{ fontWeight: 600, fontSize: "0.875rem" }}>
              Package Amount :
            </Typography>
            <Typography sx={{ fontWeight: 400, fontSize: "0.875rem" }}>
              {selectedRow?.amount}
            </Typography>
          </Box>
          <Box sx={{ display: "flex", gap: 0.6 }}>
            <Typography sx={{ fontWeight: 600, fontSize: "0.875rem" }}>
              Package Type :
            </Typography>
            <Typography sx={{ fontWeight: 400, fontSize: "0.875rem" }}>
              {packageTypeString(selectedRow?.packageType)}
            </Typography>
          </Box>
          <Box sx={{ display: "flex", gap: 0.6 }}>
            <Typography sx={{ fontWeight: 600, fontSize: "0.875rem" }}>
              Package Discount Percent :
            </Typography>
            <Typography sx={{ fontWeight: 400, fontSize: "0.875rem" }}>
              {selectedRow?.discountPercent}%
            </Typography>
          </Box>
          <Box sx={{ display: "flex", gap: 0.6 }}>
            <Typography sx={{ fontWeight: 600, fontSize: "0.875rem" }}>
              Package Credit Amount :
            </Typography>
            <Typography sx={{ fontWeight: 400, fontSize: "0.875rem" }}>
              {selectedRow?.walletBalance}
            </Typography>
          </Box>
          <Box sx={{ display: "flex", gap: 0.6 }}>
            <Typography sx={{ fontWeight: 600, fontSize: "0.875rem" }}>
              Package Validity :
            </Typography>
            <Typography sx={{ fontWeight: 400, fontSize: "0.875rem" }}>
              {selectedRow?.validity ? selectedRow?.validity : "Unlimited"}
            </Typography>
          </Box>
          <Box sx={{ display: "flex", gap: 0.6 }}>
            <Typography sx={{ fontWeight: 600, fontSize: "0.875rem" }}>
              Popular :
            </Typography>
            <Typography sx={{ fontWeight: 400, fontSize: "0.875rem" }}>
              {selectedRow?.isPopular ? "Yes" : "No"}
            </Typography>
          </Box>
          <Box sx={{ display: "flex", gap: 0.6 }}>
            <Typography sx={{ fontWeight: 600, fontSize: "0.875rem" }}>
              Active :
            </Typography>
            <Typography sx={{ fontWeight: 400, fontSize: "0.875rem" }}>
              {selectedRow?.isActive ? "Yes" : "No"}
            </Typography>
          </Box>
          <Box sx={{ display: "flex", gap: 0.6 }}>
            <Typography
              sx={{ fontWeight: 600, fontSize: "0.875rem", textWrap: "nowrap" }}
            >
              Package Discount On :
            </Typography>
            <Typography sx={{ fontWeight: 400, fontSize: "0.875rem" }}>
              {dicountedServices}
            </Typography>
          </Box>
        </Stack>
      </Stack>
    </CustomDialogMui>
  );
};

export default PackageInfoModal;
