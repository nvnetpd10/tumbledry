import { Box, Stack, Typography } from "@mui/material";
import { Trash } from "@phosphor-icons/react";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import CustomDialogMui from "@saleor/components/CustomDialogMui/CustomDialogMui";
import React, { useState } from "react";

const MessageDeleteDialog = {
  title: (
    <Typography color={"orange"}>
      Are you sure want to delete the message?
    </Typography>
  ),
  content: null,
  handleSubmit() {
    console.log("message delete action performed");
  },
  handleClose(setOpenDialog) {
    return () =>
      setOpenDialog({
        enable: false,
        dialog: ""
      });
  },
  actions(setOpenDialog) {
    // Define the function here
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
            this.handleSubmit();
            this.handleClose(setOpenDialog)();
          }}
          fullWidth
          buttonType={"primary"}
        >
          Yes
        </ButtonMui>
        <ButtonMui
          onClick={() => this.handleClose(setOpenDialog)()} // Use captured reference
          fullWidth
          buttonType={"secondary"}
        >
          Cancel
        </ButtonMui>
      </Stack>
    );
  }
};
const PromotionalMessageConfigurationActions = ({ row }) => {
  const [openDialog, setOpenDialog] = React.useState({
    enable: false,
    dialog: ""
  });

  const renderDialogProps = () => {
    switch (openDialog?.dialog) {
      case "delete":
        return MessageDeleteDialog;
      default:
        return {
          title: null,
          handleSubmit() {
            return null;
          },
          handleClose() {
            return null;
          },
          content: null,
          actions() {
            return null;
          }
        };
    }
  };

  return (
    <>
      <Stack
        direction="row"
        gap={2}
        sx={{
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        {row?.actions?.map(action => {
          if (action.key === "delete") {
            return (
              <Trash
                size={25}
                weight="fill"
                onClick={() => {
                  setOpenDialog({
                    enable: true,
                    dialog: "delete"
                  });
                }}
                style={{ cursor: "pointer" }}
              />
            );
          }
          return null;
        })}
      </Stack>
      <CustomDialogMui
        open={openDialog?.enable}
        actions={renderDialogProps().actions(setOpenDialog)}
        title={renderDialogProps().title}
        handleClose={renderDialogProps().handleClose(setOpenDialog)}
      >
        {renderDialogProps().content}
      </CustomDialogMui>
    </>
  );
};

export default PromotionalMessageConfigurationActions;
