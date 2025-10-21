import { Box, Stack, Typography } from "@mui/material";
import { CalendarToday } from "@mui/icons-material";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import CustomDialogMui from "@saleor/components/CustomDialogMui/CustomDialogMui";
import React, { ReactNode, useEffect, useState, useRef } from "react";
import { makeStyles } from "@material-ui/core";
import { Moment } from "moment-timezone";
import { useHistory } from "react-router-dom";
import DotTick from "../../_assets/svgIcons/DotTick";

interface OpenDialogProps {
  enable: boolean;
  title?: string | null;
  message?: string | null | ReactNode;
  dialog: string | null;
  submit?: () => void;
  closeDialog?: () => void;
  props?: Record<string, any>;
}

interface GarmentCreatedPopUpProps {
  openDialog: OpenDialogProps;
  setOpenDialog: React.Dispatch<React.SetStateAction<OpenDialogProps>>;
  handleClose: () => void;
}

const useStyles = makeStyles({
  buttonStyling: {
    padding: "0.5rem 0.1rem !important",
    borderRadius: "0.7rem !important"
  }
});

const GarmentCreatedPopUp: React.FC<GarmentCreatedPopUpProps> = ({
  openDialog,
  setOpenDialog,
  handleClose
}) => {
  const classes = useStyles();
  const history = useHistory();

  const PaymentSuccessDialog = {
    title: null,
    content: () => (
      <Box sx={{ textAlign: "center", py: 0, fontFamily: "Poppins" }}>
        <Box
          sx={{
            width: 130,
            height: 130,
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mx: "auto",
            mb: 1
          }}
        >
          <DotTick />
        </Box>

        <Typography
          fontSize={"20px"}
          fontWeight={600}
          gutterBottom
          sx={{ fontFamily: "Poppins", color: "rgb(0,0,0,1)" }}
        >
          Garment Created Successfully
        </Typography>

        <Typography
          fontSize={"14px"}
          fontWeight={400}
          color="text.secondary"
          gutterBottom
          sx={{ fontFamily: "Poppins", color: "rgba(50, 49, 48, 1)" }}
        >
          Loreum Epsum lorem epsum
        </Typography>

        {/* ✅ Buttons row */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mt: 2,
            px: 2
          }}
        >
          <ButtonMui
            className={classes.buttonStyling}
            sx={{
              px: 4,
              backgroundColor: "white",
              "&:hover": { backgroundColor: "white" },
              fontSize: "14px !important",
              lineHeight: 1.3,
              fontWeight: 600,
              border: "1px solid rgb(0,0,0,1)",
              minWidth: "80px",
              minHeight: "45px",
              borderRadius: "10px",
              fontFamily: "Poppins",
              color: "rgb(0,0,0,1)"
            }}
            onClick={handleClose}
          >
            Go Back
          </ButtonMui>

          <ButtonMui
            buttonType="primary"
            sx={{
              backgroundColor: "rgba(231, 122, 80, 1)",
              "&:hover": { backgroundColor: "rgba(231, 122, 80, 1)" },
              px: 4,
              fontSize: "14px !important",
              lineHeight: 1.3,
              fontWeight: 600,
              minWidth: "160px",
              minHeight: "45px",
              borderRadius: "10px",
              fontFamily: "Poppins",
              padding: "0.5rem 0.4rem !important"
            }}
            onClick={() => {
              window.location.href =
                "/master-data/garments-management/add-garment";
            }}
          >
            Add New Garment
          </ButtonMui>
        </Box>
      </Box>
    ),
    actions: () => null
  };

  const renderDialogProps = () => {
    switch (openDialog?.dialog) {
      case "paymentSuccess":
        return PaymentSuccessDialog;

      default:
        return {
          title: null,
          content: () => null,
          actions: () => null
        };
    }
  };

  const getDialogStyles = () => {
    switch (openDialog?.dialog) {
      case "paymentSuccess":
        return {
          "& .MuiPaper-root": {
            borderRadius: "24px",
            border: "2px solid #E7E7E7",
            width: "480px",
            maxWidth: "499px",
            height: "auto",
            minHeight: "unset",
            maxHeight: "80vh",
            display: "flex",
            flexDirection: "column",
            p: 0
          },
          "& .MuiDialogContent-root": {
            flex: "unset",
            overflowY: "visible",
            paddingTop: "1.5rem",
            paddingBottom: "1.5rem",
            paddingLeft: 0,
            paddingRight: 0
          }
        };
      default:
        return {};
    }
  };

  return (
    <CustomDialogMui
      open={openDialog?.enable}
      actions={renderDialogProps().actions()}
      title={renderDialogProps().title}
      handleClose={handleClose}
      sx={{
        ...getDialogStyles()
      }}
    >
      {renderDialogProps().content()}
    </CustomDialogMui>
  );
};

export default GarmentCreatedPopUp;
