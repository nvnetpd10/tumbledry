import { Box, Stack, Typography } from "@mui/material";
import React from "react";
import DialogMui from "@saleor/components/DialogMui/DialogMui";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import CheckSvg from "@assets/images/Check.svg";
import useRouter from "use-react-router";

export const RoleAction = ({ row }) => {
  const [openDialog, setOpenDialog] = React.useState({
    enable: false,
    dialog: ""
  });

  const { history } = useRouter();

  const handleClose = () => {
    setOpenDialog({
      enable: false,
      dialog: ""
    });
  };

  function DialogBox(openDialog, handleClose) {
    if (openDialog?.dialog === "default") {
      return (
        <Box
          marginBottom={2}
          sx={{
            display: "flex",
            alignItems: "center",
            flexDirection: "column",
            width: "100%"
          }}
        >
          <img src={CheckSvg} height={"100px"} width={"100px"} />
          <Typography
            color={"orange"}
            sx={{
              fontWeight: 600,
              marginTop:"1rem",
              fontSize: { md: "1.5rem", sm: "1rem", xs: "1rem" },
              textAlign: "center"
            }}
          >
            Default Permissions set successfully
          </Typography>
        </Box>
      );
    }
    return (
      <Box sx={{ padding: "0.5rem 1rem 2rem 1rem" }}>
        <Typography
          variant="h2"
          sx={{
            color: "#FCBC0C",
            fontSize: "22px",
            fontWeight: 700,
            width: "90%",
            textAlign: "center"
          }}
        >
          Are you sure to delete this Role?
        </Typography>
        <Stack
          direction={"row"}
          spacing={2}
          justifyContent={"center"}
          alignItems={"center"}
          sx={{ margin: "4rem auto auto auto", maxWidth: "80%" }}
        >
          <ButtonMui
            onClick={handleClose}
            sx={{ color: "#fff" }}
            fullWidth
            buttonType={"primary"}
          >
            Yes
          </ButtonMui>
          <ButtonMui onClick={handleClose} fullWidth buttonType={"secondary"}>
            Cancel
          </ButtonMui>
        </Stack>
      </Box>
    );
  }

  return (
    <Box>
      <DialogMui openDialog={openDialog?.enable} onClose={handleClose}>
        {DialogBox(openDialog, handleClose)}
      </DialogMui>
      <Stack direction={"row"} spacing={2}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontWeight: 600,
            cursor: "pointer"
          }}
          marginLeft="5px"
          onClick={() => {
            setOpenDialog({
              enable: true,
              dialog: "default"
            });
          }}
        >
          Set Default Permissions
        </Typography>
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontWeight: 600,
            cursor: "pointer"
          }}
          marginLeft="5px"
          onClick={() => {
            history.push(
              `/admin/roles-permissions/permissions?filter=${row.role}`
            );
          }}
        >
          Edit
        </Typography>
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontWeight: 600,
            cursor: "pointer",
            color: "#FF5858"
          }}
          marginLeft="5px"
          onClick={() => {
            setOpenDialog({
              enable: true,
              dialog: "delete"
            });
          }}
        >
          Delete
        </Typography>
      </Stack>
    </Box>
  );
};
