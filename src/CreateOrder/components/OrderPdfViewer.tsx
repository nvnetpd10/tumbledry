import React, { FC, useEffect, useRef, useState } from "react";
import {
  DialogTitle,
  DialogContent,
  IconButton,
  DialogActions,
  Dialog
} from "@mui/material";
import { X } from "@phosphor-icons/react";
import { useTheme } from "@mui/material/styles";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import { useIntl } from "react-intl";
import useNotifier from "@saleor/hooks/useNotifier";
import useUser from "@saleor/hooks/useUser";
import useCheckout from "@saleor/hooks/useCheckout";
import { handleQueryAuthError } from "@saleor/auth";
import {
  useBillInvoice,
  usecustomerPackages
} from "@saleor/containers/CheckoutState/queries";
import PDFViewerModal from "@saleor/components/PdfViewerModal/PdfViewerModal";
import OrderQrTicketDialog from "./OrderQrTicketDialog";
import ShadowWrapper from "@saleor/components/ShadowWrapper";

interface PdfViewerModalProps {
  pdfViewerModalVisibility: boolean;
  handleClosePdfViewerModal: () => void;
  packageInvoice?: {
    customers: string[];
    packages: string[];
  } | null;
  rawHtml?: string | null;
}

const OrderPdfViewer: FC<PdfViewerModalProps> = ({
  pdfViewerModalVisibility,
  handleClosePdfViewerModal,
  packageInvoice = null,
  rawHtml = null
}) => {
  const checkoutData = useCheckout() || {
    orderIds: [],
    completeCheckoutData: null,
    orderTags: null
  };
  const orderIds = checkoutData.orderIds || [];
  const completeCheckoutData = checkoutData.completeCheckoutData || null;
  const orderTags = checkoutData.orderTags || null;
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const [qrDialogOpen, setQrDialogOpen] = useState(false);

  const [htmlTemplate, setHtmlTemplate] = useState<string | null>(null);
  const notify = useNotifier();
  const theme = useTheme();

  const { data: billInvoiceData, refetch: billInvoiceRefetch } = useBillInvoice(
    {
      displayLoader: true,
      skip: !orderIds?.length,
      variables: { id: orderIds },
      onCompleted: data => {
        const templates = data?.order
          ?.map(order => order?.invoiceTemplate)
          .filter(Boolean)
          .join('<div style="padding:10px"></div>');

        if (templates) {
          setHtmlTemplate(templates);
          return;
        }

        const isInvoiceGenerated = data?.order?.every(
          order => order?.invoices?.length > 0
        );
        if (isInvoiceGenerated) {
          const pdfIds = data.order
            .map(order => order.invoices![0].url)
            .filter(Boolean);
          clearInterval(intervalRef.current!);
          intervalRef.current = null;
          if (!pdfIds?.length) {
            handleClosePdfViewerModal();
            notify({
              status: "error",
              text: "Failed to generate invoice."
            });
          } else {
            notify({
              status: "success",
              text: "Invoice generated successfully"
            });
          }
        } else {
          if (!intervalRef.current) {
            // intervalRef.current = setInterval(() => {
            //   billInvoiceRefetch()
            //     .then(({ data }) => {
            //       const isGenerated = data?.order?.every(
            //         order => order?.invoices?.length > 0
            //       );
            //       if (isGenerated) {
            //         const urls = data.order
            //           .map(order => order.invoices![0].url)
            //           .filter(Boolean);
            //         clearInterval(intervalRef.current!);
            //         intervalRef.current = null;
            //         if (!urls.length) {
            //           handleClosePdfViewerModal();
            //           notify({
            //             status: "error",
            //             text:
            //               "Failed to generate invoice. Please try again later."
            //           });
            //         } else {
            //           notify({
            //             status: "success",
            //             text: "Invoice generated successfully"
            //           });
            //         }
            //       }
            //     })
            //     .catch(error => {
            //       console.error("Error during refetch:", error);
            //       clearInterval(intervalRef.current!);
            //       intervalRef.current = null;
            //       handleClosePdfViewerModal();
            //       notify({
            //         status: "error",
            //         text: "Failed to generate invoice. Please try again later."
            //       });
            //     });
            // }, 3000);
          }
        }
      },
      onError: error => console.error("Error while bill Invoice generate")
    }
  );

  // const { data: customerPackagesData } = usecustomerPackages({
  //   displayLoader: true,
  //   skip: !!(
  //     packageInvoice?.customers.length && packageInvoice?.packages.length
  //   ),
  //   variables: {
  //     first: "10",
  //     filter: {
  //       customers: packageInvoice?.customers,
  //       packages: packageInvoice?.packages
  //     }
  //   },
  //   onCompleted: data => {
  //     const packageTemplates = data?.customerPackages?.edges
  //       ?.map(edge => edge?.node?.invoices?.[0]?.rawInvoice)
  //       .filter(Boolean)
  //       .join('<div class="page-break"></div>');

  //     setHtmlTemplate(prev => {
  //       const joined = [prev, packageTemplates]
  //         .filter(Boolean)
  //         .join('<div class="page-break"></div>');
  //       return joined || null;
  //     });
  //   },
  //   onError: error => console.error("error while generating Package Invoice")
  // });

  useEffect(() => {
    if (pdfViewerModalVisibility && rawHtml) {
      setHtmlTemplate(rawHtml);
      return;
    }
    setHtmlTemplate(null);
  }, [pdfViewerModalVisibility]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, []);

  const handlePrint = () => {
    if (!htmlTemplate) return;
    const printWindow = window.open("", "_blank");
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Invoice</title>
            <style>
              body {
                display: flex;
                flex-direction: column;
                gap: 20px;
                margin: 0;
                padding: 10px;
              }
              .bill-container {
                width: 100%;
                page-break-before: always;
                page-break-after: always;
              }
              @media print {
                body {
                  margin: 0;
                  padding: 0;
                }
                .page-break {
                  page-break-after: always;
                }
              }
            </style>
          </head>
          <body>
            ${htmlTemplate}
            <script>
              window.onload = function() {
                window.print();
                window.onafterprint = function() {
                  window.close();
                };
              };
            </script>
          </body>
        </html>
      `);
      printWindow.document.close();
    }
  };

  return (
    <>
      <Dialog
        open={pdfViewerModalVisibility}
        onClose={handleClosePdfViewerModal}
        fullWidth
        maxWidth="md"
        sx={{
          "& .MuiDialog-paper": {
            width: "800px",
            height: "900px"
          }
        }}
      >
        <DialogTitle
          variant="h5"
          sx={{
            m: 0,
            p: 2,
            color: theme.palette.primary.main,
            fontWeight: "bold",
            display: "flex",
            justifyContent: "end",
            alignItems: "center"
          }}
        >
          <IconButton
            onClick={handleClosePdfViewerModal}
            sx={{
              color: theme.palette.grey[500]
            }}
          >
            <X size={20} />
          </IconButton>
        </DialogTitle>

        <DialogContent dividers>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "20px" }}
          >
            <ShadowWrapper html={htmlTemplate!} />
          </div>
        </DialogContent>

        <DialogActions sx={{ justifyContent: "center" }}>
          <ButtonMui buttonType="primary" onClick={handlePrint} sx={{ px: 5 }}>
            Print
          </ButtonMui>{" "}
          {orderTags?.printQRTags.enable && (
            <ButtonMui
              buttonType="secondary"
              onClick={() => {
                if (orderTags?.printQRTags.enable) {
                  setQrDialogOpen(true);
                }
              }}
              sx={{ px: 5 }}
              disabled={!orderTags?.printQRTags.enable}
            >
              Show QR Ticket
            </ButtonMui>
          )}
        </DialogActions>
      </Dialog>
      {orderTags?.printQRTags.enable && (
        <OrderQrTicketDialog
          open={qrDialogOpen}
          handleClose={() => setQrDialogOpen(false)}
          orders={completeCheckoutData?.orders || []}
        />
      )}
    </>
  );
};

export default OrderPdfViewer;
