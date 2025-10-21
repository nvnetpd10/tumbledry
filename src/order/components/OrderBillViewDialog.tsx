import { IconButton } from "@mui/material";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { styled } from "@mui/material/styles";
import { X } from "@phosphor-icons/react";
import React, { useRef } from "react";

import InputTextMui from "../../components/InputTextMui/InputTextMui";
import PDFViewer from "../../components/PdfViewer/PdfViewer";

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialogContent-root": {
    padding: theme.spacing(2)
  },
  "& .MuiDialogActions-root": {
    padding: theme.spacing(1)
  },
  "& .MuiDialog-paper": {
    [theme.breakpoints.up("md")]: {
      minWidth: "fit-content !important"
    }
  }
}));
const OrderWorkshopSummaryDialog = ({ handleClose, open }) => {
  const pdfViewerRef = useRef(null);
  const handlePrint = () => {
    if (pdfViewerRef.current) {
      pdfViewerRef.current.printPDF();
    }
  };
  return (
    <BootstrapDialog
      onClose={handleClose}
      aria-labelledby="customized-dialog-title"
      open={open}
    >
      <DialogTitle
        variant="h5"
        sx={{ m: 0, p: 2, color: "orange", fontWeight: "bold" }}
        id="customized-dialog-title"
      >
        Invoice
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
      <DialogContent>
        <PDFViewer
          ref={pdfViewerRef}
          fileUrl={
            "https://plixlifefcstage-media.farziengineer.co/hosted/Invoice-c591b1e2a632.pdf"
          }
        />
      </DialogContent>
      <DialogActions sx={{ justifyContent: "center" }}>
        {/* <ButtonMui
          buttonType="primary"
          onClick={handlePrint}
          sx={{ paddingX: 5 }}
        >
          Print
        </ButtonMui> */}
      </DialogActions>
    </BootstrapDialog>
  );
};

export default OrderWorkshopSummaryDialog;
