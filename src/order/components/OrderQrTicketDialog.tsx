import { IconButton } from "@mui/material";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { styled } from "@mui/material/styles";
import { X } from "@phosphor-icons/react";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import React, { useEffect, useState } from "react";
import HtmlRenderer from "@saleor/components/HtmlRenderer/HtmlRenderer";
import useUser from "@saleor/hooks/useUser";
import dateFormatter from "@saleor/utils/dateFormatter";
import generateQrBase64 from "@saleor/utils/generateQrBase64";
import printHtml from "../../utils/printHtml";
import { generateQrTagStringLite } from "../../utils/qrString";

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialogContent-root": {
    padding: theme.spacing(2)
  },
  "& .MuiDialogActions-root": {
    padding: theme.spacing(1)
  }
}));

const OrderQrTicketDialog = ({
  handleClose,
  open,
  selectedRow,
  parentOrderData,
  ...props
}) => {
  const {
    store: { clientCode, clientName }
  } = useUser();

  const isLineOnly = selectedRow && !Array.isArray(selectedRow?.lines);
  const lines = isLineOnly ? [selectedRow] : selectedRow?.lines || [];
  const order = isLineOnly ? parentOrderData || {} : selectedRow;

  const [QrTagString, setQrTagString] = useState<string>("");

    useEffect(() => {
      const loadQr = async () => {
        const html = await generateQrTagStringLite(
          order,
          lines,
          clientName,
          clientCode,
          isLineOnly,
          dateFormatter
        );
        setQrTagString(html);
      };
  
      loadQr();
    }, [order]);

  const handlePrint = () => {
    if (QrTagString) printHtml(QrTagString);
  };

  return (
    <BootstrapDialog
      onClose={handleClose}
      open={open}
      {...props}
      sx={{
        "& .MuiPaper-root": {
          borderRadius: "20px !important",
          border: "2px solid #E7E7E7 !important",
          maxWidth: "28rem",
          scrollbarColor: "#E77A50 !important"
          //   minWidth: { md: "40rem" }
        }
      }}
      
    >
      {/* <DialogTitle
        variant="h5"
        sx={{ m: 0, p: 2, color: "orange", fontWeight: "bold" }}
      >
        Qr Ticket
      </DialogTitle> */}
      <IconButton
        aria-label="close"
        onClick={handleClose}
        sx={theme => ({
          position: "absolute",
          right: 8,
          top: 8,
          color: theme.palette.grey[700]
        })}
      >
        <X size={20} />
      </IconButton>
      <DialogContent
        dividers
        sx={{
          scrollbarColor: "#E77A50 #F5F5F5", // ✅ thumb color + track color
          "&::-webkit-scrollbar": {
            width: "6px"
          },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: "transparent",
            borderRadius: "8px"
          },
          "&::-webkit-scrollbar-track": {
            backgroundColor: "#F5F5F5"
          }
        }}
      >
        {QrTagString ? (
          <HtmlRenderer htmlString={QrTagString} />
        ) : (
          <p>Generating QR...</p>
        )}
      </DialogContent>
      <DialogActions sx={{ justifyContent: "center" }}>
        <ButtonMui
          buttonType="primary"
          onClick={handlePrint}
          sx={{ paddingX: 5 }}
          disabled={!QrTagString}
        >
          Print
        </ButtonMui>
      </DialogActions>
    </BootstrapDialog>
  );
};

export default OrderQrTicketDialog;
