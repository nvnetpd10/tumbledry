import React, { FC, useRef, useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  styled,
  IconButton,
  CircularProgress,
  Typography
} from "@mui/material";
import { X } from "@phosphor-icons/react";
import { useTheme } from "@material-ui/core";
import PDFViewer from "@saleor/components/PdfViewer/PdfViewer";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";

interface PdfViewerModalProps {
  pdfViewerModalVisibility: boolean;
  handleClosePdfViewerModal: () => void;
  url: string | Array<string>;
  heading?: string;
  loader?: boolean;
}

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

const PdfViewerModal: FC<PdfViewerModalProps> = ({
  pdfViewerModalVisibility,
  handleClosePdfViewerModal,
  url,
  heading,
  loader = false
}) => {
  const pdfViewerRef = useRef(null);
  const [isLaptop, setIsLaptop] = useState(false);
  const theme = useTheme();

  useEffect(() => {
    const userAgent = navigator.userAgent;
    const isLaptopOrDesktop = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(
      userAgent.toLowerCase()
    );
    setIsLaptop(!isLaptopOrDesktop);
  }, []);

  const handlePrint = () => {
    if (isLaptop) {
      if (pdfViewerRef.current) {
        if (Array.isArray(url)) {
          Object.values(pdfViewerRef.current).forEach(viewer => {
            if (viewer && typeof viewer.printPDF === "function") {
              viewer.printPDF();
            }
          });
        } else {
          if (
            pdfViewerRef.current.single &&
            typeof pdfViewerRef.current.single.printPDF === "function"
          ) {
            pdfViewerRef.current.single.printPDF();
          }
        }
      }
    } else {
      const link = document.createElement("a");
      link.href = url;
      link.download = url.split("/").pop() || "document.pdf"; // Fallback filename
      link.target = "_blank";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <BootstrapDialog
      onClose={handleClosePdfViewerModal}
      aria-labelledby="customized-dialog-title"
      open={pdfViewerModalVisibility}
    >
      <DialogTitle
        variant="h5"
        sx={{ m: 0, p: 2, color: "orange", fontWeight: "bold" }}
        id="customized-dialog-title"
      >
        {heading}
      </DialogTitle>
      <IconButton
        aria-label="close"
        onClick={handleClosePdfViewerModal}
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
        {loader ? (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              height: "200px",
              width: "200px",
              gap: "1rem"
            }}
          >
            <CircularProgress sx={{ color: theme.palette.primary.main }} />
            <Typography
              variant="body1"
              sx={{
                fontSize: "12.56px",
                textAlign: "center"
              }}
            >
              Loading pdf...
            </Typography>
          </div>
        ) : Array.isArray(url) ? (
          url.map((pdf, index) => (
            <PDFViewer
              key={index}
              ref={el =>
                (pdfViewerRef.current = {
                  ...pdfViewerRef.current,
                  [index]: el
                })
              }
              fileUrl={pdf}
            />
          ))
        ) : (
          <PDFViewer
            ref={el =>
              (pdfViewerRef.current = { ...pdfViewerRef.current, single: el })
            }
            fileUrl={url}
          />
        )}
      </DialogContent>
      <DialogActions sx={{ justifyContent: "center" }}>
        {!loader && (
          <ButtonMui
            buttonType="primary"
            onClick={handlePrint}
            sx={{ paddingX: 5 }}
          >
            Print
          </ButtonMui>
        )}
      </DialogActions>
    </BootstrapDialog>
  );
};

export default PdfViewerModal;
