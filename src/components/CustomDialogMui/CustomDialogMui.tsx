import { useTheme } from "@material-ui/core";
import {
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton
} from "@mui/material";
import { styled } from "@mui/system";
import { X } from "@phosphor-icons/react";
import React, { ReactNode } from "react";

const BootstrapDialog = styled(Dialog)(() => {
  const theme = useTheme();
  return {
    "& .MuiDialogContent-root": {
      // padding: theme.spacing(2),
      maxHeight: "60vh", // enable scrolling
      overflowY: "auto", // enable scrollbar

      // custom scrollbar styles
      "&::-webkit-scrollbar": {
        width: 8,
        height: 8
      },
      "&::-webkit-scrollbar-track": {
        // backgroundColor: "#D9D9D9",
        borderRadius: 8,
        padding: "8px 0"
      },
      "&::-webkit-scrollbar-thumb": {
        backgroundColor: theme.palette.primary.main,
        borderRadius: 8,
        paddingTop: "8px"
      }
    },

    "& .MuiDialogActions-root": {
      padding: theme.spacing(1)
    },

    "& .MuiDialog-paper": {
      [theme.breakpoints.up("md")]: {
        minWidth: "30rem"
      }
    }
  };
});

interface CustomDialogMuiProps {
  open: boolean;
  handleClose: () => void;
  title?: ReactNode;
  children?: ReactNode;
  actions?: ReactNode;
  closeIcon?: boolean;
  backDropClick?: boolean;
}

const CustomDialogMui: React.FC<CustomDialogMuiProps> = ({
  open,
  handleClose,
  title,
  children,
  actions,
  closeIcon = true,
  backDropClick = true,
  ...props
}) => {
  const handleDialogClose = (
    event: unknown,
    reason: "backdropClick" | "escapeKeyDown"
  ) => {
    if (reason === "backdropClick" && !backDropClick) {
      return;
    }
    handleClose();
  };
  return (
    <BootstrapDialog
      onClose={handleDialogClose}
      aria-labelledby="customized-dialog-title"
      open={open}
      {...props}
    >
      <DialogTitle id="customized-dialog-title" sx={{ paddingRight: 5, fontWeight: 600, fontSize: "1.125rem", color: "#000000 !important" }}>
        {title}
      </DialogTitle>
      {closeIcon && (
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
          <X size={20} color="#000" weight="bold"/>
        </IconButton>
      )}
      {children && <DialogContent>{children}</DialogContent>}
      {actions && <DialogActions>{actions}</DialogActions>}
    </BootstrapDialog>
  );
};

export default CustomDialogMui;
