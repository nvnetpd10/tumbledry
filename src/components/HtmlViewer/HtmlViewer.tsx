import { Box } from "@mui/material";
import ButtonMui from "@saleor/components/ButtonMui";
import React from "react";
const HtmlViewer = ({ htmlTemplate, ...props }) => {
  const handlePrint = () => {
    if (!htmlTemplate) {
      return;
    }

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
                  setTimeout(function() {
                    window.print();
                    window.onafterprint = function() {
                      window.close();
                    };
                  }, 500);
                };
              </script>
            </body>
          </html>
        `);
      printWindow.document.close();
    }
  };
  return (
    <Box {...props}>
      <Box
        dangerouslySetInnerHTML={{
          __html: htmlTemplate! || ""
        }}
      />
      <ButtonMui
        buttonType="primary"
        onClick={handlePrint}
        sx={{ paddingX: 5, marginTop: "1rem" }}
      >
        Print
      </ButtonMui>
    </Box>
  );
};
export default HtmlViewer;
