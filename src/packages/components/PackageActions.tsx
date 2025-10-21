import { Stack, Typography } from "@mui/material";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import CustomDialogMui from "@saleor/components/CustomDialogMui/CustomDialogMui";
import CustomLoader from "@saleor/components/CustomLoader/CustomLoader";
import React from "react";

const StoreProfileActions = ({ openDialog, handleClose, loading }) => {
  const ConfirmationDialog = {
    title: (
      <Typography color={"orange"} variant="h5">
        Confirm!
      </Typography>
    ),
    content() {
      return <Typography variant="h6">{openDialog.message}</Typography>;
    },
    actions() {
      return (
        <Stack
          direction={"row"}
          spacing={2}
          justifyContent={"center"}
          alignItems={"center"}
          sx={{ width: "100%" }}
        >
          <ButtonMui
            onClick={() => {
              openDialog.submit();
            }}
            fullWidth
            buttonType={loading ? "secondary" : "primary"}
            sx={{ height: "50px" }}
          >
            {loading ? <CustomLoader size={25} /> : "Yes"}
          </ButtonMui>
          <ButtonMui
            onClick={openDialog.closeDialog}
            fullWidth
            buttonType={"secondary"}
            sx={{ height: "50px" }}
          >
            Cancel
          </ButtonMui>
        </Stack>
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
      >
        {renderDialogProps().content(openDialog)}
      </CustomDialogMui>
    </>
  );
};

export default StoreProfileActions;
