import { Box, Stack, Typography, InputLabel, Grid } from "@mui/material";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import CustomDialogMui from "@saleor/components/CustomDialogMui/CustomDialogMui";
import CustomLoader from "@saleor/components/CustomLoader/CustomLoader";
import React, { ReactNode, useEffect, useState } from "react";
import InputTextMui from "@saleor/components/InputTextMui/InputTextMui";
import { makeStyles } from "@material-ui/core";
import { set } from "lodash";
import moment from "moment-timezone";

interface OpenDialogProps {
  enable: boolean;
  title: string | null;
  message: string | null | ReactNode;
  dialog: string | null;
  submit: () => void;
  closeDialog: () => void;
  props: Record<string, any>; // allows any object with string keys
}

interface OrderDetailsContainerActionsProps {
  openDialog: OpenDialogProps;
  setOpenDialog: React.Dispatch<React.SetStateAction<OpenDialogProps>>;
  handleClose: () => void;
}

const useStyles = makeStyles({
  buttonStyling: {
    padding: "0.5rem 0.1rem !important",
    borderRadius: "0.7rem !important",
    fontSize: "0.9rem !important"
    // width: "5rem"
  }
});

const OrderManagementActions: React.FC<OrderDetailsContainerActionsProps> = ({
  openDialog,
  setOpenDialog,
  handleClose
}) => {
  const classes = useStyles();
  const [sentAppearance, setSentAppearance] = useState(false)
  

  // React.useEffect(() => {
  //   setAmount(Math.round(openDialog.props?.order?.totalBalance?.amount));
  // }, [openDialog]);


  //   const ConfirmationDialog = {
  //     title: (
  //       <Typography variant="h5" fontFamily={"Poppins"} fontWeight={500}>
  //         {openDialog.title}
  //       </Typography>
  //     ),
  //     content: () => openDialog.message,
  //     actions: () => (
  //       <Stack
  //         direction="row"
  //         spacing={2}
  //         justifyContent="space-between"
  //         alignItems="center"
  //         sx={{ width: "100%" }}
  //       >
  //         <ButtonMui
  //           onClick={openDialog.closeDialog}
  //           fullWidth
  //           buttonType="tertiary"
  //           sx={{ height: "50px" }}
  //         >
  //           Cancel
  //         </ButtonMui>
  //         <ButtonMui
  //           onClick={openDialog.submit}
  //           fullWidth
  //           buttonType={openDialog.props?.loading ? "secondary" : "primary"}
  //           sx={{ height: "50px" }}
  //         >
  //           {openDialog.props?.loading ? <CustomLoader size={25} /> : "Yes"}
  //         </ButtonMui>
  //       </Stack>
  //     )
  //   };

  //   const WarningDialog = {
  //     title: (
  //       <Typography variant="h5" fontFamily={"Poppins"} fontWeight={500}>
  //         {openDialog.title}
  //       </Typography>
  //     ),
  //     content: () => openDialog.message,
  //     actions: () => (
  //       <Stack
  //         direction="row"
  //         spacing={2}
  //         justifyContent="space-between"
  //         alignItems="center"
  //         sx={{ width: "100%" }}
  //       >
  //         <ButtonMui onClick={handleClose} fullWidth buttonType="primary">
  //           OK
  //         </ButtonMui>
  //       </Stack>
  //     )
  //   };

  function handleAmountChange(e) {
    e.preventDefault();
    const value = e.target.value;
    const num = Number(value);
    if (!isNaN(num)) {
      setOpenDialog(prev => ({...prev, props: {
        ...prev.props,
        amount: num
      }}))
      
      // (prev => ({
      //   ...prev,
      //   amount: num
      // }))

    }
  }

  const PaymentDialog = {
    title: (
      <Typography variant="h5" fontFamily={"Poppins"} fontWeight={500}>
        {openDialog.title}
      </Typography>
    ),
    content: () => (
      <Stack spacing={1}>
        {/* Detail Container */}
        <Stack spacing={1}>
          <Box>
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: "bold",
                textDecoration: "underline",
                fontFamily: "Poppins"
              }}
            >
              {openDialog.props?.order.number}
            </Typography>

            <Typography sx={{ fontWeight: 600, mt: 1, fontFamily: "Poppins" }}>
              {openDialog.props?.order.user.firstName}{" "}
              {openDialog.props?.order.user.lastName}
            </Typography>
            <Typography sx={{ fontWeight: 600, fontFamily: "Poppins" }}>
              Due Date:{" "}
              {moment(openDialog.props?.order.deliveryDate).format(
                "DD-MM-YYYY"
              )}
            </Typography>
            <Typography sx={{ fontWeight: 600, fontFamily: "Poppins" }}>
              Order Amount: {openDialog.props?.order.totalNetAmount}
            </Typography>
            <Typography sx={{ fontWeight: 600, fontFamily: "Poppins" }}>
              Advance Paid: {Math.round(openDialog.props?.order.capturedAmount)}
            </Typography>
          </Box>
          {/* Payment Type Box */}
          <Box gap={2} display={"flex"} flexDirection={"column"}>
            {/* Amount Field */}
            <Box>
              <InputLabel
                sx={{ justifyContent: "space-between", display: "flex" }}
              >
                <Typography
                  sx={{
                    fontWeight: "bold",
                    color: "black",
                    fontFamily: "Poppins"
                  }}
                >
                  Amount
                </Typography>
                <Typography
                  sx={{
                    fontWeight: "bold",
                    color: "error.main",
                    fontFamily: "Poppins"
                  }}
                >
                  Due Amount:{" "}
                  {Math.round(openDialog.props?.order?.totalBalance?.amount)}
                </Typography>
              </InputLabel>
              <InputTextMui
                placeholder={"Enter Amount"}
                value={openDialog.props.amount}
                onChange={handleAmountChange}
              />
            </Box>
            {/* Payment Buttons */}
            <Box>
              <InputLabel>
                <Typography
                  sx={{
                    fontWeight: "bold",
                    color: "black",
                    fontFamily: "Poppins"
                  }}
                >
                  PAY AS
                </Typography>
              </InputLabel>
              <Grid container spacing={1}>
                <Grid item sm={2.3} xs={12}>
                  <ButtonMui
                    buttonType="tertiary"
                    fullWidth
                    disabled={true}
                    className={classes.buttonStyling}
                  >
                    Cash
                  </ButtonMui>
                </Grid>
                <Grid item sm={2.2} xs={12}>
                  <ButtonMui
                    buttonType="tertiary"
                    fullWidth
                    disabled={true}
                    className={classes.buttonStyling}
                  >
                    QR
                  </ButtonMui>
                </Grid>
                <Grid item sm={2.2} xs={12}>
                  <ButtonMui
                    buttonType="tertiary"
                    disabled={true}
                    fullWidth
                    className={classes.buttonStyling}
                  >
                    Card
                  </ButtonMui>
                </Grid>
                <Grid item sm={2.2} xs={12}>
                  <ButtonMui
                    buttonType="tertiary"
                    disabled={true}
                    fullWidth
                    className={classes.buttonStyling}
                  >
                    Generate QR
                  </ButtonMui>
                </Grid>
                <Grid item sm={3} xs={12}>
                  <ButtonMui
                    buttonType="primary"
                    fullWidth
                    className={classes.buttonStyling}
                    onClick={() => {
                       setSentAppearance(!sentAppearance);
                    }}
                  >
                    Send Payment Link
                  </ButtonMui>
                  {sentAppearance && (
                    <Grid item xs={12}>
                      <Typography
                        variant="subtitle2"
                        color={"success.light"}
                        fontWeight={"bolder"}
                      >
                        Sent!
                      </Typography>
                    </Grid>
                  )}
                </Grid>
              </Grid>
            </Box>
          </Box>
        </Stack>
        <Stack spacing={2}>
          {/* Note and Payment Buttons */}
          <Box gap={2} display={"flex"} flexDirection={"column"}>
            {/* Amount Field */}
            <Box>
              <InputLabel>
                <Typography
                  sx={{
                    fontWeight: "bold",
                    color: "black",
                    fontFamily: "Poppins"
                  }}
                >
                  Payment Note
                </Typography>
              </InputLabel>
              <InputTextMui
                multiline
                minRows={2}
                placeholder={"Enter Payment Note"}
              />
            </Box>
            {/* Payment Buttons */}
            <Box>
              <Grid container spacing={2}>
                <Grid item sm={3.5} xs={12}>
                  <ButtonMui
                    buttonType="tertiary"
                    fullWidth
                    className={classes.buttonStyling}
                  >
                    Accept Payment
                  </ButtonMui>
                </Grid>
                <Grid item sm={3.5} xs={12}>
                  <ButtonMui
                    buttonType="tertiary"
                    fullWidth
                    className={classes.buttonStyling}
                  >
                    Deliver Items
                  </ButtonMui>
                </Grid>
                <Grid item sm={5} xs={12}>
                  <ButtonMui
                    buttonType="primary"
                    fullWidth
                    className={classes.buttonStyling}
                  >
                    Deliver & Accept Payment
                  </ButtonMui>
                </Grid>
              </Grid>
            </Box>
          </Box>
        </Stack>
      </Stack>
    ),
    actions: () => null
  };
  const renderDialogProps = () => {
    switch (openDialog?.dialog) {
      //   case "confirmation":
      //     return ConfirmationDialog;
      //   case "warning":
      //     return WarningDialog;
      case "payment":
        return PaymentDialog;
      default:
        return {
          title: null,
          content: () => null,
          actions: () => null
        };
    }
  };

  return (
    <CustomDialogMui
      open={openDialog?.enable}
      actions={renderDialogProps().actions()}
      title={renderDialogProps().title}
      handleClose={handleClose}
      sx={{
        "& .MuiPaper-root": {
          borderRadius: "20px",
          border: "2px solid #E7E7E7"
          //   minWidth: { md: "40rem" }
        },
        ...openDialog.props.dialogStyles
      }}
    >
      {renderDialogProps().content()}
    </CustomDialogMui>
  );
};

export default OrderManagementActions;
