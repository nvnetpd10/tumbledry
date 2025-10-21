export default function printHtml(html) {
  const printWindow = window.open("", "_blank");
  if (printWindow) {
    printWindow.document.write(`
        <html>
          <head>
         <!--   // <style>
            //   body {
            //     display: flex;
            //     flex-direction: column;
            //     gap: 20px;
            //     margin: 0;0
            //     padding: 10px;
            //   }
            //   .bill-container {
            //     width: 100%;
            //     page-break-before: always;
            //     page-break-after: always;
            //   }
            //   @media print {
            //     body {
            //       margin: 0;
            //       padding: 0;
            //     }
            //     .page-break {
            //       page-break-after: always;
            //     }
            //   }
            // </style> -->
   <style>
    @page {
    size: 1.5in 2.5in; /* Width x Height in portrait mode */
    margin: 0in; /* No default margins */
  }

  body {
    margin: 0;
    padding: 0;
  }

 .bill-container {
              width: 1.5in;
              height: 2.5in;
              margin: 0;
              padding: 0;
              box-sizing: border-box;
              page-break-after: always; /* force new slip per QR */
              overflow: hidden;
              display: flex;
              align-items: center;
              justify-content: center;
            }

              @media print {
    body {
      margin: 0;
      padding: 0;
    }

    .card {
      width: 100%;
      height: 100%;
      padding: 0.05in;
      box-sizing: border-box;
    }

    .card img {
      max-width: 100%;
      max-height: 100%;
    }

    .details,
    .subtitle,
    h4,
    p {
      font-size: 8px !important;
      line-height: 1.1;
    }
    .product-name{
      font-size: 9px !important;
    }
    .counts{
      font-size: 6px !important;
      line-height: 1.1;
    }
      .customer-name{
      margin-top:7px !important;
      }
      .secondDate{
        font-size: 9px !important;
      }
      .dashed-line{
      border:1px dashed #ffffffff !important
      }
  }
</style>
          </head>
          <body>
            ${html}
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
}
