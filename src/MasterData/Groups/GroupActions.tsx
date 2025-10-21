import { Box, CircularProgress, Stack, Typography } from "@mui/material";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import CustomDialogMui from "@saleor/components/CustomDialogMui/CustomDialogMui";
import CustomLoader from "@saleor/components/CustomLoader/CustomLoader";
import React from "react";
import StoreCreatedOrangeTick from "@saleor/_assets/svgIcons/StoreCreatedOrangeTick";
import DeleteIcon from "@saleor/_assets/svgIcons/DeleteIcon";
import useNavigator from "@saleor/hooks/useNavigator";

const GroupActions = ({
  openDialog,
  sx,
  handleClose,
  loading,
  deleteGroupAction
}) => {
  const ConfirmationDialog = {
    content() {},
    actions() {
      const navigate = useNavigator();

      return (
        <Box
          marginBottom={2}
          margin={2}
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          <Box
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
            fontSize="20px"
            fontWeight="600"
            color="#000 !important"
            sx={{ marginTop: "1rem", marginBottom: "0.5rem" }}
          >
            Group Created Successfully
          </Typography>
          <Typography
            fontWeight="400"
            fontSize="14px"
            fontFamily={"Poppins"}
            color="#000 !important"
            sx={{ textAlign: "center", justifyContent: "center" }}
          >
            Group is now available for Packages creation
          </Typography>

          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              marginTop: "2rem"
            }}
          >
            <ButtonMui
              sx={{ paddingHorizontal: 2, paddingVertical: 1.5 , fontWeight:"600", fontSize:"14px",color :"#fff", fontFamily:"poppins"}}
              onClick={() => navigate("/")}
            >
              Back to Home
            </ButtonMui>
          </Box>
        </Box>
      );
    }
  };

  const DeleteGroupDialog = {
    content() {},
    actions() {
      const navigate = useNavigator();

      return (
        <Box
          marginBottom={2}
          margin={2}
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            <DeleteIcon />
          </Box>
          <Typography
            variant="h6"
            fontFamily={"Poppins"}
            fontSize="20px"
            fontWeight="600"
            color="#000 !important"
            sx={{ marginTop: "1rem", marginBottom: "0.5rem" }}
          >
            Delete Group?
          </Typography>
          <Typography
            fontWeight="400"
            fontSize="14px"
            fontFamily={"Poppins"}
            color="#000 !important"
            sx={{ textAlign: "center", justifyContent: "center" }}
          >
            Are You sure You want delete this group
          </Typography>

          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: "2rem",
              flexDirection: "row",
              gap: "1rem",
              width: "100%"
            }}
          >
            <ButtonMui
              sx={{
                paddingHorizontal: 2,
                paddingVertical: 1.5,
                width: "233px",
                height: "45px",
                backgroundColor: "#fff !important",
                border: "1px solid #000 !important",
                color: "#000 !important",
                fontWeight: "600 !important",
                fontSize: "14px !important",
                fontFamily: "poppins !important"
              }}
              onClick={() => handleClose()}
            >
              Cancel
            </ButtonMui>
            <ButtonMui
              sx={{
                paddingHorizontal: 2,
                paddingVertical: 1.5,
                width: "233px",
                height: "45px",
                fontWeight: "600 !important",
                fontSize: "14px !important",
                fontFamily: "poppins !important"
              }}
              onClick={() => {
                // Call the delete function passed from the parent
                if (openDialog.submit) {
                  openDialog.submit();
                }
              }}
              disabled={loading}
            >
              {loading ? (
                <CircularProgress size={20} sx={{ color: "#fff" }} />
              ) : (
                "Confirm"
              )}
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
      case "deleteGroup":
        return DeleteGroupDialog;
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

export default GroupActions;
