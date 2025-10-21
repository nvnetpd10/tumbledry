import { Box, Stack, Typography, InputLabel, Grid } from "@mui/material";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import CustomDialogMui from "@saleor/components/CustomDialogMui/CustomDialogMui";
import CustomLoader from "@saleor/components/CustomLoader/CustomLoader";
import React, { ReactNode } from "react";
import InputTextMui from "@saleor/components/InputTextMui/InputTextMui";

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
  handleClose: () => void;
}

const OrderDetailsContainerActions: React.FC<OrderDetailsContainerActionsProps> = ({
  openDialog,
  handleClose
}) => {
  const ConfirmationDialog = {
    title: (
      <Typography variant="h5" fontFamily={"Poppins"} fontWeight={500}>
        {openDialog.title}
      </Typography>
    ),
    content: () => openDialog.message,
    actions: () => (
      <Stack
        direction="row"
        spacing={2}
        justifyContent="space-between"
        alignItems="center"
        sx={{ width: "100%" }}
      >
        <ButtonMui
          onClick={openDialog.closeDialog}
          fullWidth
          buttonType="tertiary"
          sx={{ height: "50px" }}
        >
          Cancel
        </ButtonMui>
        <ButtonMui
          onClick={openDialog.submit}
          fullWidth
          buttonType={openDialog.props?.loading ? "secondary" : "primary"}
          sx={{ height: "50px" }}
        >
          {openDialog.props?.loading ? <CustomLoader size={25} /> : "Yes"}
        </ButtonMui>
      </Stack>
    )
  };

  const WarningDialog = {
    title: (
      <Typography variant="h5" fontFamily={"Poppins"} fontWeight={500}>
        {openDialog.title}
      </Typography>
    ),
    content: () => openDialog.message,
    actions: () => (
      <Stack
        direction="row"
        spacing={2}
        justifyContent="space-between"
        alignItems="center"
        sx={{ width: "100%" }}
      >
        <ButtonMui onClick={handleClose} fullWidth buttonType="primary">
          OK
        </ButtonMui>
      </Stack>
    )
  };

  const PaymentDialog = {
    title: (
      <Typography variant="h5" fontFamily={"Poppins"} fontWeight={500}>
        {openDialog.title}
      </Typography>
    ),
    content: () => (
      <Stack spacing={6}>
        {/* Detail Container */}
        <Stack spacing={2}>
          <Box>
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: "bold",
                textDecoration: "underline",
                fontFamily: "Poppins"
              }}
            >
              # T14787
            </Typography>

            <Typography sx={{ fontWeight: 600, mt: 1, fontFamily: "Poppins" }}>
              Ananya Sharma
            </Typography>
            <Typography sx={{ fontWeight: 600, fontFamily: "Poppins" }}>
              Due Date: 08 Jul 2024
            </Typography>
            <Typography sx={{ fontWeight: 600, fontFamily: "Poppins" }}>
              Order Amount: 850.00
            </Typography>
            <Typography sx={{ fontWeight: 600, fontFamily: "Poppins" }}>
              Advance Paid: 500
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
                  Due Amount: 350
                </Typography>
              </InputLabel>
              <InputTextMui placeholder={"Enter Amount"} />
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
              <Grid container spacing={2}>
                <Grid item sm={1.5} xs={12}>
                  <ButtonMui buttonType="tertiary" fullWidth disabled={true}>
                    Cash
                  </ButtonMui>
                </Grid>
                <Grid item sm={1.5} xs={12}>
                  <ButtonMui buttonType="tertiary" fullWidth disabled={true}>
                    QR
                  </ButtonMui>
                </Grid>
                <Grid item sm={2} xs={12}>
                  <ButtonMui buttonType="tertiary" fullWidth disabled={true}>
                    Card
                  </ButtonMui>
                </Grid>
                <Grid item sm={3} xs={12}>
                  <ButtonMui buttonType="tertiary" fullWidth disabled={true}>
                    Generate QR
                  </ButtonMui>
                </Grid>
                <Grid item sm={4} xs={12}>
                  <ButtonMui buttonType="primary" fullWidth>
                    Send Payment Link
                  </ButtonMui>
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
                  <ButtonMui buttonType="tertiary" fullWidth>
                    Accept Payment
                  </ButtonMui>
                </Grid>
                <Grid item sm={3.5} xs={12}>
                  <ButtonMui buttonType="tertiary" fullWidth>
                    Deliver Items
                  </ButtonMui>
                </Grid>
                <Grid item sm={5} xs={12}>
                  <ButtonMui buttonType="primary" fullWidth>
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
      case "confirmation":
        return ConfirmationDialog;
      case "warning":
        return WarningDialog;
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
        "& .MuiDialog-paper": {
          borderRadius: "20px"
        },
        ...openDialog.props.dialogStyles
      }}
    >
      {renderDialogProps().content()}
    </CustomDialogMui>
  );
};

export default OrderDetailsContainerActions;
