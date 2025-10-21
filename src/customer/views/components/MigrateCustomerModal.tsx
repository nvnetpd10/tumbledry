import React from "react";
import { Box, Typography, Grid } from "@mui/material";
import CustomDialogMui from "@saleor/components/CustomDialogMui/CustomDialogMui";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import ExclamationMarkSvg from "@saleor/_assets/svgIcons/ExclamationMarkSvg";

const MigrateCustomerModal = ({ customerCreateLoading, open, handleClose, updateCustomer }) => {
  return (
    <CustomDialogMui
      open={open}
      handleClose={handleClose}
      sx={{ "& .MuiDialog-paper": { borderRadius: "1rem !important" } }}
      actions={
        <Box sx={{ px: 2, pb: 2, width: "100%", }}>
          <Grid container spacing={3}>
            <Grid item xs={6}>
              <ButtonMui
                sx={{
                  width: "100%",
                  minWidth: 0,
                  whiteSpace: "nowrap",
                  textAlign: "center",
                  py: 1.25,
                  px: 2
                }}
                buttonType="tertiary"
                fullWidth={false}
                onClick={handleClose}
                disabled={customerCreateLoading}
              >
                Go Back
              </ButtonMui>
            </Grid>
            <Grid item xs={6}>
              <ButtonMui
                sx={{
                  width: "100%",
                  minWidth: 0,
                  whiteSpace: "nowrap",
                  textAlign: "center",
                  py: 1.25,
                  px: 2
                }}
                fullWidth
                buttonType="primary"
                onClick={updateCustomer}
                disabled={customerCreateLoading}
              >
                Yes, Continue
              </ButtonMui>
            </Grid>
          </Grid>
        </Box>
      }
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center"
        }}
      >
        <Box
          sx={{
            height: "5rem",
            width: "5rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mb: 2
          }}
        >
          <ExclamationMarkSvg />
        </Box>

        <Typography fontSize="1.25rem" fontWeight={600} gutterBottom>
          Address Change
        </Typography>

        <Typography fontSize="0.875rem" fontWeight={400} color="text.secondary">
          Are you Sure you want to update detail and transfer Customer ?
        </Typography>
      </Box>
    </CustomDialogMui>
  );
};

export default MigrateCustomerModal;
