import React from "react";
import { Box, Typography, Grid } from "@mui/material";
import CustomDialogMui from "@saleor/components/CustomDialogMui/CustomDialogMui";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import { NewCheckedSvg } from "@saleor/_assets/svgIcons/NewCheckedSvg";
import { useHistory } from "react-router";

const CustomerTransferModal = ({ open, handleClose, redirectionId }) => {
  const history = useHistory();
  return (
    <CustomDialogMui
      open={open}
      handleClose={handleClose}
      sx={{ "& .MuiDialog-paper": { borderRadius: "1rem !important" } }}
      actions={
        <Box sx={{ px: 2, pb: 2, width: "100%" }}>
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
                onClick={() =>
                  history.push(`/customers/profile/${redirectionId}`, {
                    from: "customer-migration-modal"
                  })
                }
              >
                View Customer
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
                buttonType="primary"
                onClick={() => history.push(`/create-orders/${redirectionId}`)}
              >
                Create Order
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
            height: "8rem",
            width: "8rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mb: 2
          }}
        >
          <NewCheckedSvg />
        </Box>

        <Typography fontSize="1.25rem" fontWeight={600} gutterBottom>
          Customer Transferred Successfully
        </Typography>
      </Box>
    </CustomDialogMui>
  );
};

export default CustomerTransferModal;
