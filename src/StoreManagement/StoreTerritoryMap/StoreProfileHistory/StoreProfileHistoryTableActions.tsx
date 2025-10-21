import { Grid, Stack, SxProps, Theme, Typography } from "@mui/material";
import CustomDialogMui from "@saleor/components/CustomDialogMui/CustomDialogMui";
import CustomLoader from "@saleor/components/CustomLoader/CustomLoader";
import React from "react";

import MapButtonMui from "../components/MapButtonMui";

interface DraftTableActionsProps {
  [key: string]: any;
  openDialog: any;
  setOpenDialog: any;
  handleClose: () => void;
  refetch?: () => void;
  sx?: SxProps<Theme>;
}

const ConfirmationDialog = {
  title: null,
  content(openDialog) {
    return (
      <>
        <Typography variant="h6" fontFamily="Inter" textAlign="center">
          {openDialog.message}
        </Typography>
      </>
    );
  },
  actions(openDialog) {
    return (
      <Grid
        container
        alignItems="center"
        sx={{
          mt: 2,
          width: "100%",
          justifyContent: { xs: "center", sm: "end" }
        }}
        direction={{ xs: "column-reverse", sm: "row" }}
        gap={1}
      >
        <Grid
          item
          xs={11}
          sm={3}
          width={{ xs: "100%", sm: "auto" }}
          sx={{
            display: "flex",
            justifyContent: "end"
          }}
        >
          <MapButtonMui
            onClick={openDialog.closeDialog}
            fullWidth
            buttonType={"secondary"}
            disabled={openDialog?.props?.loading}
            sx={{ height: "3rem", width: "100%" }}
          >
            No
          </MapButtonMui>
        </Grid>
        <Grid
          item
          xs={11}
          width={{ xs: "100%", sm: "auto" }}
          sm={3}
          sx={{
            display: "flex",
            justifyContent: "end"
          }}
        >
          <MapButtonMui
            onClick={() => {
              openDialog.submit();
            }}
            fullWidth
            buttonType={openDialog?.props?.loading ? "secondary" : "primary"}
            disabled={openDialog?.props?.loading}
            sx={{
              height: "3rem",
              width: "100%"
            }}
          >
            {openDialog?.props?.loading ? <CustomLoader size={25} /> : "Yes"}
          </MapButtonMui>
        </Grid>
      </Grid>
    );
  }
};

const StoreProfileHistoryTableActions = ({
  openDialog,
  setOpenDialog,
  handleClose,
  refetch,
  sx,
  ...props
}: DraftTableActionsProps) => {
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
        // closeIcon={false}
        backDropClick={false}
        disableEscapeKeyDown
        sx={{
          "& .MuiDialog-paper": {
            borderRadius: "20px"
          },
          ...sx
        }}
        {...props}
      >
        {renderDialogProps().content(openDialog)}
      </CustomDialogMui>
    </>
  );
};

export default StoreProfileHistoryTableActions;
