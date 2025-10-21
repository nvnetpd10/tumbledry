import React from "react";
import { Box, Typography } from "@mui/material";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import {
  ClipboardText,
  Image,
  QrCode,
  WhatsappLogo
} from "@phosphor-icons/react";
import OrderDetailsTableActionsSkeleton from "./OrderDetailsTableActionsSkeleton";
import { useOrderLineBulkStatusUpdate } from "../mutations";
import useNotifier from "@saleor/hooks/useNotifier";
import { OrderLineStatusEnum } from "@saleor/types/globalTypes";
import { OrderStatus } from "@saleor/types/globalTypes";
import { useTheme } from "@material-ui/core";

const OrderDetailsTableActions = ({
  orderDataLoading,
  setQrDialogOpen,
  setBillDialogOpen,
  selectedLines,
  orderDataRefetch,
  setOpenDialog,
  handleClose,
  setSelectedLines,
  orderData
}) => {
  const notify = useNotifier();
  const theme = useTheme();
  const [
    bulkOrderLineStatusUpdate,
    { loading: bulkOrderLinesStatusUpdateLoading }
  ] = useOrderLineBulkStatusUpdate({
    onCompleted: result => {
      const error = result?.orderLineBulkStatusUpdate?.orderErrors;
      if (error?.length > 0) {
        notify({
          status: "error",
          text: error[0]?.message,
          defaultMessage: "Error updating Order line status"
        });
        handleClose();
      } else {
        notify({
          status: "success",
          text: "Order Line status updated successfully",
          defaultMessage: "Order Line status updated successfully"
        });
        orderDataRefetch();
        handleClose();
        setSelectedLines([]);
      }
    },

    onError: error => {
      console.error(error);
      notify({
        status: "error",
        text: error.message,
        defaultMessage: "Error updating order Line status"
      });
      orderDataRefetch();
      handleClose();
      setSelectedLines([]);
    }
  });

  function hasAnyNonReadyLine(ids: string[]): boolean {
    return ids.some(id => {
      const line = orderData.order[0].lines.find(line => line.id === id);
      return line && line.status !== OrderStatus.READY;
    });
  }

  const handleDeliveryOnly = () => {
    if (hasAnyNonReadyLine(selectedLines)) {
      setOpenDialog({
        enable: true,
        dialog: "warning",
        title: null,
        message: (
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: "16px",
              lineHeight: 1.5,
              fontFamily: "Poppins"
            }}
          >
            One or more selected lines are not in <strong>Ready</strong> status
          </Typography>
        ),
        submit: handleClose,
        closeDialog: handleClose,
        props: {}
      });
      return;
    }
    setOpenDialog({
      enable: true,
      dialog: "confirmation",
      title: null,
      message: (
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: "16px",
            lineHeight: 1.5,
            fontFamily: "Poppins"
          }}
        >
          Are you sure you want to mark the order line(s) as{" "}
          <strong>Delivered</strong>?
        </Typography>
      ),
      submit: async () => {
        const variables = {
          ids: selectedLines,
          reason: "MARKED AS DELIVERED",
          status: OrderLineStatusEnum.DELIVERED
        };
        await bulkOrderLineStatusUpdate({
          variables
        });
      },
      closeDialog: handleClose,
      props: { loading: bulkOrderLinesStatusUpdateLoading }
    });
  };

  const handleAcceptPayment = () => {
    setOpenDialog({
      enable: true,
      dialog: "payment",
      title: "Accept Payment",
      message: null,
      submit: handleClose,
      closeDialog: handleClose,
      props: {
        order: orderData.order[0],
        dialogStyles: {
          "& .MuiDialog-paper": {
            width: "auto", // allow growing based on content
            maxWidth: "unset", // remove MUI's default 600px max
            [theme.breakpoints.up("md")]: {
              minWidth: "40rem"
            }
          },
          "& .MuiDialogContent-root": {
            maxHeight: "60vh", // enable scrolling
            overflowY: "auto" // enable scrollbar
          }
        }
      }
    });
  };
  React.useEffect(() => {
    setOpenDialog(prev => ({
      ...prev,
      props: {
        ...prev.props,
        loading: bulkOrderLinesStatusUpdateLoading
      }
    }));
  }, [bulkOrderLinesStatusUpdateLoading]);
  return (
    <>
      {orderDataLoading ? (
        <OrderDetailsTableActionsSkeleton />
      ) : (
        <Box sx={{ display: "flex", flexWrap: "wrap" }} gap={2}>
          <ButtonMui
            buttonType="tertiary"
            disabled={true}
            sx={{ fontSize: "0.9rem" }}
            endIcon={<WhatsappLogo size={20} />}
          >
            Send to Whatsapp
          </ButtonMui>
          <ButtonMui
            buttonType="tertiary"
            disabled={true}
            sx={{ fontSize: "0.9rem" }}
            endIcon={<Image size={20} />}
          >
            Send Images
          </ButtonMui>
          <ButtonMui
            buttonType="primary"
            sx={{ fontSize: "0.9rem" }}
            endIcon={<QrCode size={20} />}
            onClick={() => setQrDialogOpen(true)}
          >
            Qr Tags
          </ButtonMui>
          <ButtonMui
            buttonType="primary"
            sx={{ fontSize: "0.9rem" }}
            endIcon={<ClipboardText size={20} />}
            onClick={() => setBillDialogOpen(true)}
          >
            Print Bills
          </ButtonMui>

          <ButtonMui
            buttonType="tertiary"
            disabled={true}
            sx={{ fontSize: "0.9rem" }}
          >
            Resend Payment Link
          </ButtonMui>
          <ButtonMui
            buttonType={selectedLines.length ? "primary" : "tertiary"}
            disabled={!selectedLines.length}
            onClick={handleDeliveryOnly}
            sx={{ fontSize: "0.9rem" }}
          >
            Delivery Only
          </ButtonMui>
          <ButtonMui
            buttonType="primary"
            sx={{ fontSize: "0.9rem" }}
            onClick={handleAcceptPayment}
          >
            Accept Payment
          </ButtonMui>
          <ButtonMui
            buttonType="primary"
            onClick={handleAcceptPayment}
            sx={{ fontSize: "0.9rem" }}
          >
            Deliver & Accept Payment
          </ButtonMui>
        </Box>
      )}
    </>
  );
};

export default OrderDetailsTableActions;
