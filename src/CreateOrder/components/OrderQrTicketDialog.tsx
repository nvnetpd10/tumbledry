import React, { useEffect, useState } from "react";
import {
  DialogTitle,
  DialogContent,
  IconButton,
  DialogActions
} from "@mui/material";
import { X } from "@phosphor-icons/react";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import HtmlRenderer from "@saleor/components/HtmlRenderer/HtmlRenderer";
import useUser from "@saleor/hooks/useUser";
import dateFormatter from "@saleor/utils/dateFormatter";
import generateQrBase64 from "@saleor/utils/generateQrBase64";
import { styled } from "@mui/material/styles";
import Dialog from "@mui/material/Dialog";
import printHtml from "../../utils/printHtml";
import { generateQrTagString } from "../../utils/qrString";
const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialogContent-root": { padding: theme.spacing(2) },
  "& .MuiDialogActions-root": { padding: theme.spacing(1) }
}));

const OrderQrTicketDialog = ({ handleClose, open, orders = [] }) => {
  const {
    store: { clientCode, clientName }
  } = useUser();

  const [qrTagString, setQrTagString] = useState<string>("");

  useEffect(() => {
    const loadQr = async () => {
      if (orders.length === 0) return;

      const html = await generateQrTagString(
        orders,
        clientName,
        clientCode,
        dateFormatter
      );
      setQrTagString(html);
    };

    loadQr();
  }, [orders]);

  const handlePrint = () => {
    if (qrTagString) {
      printHtml(qrTagString);
    }
  };

  return (
    <BootstrapDialog onClose={handleClose} open={open} disableScrollLock>
      <DialogTitle
        variant="h5"
        sx={{ m: 0, p: 2, color: "orange", fontWeight: "bold" }}
      >
        Qr Ticket
      </DialogTitle>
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
      <DialogContent dividers>
        {qrTagString ? (
          <HtmlRenderer htmlString={qrTagString} />
        ) : (
          <p>Generating QR...</p>
        )}
      </DialogContent>
      <DialogActions sx={{ justifyContent: "center" }}>
        <ButtonMui
          buttonType="primary"
          onClick={handlePrint}
          sx={{ paddingX: 5 }}
          disabled={!qrTagString}
        >
          Print
        </ButtonMui>
      </DialogActions>
    </BootstrapDialog>
  );
};
export default OrderQrTicketDialog;
