import React from "react";
import { Box, Stack, Typography } from "@mui/material";
import { makeStyles } from "@material-ui/core";
import CustomDialogMui from "@saleor/components/CustomDialogMui/CustomDialogMui";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import { WarningCircle } from "@phosphor-icons/react";

interface ConfirmSavePopUpProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

const useStyles = makeStyles({
  buttonStyling: {
    padding: "0.7rem 0.8rem !important",
    borderRadius: "1rem !important",
    fontSize: "0.95rem !important",
    fontFamily: "Poppins !important"
  },
  cancelButton: {
    backgroundColor: "#fff !important",
    color: "#000 !important",
    border: "1.5px solid #000 !important",
    "&:hover": {
      backgroundColor: "#f5f5f5 !important"
    }
  }
});

const ConfirmSavePopUp: React.FC<ConfirmSavePopUpProps> = ({
  open,
  onClose,
  onConfirm
}) => {
  const classes = useStyles();

  return (
    <CustomDialogMui
      open={open}
      handleClose={onClose}
      title={null}
      sx={{
        "& .MuiPaper-root": {
          borderRadius: "20px",
          border: "2px solid #E0E0E0",
          width: "548px",
          minHeight: "330px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "16px",
          fontFamily: "Poppins",
          boxSizing: "border-box",
          overflow: "hidden"
        }
      }}
      actions={
        <Stack
          direction="row"
          spacing={2}
          justifyContent="center"
          sx={{ width: "100%" }}
        >
          <ButtonMui
            fullWidth
            variant="outlined"
            onClick={onClose}
            className={`${classes.buttonStyling} ${classes.cancelButton}`}
          >
            Cancel
          </ButtonMui>
          <ButtonMui
            fullWidth
            variant="contained"
            onClick={onConfirm}
            className={classes.buttonStyling}
            sx={{ background: "#E77A50" }}
          >
            Yes
          </ButtonMui>
        </Stack>
      }
    >
      <Box
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        flex={1}
        gap={1}
        textAlign="center"
        sx={{ overflowY: "auto" }}
      >
        <WarningCircle size={75} color="#E77A50" weight="fill" />
        <Typography
          variant="h6"
          fontWeight={700}
          sx={{ fontFamily: "Poppins" }}
        >
          Are you sure you want to save?
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ fontFamily: "Poppins", px: 2 }}
        >
          After saving, this will apply to these services across all stores. Are
          you sure you want to save?
        </Typography>
      </Box>
    </CustomDialogMui>
  );
};

export default ConfirmSavePopUp;
