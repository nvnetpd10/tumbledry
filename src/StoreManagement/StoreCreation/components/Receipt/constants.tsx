export const printerOptions = [
  { key: "Pantum-P2500-Series", value: "Pantum-P2500-Series" },
  { key: "HP-LaserJet", value: "HP-LaserJet" }
];

export const currencyOptions = [
  { key: "INR", value: "INR" },
  { key: "USD", value: "USD" }
];

export const fontOptions = [
  { key: "Poppins", value: "Poppins" },
  { key: "Open Sans", value: "Open Sans" },
  { key: "Arial", value: "Arial" },
  { key: "Helvetica", value: "Helvetica" },
  { key: "Times New Roman", value: "Times New Roman" },
  { key: "Georgia", value: "Georgia" },
  { key: "Courier New", value: "Courier New" },
  { key: "Verdana", value: "Verdana" },
  { key: "Geneva", value: "Geneva" },
  { key: "Tahoma", value: "Tahoma" },
  { key: "Trebuchet MS", value: "Trebuchet MS" },
  { key: "Impact", value: "Impact" },
  { key: "system-ui", value: "system-ui" }
];

export const sizeOptions = [
  { key: "5px", value: "5px" },
  { key: "6px", value: "6px" },
  { key: "7px", value: "7px" },
  { key: "8px", value: "8px" },
  { key: "9px", value: "9px" },
  { key: "10px", value: "10px" },
  { key: "11px", value: "11px" },
  { key: "12px", value: "12px" },
  { key: "13px", value: "13px" },
  { key: "14px", value: "14px" },
  { key: "15px", value: "15px" },
  { key: "16px", value: "16px" },
  { key: "18px", value: "18px" }
];

export const styleOptions = [
  { key: "Medium", value: "Medium" },
  { key: "Semi Bold", value: "Semi Bold" },
  { key: "Bold", value: "Bold" }
];

export const initialHeaderConfig = {
  logo: {
    key: "logo",
    value: "tumble dry Logo",
    font: "--",
    size: "11px",
    style: "--"
  },
  invoiceDate: {
    key: "invoiceDate",
    value: "04 jul 2024 5:01 PM",
    font: "Poppins",
    size: "11px",
    style: "Medium"
  },
  storeName: {
    key: "storeName",
    value: "Testing store",
    font: "Poppins",
    size: "14px",
    style: "Bold"
  },
  storeAddress: {
    key: "storeAddress",
    value: "Gautam Budh Nagar-234567",
    font: "Open Sans",
    size: "10px",
    style: "Semi Bold"
  },
  gstNo: {
    key: "gstNo",
    value: "9YSTHL4788S7Z2",
    font: "Open Sans",
    size: "10px",
    style: "Semi Bold"
  },
  deliverSlogan: {
    key: "deliverSlogan",
    value: "Booked By : Anurag Mishra",
    font: "Arial",
    size: "18px",
    style: "Bold"
  }
};
export const receiptConfiguration = [
  { key: "dueDatePrinted", label: "Due date to be printed." },
  { key: "signatureBox", label: "Print customer signature box." },
  {
    key: "taxBifurcation",
    label: "Print tax bifurcation details on invoice."
  },
  {
    key: "noTableBorder",
    label: "Do not print outline/table border"
  },
  {
    key: "showInclusiveTax",
    label: 'Show "Inclusive of all taxes" on package invoice.'
  },
  { key: "printPackage", label: "Print package detail on invoice." },
  { key: "noLogo", label: "Do not print Logo" },

  { key: "printTaxAmount", label: "Print tax amount on invoice." }
];

export const orderNoCustomerInfo = [
  { key: "customerNameMobile", label: "Customer name & Mobile No." },
  { key: "customerAddress", label: "Customer address" },
  { key: "placeOfSupplyInfo", label: "Place of supply" },
  { key: "orderNoDate", label: "Order No/Date" },
  { key: "packageHeaders", label: "Package Headers" },
  { key: "packageDetail", label: "Package Detail Info" }
];
export const garmentInformationStyle = [
  { key: "headers", label: "Headers" },
  { key: "garmentName", label: "Garment Name" },
  { key: "addOnColor", label: "Add-On Color" },
  { key: "particularInformation", label: "Particular Information" }
];
export const footerConfiguration = [
  { key: "dueDate", label: "Due Date" },
  { key: "totalPcs", label: "Total Pieces" },
  { key: "totalAmountInfo", label: "Total Amount" },
  { key: "roundOffInfo", label: "Round Off" },
  { key: "dueToThisOrder", label: "Due to This Order" },
  { key: "editedOnGSTBreakdown", label: "Edited on / GST Breakdown" }
];

export const conditions = [
  { key: "condition1", label: "Condition #1" },
  { key: "condition2", label: "Condition #2" },
  { key: "condition3", label: "Condition #3" }
];
export const headerFields = [
  { key: "logo", label: "Logo" },
  { key: "invoiceDate", label: "Invoice Date & Time" },
  { key: "storeName", label: "Store Name" },
  { key: "storeAddress", label: "Store Address" },
  { key: "gstNo", label: "GST No." },
  { key: "deliverSlogan", label: "Deliver Slogan" }
];
