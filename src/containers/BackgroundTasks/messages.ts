import { defineMessages } from "react-intl";

export default defineMessages({
  exportFailedTitle: {
    defaultMessage: "File Export Failed",
    id: "file_export_failed"
  },
  exportFinishedText: {
    defaultMessage:
      "File export has finished and has been downloaded to your local storage.",
    id: "file_export_success"
  },
  exportFinishedTitle: {
    defaultMessage: "Exporting CSV finished",
    description: "csv file exporting has finished, header",
    id: "file_export_failed"
  },
  invoiceGenerateFinishedText: {
    defaultMessage:
      "Requested Invoice was generated. It was added to the top of the invoice list on this view. Enjoy!",
    id: "invoice_request"
  },
  invoiceGenerateFinishedTitle: {
    defaultMessage: "Invoice Generated",
    description: "invoice generating has finished, header",
    id: "invoice_generated"
  },
  invoiceGenerationFailedTitle: {
    defaultMessage: "Invoice Generation",
    description: "dialog header, title",
    id: "invoice_generation"
  }
});
