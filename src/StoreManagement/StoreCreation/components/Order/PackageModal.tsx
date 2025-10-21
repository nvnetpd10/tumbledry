import { Box, Stack, Typography } from "@mui/material";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import CustomDialogMui from "@saleor/components/CustomDialogMui/CustomDialogMui";
import CustomLoader from "@saleor/components/CustomLoader/CustomLoader";
import React from "react";
import StoreCreatedOrangeTick from "@saleor/_assets/svgIcons/StoreCreatedOrangeTick";
import useNavigator from "@saleor/hooks/useNavigator";

const StoreCreationActions = ({ openDialog, sx, handleClose, loading }) => {
  const ConfirmationDialog = {
    // title: (
    //   <Typography color={"orange"} variant="h5">
    //     Confirm!
    //   </Typography>
    // ),
    content() {
      //   return <Typography variant="h6">{openDialog.message}</Typography>;
    },
    actions() {
      const navigate = useNavigator();

      return (
        <Box
          marginBottom={2}
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          <Box
            height="8rem"
            width="8rem"
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            <StoreCreatedOrangeTick />
          </Box>
          <Typography
            variant="h6"
            fontFamily={"Poppins"}
            fontWeight="600"
            sx={{ marginTop: "1rem", marginBottom: "0.5rem" }}
          >
            Submitted Successfully
          </Typography>
          <Typography
            fontWeight="400"
            fontFamily={"Poppins"}
            sx={{ textAlign: "center", justifyContent: "center" }}
          >
            You’ve submitted the form on{" "}
            <span style={{ fontWeight: 700 }}>18 jun 2025</span> hence it will
            be your pre launch date
          </Typography>
          <Typography
            sx={{
              fontWeight: 800,
              fontSize: 16,
              fontFamily: "Poppins",
              color: "#E77A50",
              textAlign: "center",
              marginTop: "1rem"
            }}
          >
            Pre Launch Date : 18 jun 2025
          </Typography>

          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              marginTop: "2rem"
            }}
          >
            <ButtonMui
              sx={{ paddingHorizontal: 2, paddingVertical: 1.5 }}
              onClick={() => navigate("/")}
            >
              Back to Home
            </ButtonMui>
          </Box>
        </Box>
      );
    }
  };
  const renderDialogProps = () => {
    switch (openDialog?.dialog) {
      case "confirmation":
        return ConfirmationDialog;
      default:
        return {
          title: null,
          content(openDialog) {
            return null;
          },
          actions(openDialog) {
            return null;
          }
        };
    }
  };

  return (
    <>
      <CustomDialogMui
        open={openDialog?.enable}
        actions={renderDialogProps().actions(openDialog)}
        title={renderDialogProps().title}
        handleClose={handleClose}
        sx={{
          "& .MuiDialog-paper": {
            ...openDialog?.paperProps
          },
          ...sx
        }}
      >
        {renderDialogProps().content(openDialog)}
      </CustomDialogMui>
    </>
  );
};

export default StoreCreationActions;
