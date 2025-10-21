import { Grid, Stack, SxProps, Theme, Typography } from "@mui/material";
import CustomDialogMui from "@saleor/components/CustomDialogMui/CustomDialogMui";
import CustomLoader from "@saleor/components/CustomLoader/CustomLoader";
import React from "react";

import MapButtonMui from "./MapButtonMui";

interface StoreProfileActionsProps {
  [key: string]: any;
  openMapContainerDialog: any;
  setOpenMapContainerDialog: any;
  handleClose: () => void;
  refetch?: () => void;
  sx?: SxProps<Theme>;
}

const DraftConfirmationDialog = {
  title: null,
  content(openMapContainerDialog) {
    return (
      <>
        <Typography
          variant="h5"
          fontFamily="Inter"
          textAlign="center"
          sx={{ my: 2 }}
        >
          Draft Already Exists
        </Typography>
        <Typography
          variant="subtitle2"
          sx={{
            fontWeight: "normal",
            maxWidth: "30rem",
            textAlign: "center",
            width: "100%"
          }}
          fontFamily="Inter"
        >
          {openMapContainerDialog.message}
        </Typography>
      </>
    );
  },
  actions(openMapContainerDialog) {
    return (
      <Grid
        container
        direction="row"
        alignItems="center"
        sx={{
          mt: 2,
          width: "100%",
          justifyContent: { xs: "center", md: "end" }
        }}
        gap={1}
      >
        <Grid
          item
          xs={11}
          md={4}
          sx={{
            display: "flex",
            justifyContent: "end"
          }}
        >
          <MapButtonMui
            onClick={openMapContainerDialog.closeDialog}
            fullWidth
            buttonType={"secondary"}
            disabled={openMapContainerDialog?.props?.loading}
            sx={{ height: "3rem", width: { xs: "100%", md: "10rem" } }}
          >
            Create New Draft
          </MapButtonMui>
        </Grid>
        <Grid
          item
          xs={11}
          md={6}
          sx={{
            display: "flex",
            justifyContent: "end"
          }}
        >
          <MapButtonMui
            onClick={() => {
              openMapContainerDialog.submit();
            }}
            fullWidth
            buttonType={
              openMapContainerDialog?.props?.loading ? "secondary" : "primary"
            }
            disabled={openMapContainerDialog?.props?.loading}
            sx={{
              height: "3rem",
              width: { xs: "100%", md: "15rem" }
            }}
          >
            {openMapContainerDialog?.props?.loading ? (
              <CustomLoader size={25} />
            ) : (
              "Yes I Confirm, Please proceed"
            )}
          </MapButtonMui>
        </Grid>
      </Grid>
    );
  }
};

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

const StoreProfileContainerActions = ({
  openMapContainerDialog,
  setOpenMapContainerDialog,
  handleClose,
  refetch,
  sx,
  ...props
}: StoreProfileActionsProps) => {
  const renderDialogProps = () => {
    switch (openMapContainerDialog?.dialog) {
      case "draftConfirmation":
        return DraftConfirmationDialog;
      case "confirmation":
        return ConfirmationDialog;
      default:
        return {
          title: null,
          content(openMapContainerDialog) {
            return null;
          },
          actions(openMapContainerDialog) {
            return null;
          }
        };
    }
  };
  return (
    <>
      <CustomDialogMui
        open={openMapContainerDialog?.enable}
        actions={renderDialogProps().actions(openMapContainerDialog)}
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
        {renderDialogProps().content(openMapContainerDialog)}
      </CustomDialogMui>
    </>
  );
};

export default StoreProfileContainerActions;
