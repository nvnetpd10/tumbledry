import CheckSvg from "@assets/images/Check.svg";
import { Box, Button, CircularProgress, IconButton, Typography } from "@mui/material";
import { InputLabel } from "@mui/material";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { styled } from "@mui/material/styles";
import { X } from "@phosphor-icons/react";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import React from "react";

import InputTextMui from "../../components/InputTextMui/InputTextMui";

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialogContent-root": {
    padding: theme.spacing(2)
  },
  "& .MuiDialogActions-root": {
    padding: theme.spacing(1)
  },
  "& .MuiDialog-paper": {
    [theme.breakpoints.up("md")]: {
      minWidth: "30rem"
    }
  }
}));
const OrderMarkAsCompleteDialog = ({ handleClose, open, loading }) => (
  <BootstrapDialog
    onClose={handleClose}
    aria-labelledby="customized-dialog-title"
    open={open}
  >
    <DialogTitle
      variant="h5"
      sx={{ mr: 6, p: 2, color: "orange", fontWeight: "bold" }}
      id="customized-dialog-title"
    ></DialogTitle>
    <IconButton
      aria-label="close"
      onClick={handleClose}
      sx={theme => ({
        position: "absolute",
        right: 8,
        top: 8,
        color: theme.palette.grey[500]
      })}
    >
      <X size={20} />
    </IconButton>
    <DialogContent>
      <Box
        marginBottom={2}
        sx={{
          display: "flex",
          alignItems: "center",
          flexDirection: "column",
          width: "100%"
        }}
      >
        <Box>
          {loading ? (
            <CircularProgress size={48} />
          ) : (
            <img src={CheckSvg} height={"100px"} width={"100px"} />
          )}
        </Box>
        <Typography
          color={"orange"}
          sx={{
            fontWeight: 600,
            fontSize: { md: "2rem", sm: "1rem", xs: "1rem" }
          }}
        >
          Marked as Completed
        </Typography>
      </Box>
    </DialogContent>
    <DialogActions>
      <ButtonMui
        buttonType="primary"
        onClick={handleClose}
        sx={{ paddingX: 5, width: "100%", color: "white" }}
      >
       Ok
      </ButtonMui>
    </DialogActions>
  </BootstrapDialog>
);

export default OrderMarkAsCompleteDialog;
