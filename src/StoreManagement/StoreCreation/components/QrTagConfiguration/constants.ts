export const priceListNav = [
  {
    name: "Edit Price by Percent/Discount",
    query: "price-edit"
  },
  {
    name: "Import Price List",
    query: "price-list"
  },
  {
    name: "Update Garment Price",
    query: "garment-price"
  },
  {
    name: "View Logs",
    query: "logs"
  }
];

export const storeList = ["T1", "T11", "T8", "T23"]; // need to remove this while integrating apis

export const priceRanges = [
  { label: "0 - 500", min: 0, max: 500 },
  { label: "500 - 1000", min: 500, max: 1000 },
  { label: "1000 - 1500", min: 1000, max: 1500 },
  { label: "1500 - 2000", min: 1500, max: 2000 }
];

export const fontOptions = [
  "Arial",
  "Helvetica",
  "Times New Roman",
  "Georgia",
  "Courier New",
  "Verdana",
  "Geneva",
  "Tahoma",
  "Trebuchet MS",
  "Impact",
  "system-ui"
];

export const styleOptions = ["Regular", "Bold", "Extra Bold"];

export const qrTagConfigurationInitialValue = [
  {
    id: "qrVisibility",
    label: "With QR Code",
    enabled: true,
    // font: "Arial",
    // size: "10px",
    // style: "normal",
    // fontSizes: [
    //   "5px",
    //   "6px",
    //   "7px",
    //   "8px",
    //   "9px",
    //   "10px",
    //   "11px",
    //   "12px",
    //   "13px",
    //   "14px",
    //   "15px",
    //   "16px"
    // ],
    fontType: false,
    fontSize: false,
    fontStyle: false
  },
  {
    id: "storeName",
    label: "Store Name",
    enabled: true,
    font: "Arial",
    size: "10",
    style: "Regular",
    fontSizes: [
      "5",
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15",
      "16"
    ],
    fontType: true,
    fontSize: true,
    fontStyle: true
  },
  //   {
  //     id: "tumbledry",
  //     label: "Tumbledry Logo",
  //     enabled: true,
  //     font: "Arial",
  //     size: "10px",
  //     style: "Regular",
  //     fontSizes: [
  //       "10px",
  //       "11px",
  //       "12px",
  //       "13px",
  //       "14px",
  //       "15px",
  //       "16px",
  //       "17px",
  //       "18px",
  //       "19px",
  //       "20px",
  //       "21px",
  //       "22px",
  //       "23px",
  //       "24px"
  //     ],
  //     fontType: false,
  //     fontSize: true,
  //     fontStyle: false
  //   },

  {
    id: "storeNo",
    label: "Store Code",
    enabled: true,
    font: "Arial",
    size: "9",
    style: "Regular",
    fontSizes: [
      "5",
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15",
      "16"
    ],
    fontType: true,
    fontSize: true,
    fontStyle: true
  },
  {
    id: "orderNo",
    label: "Order No.",
    enabled: true,
    font: "Arial",
    size: "10",
    style: "Regular",
    fontSizes: [
      "5",
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15",
      "16"
    ],
    fontType: true,
    fontSize: true,
    fontStyle: true
  },
  {
    id: "customerName",
    label: "Customer Name",
    enabled: true,
    font: "Arial",
    size: "10",
    style: "Regular",
    fontSizes: [
      "5",
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15",
      "16"
    ],
    fontType: true,
    fontSize: true,
    fontStyle: true
  },
  {
    id: "orderDate",
    label: "Order Date",
    enabled: true,
    font: "Arial",
    size: "10",
    style: "Regular",
    fontSizes: [
      "5",
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15",
      "16"
    ],
    fontType: true,
    fontSize: true,
    fontStyle: true
  },
  {
    id: "dueDate",
    label: "Due Date",
    enabled: true,
    font: "Arial",
    size: "10",
    style: "Regular",
    fontSizes: [
      "5",
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15",
      "16"
    ],
    fontType: true,
    fontSize: true,
    fontStyle: true
  },
  // {
  //   id: "dropoffNo",
  //   label: "Drop-off No.",
  //   enabled: true,
  //   font: "Arial",
  //   size: "10px",
  //   style: "Regular",
  //   fontSizes: [
  //     "5px",
  //     "6px",
  //     "7px",
  //     "8px",
  //     "9px",
  //     "10px",
  //     "11px",
  //     "12px",
  //     "13px",
  //     "14px",
  //     "15px",
  //     "16px"
  //   ],
  //   fontType: true,
  //   fontSize: true,
  //   fontStyle: true
  // },
  {
    id: "serviceName",
    label: "Service Code",
    enabled: true,
    font: "Arial",
    size: "10",
    style: "Regular",
    fontSizes: [
     "5",
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15",
      "16"
    ],
    fontType: true,
    fontSize: true,
    fontStyle: true
  },
  {
    id: "packaging",
    label: "Packaging Type",
    enabled: true,
    font: "Arial",
    size: "10",
    style: "Regular",
    fontSizes: [
      "5",
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15",
      "16"
    ],
    fontType: true,
    fontSize: true,
    fontStyle: true
  },
  {
    id: "addOn",
    label: "Topup/ Add on",
    enabled: true,
    font: "Arial",
    size: "10",
    style: "Regular",
    fontSizes: [
      "5",
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15",
      "16"
    ],
    fontType: true,
    fontSize: true,
    fontStyle: true
  },
  {
    id: "garmentCount",
    label: "Garment Count",
    enabled: true,
    font: "Arial",
    size: "10",
    style: "Regular",
    fontSizes: [
     "5",
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15",
      "16"
    ],
    fontType: true,
    fontSize: true,
    fontStyle: true
  },
  {
    id: "garment",
    label: "Garment Name",
    enabled: true,
    font: "Arial",
    size: "10",
    style: "Regular",
    fontSizes: [
      "5",
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15",
      "16"
    ],
    fontType: true,
    fontSize: true,
    fontStyle: true
  },
  {
    id: "brand",
    label: "Brand",
    enabled: true,
    font: "Arial",
    size: "10",
    style: "Regular",
    fontSizes: [
       "5",
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15",
      "16"
    ],
    fontType: true,
    fontSize: true,
    fontStyle: true
  },
  {
    id: "color",
    label: "Color",
    enabled: true,
    font: "Arial",
    size: "10",
    style: "Regular",
    fontSizes: [
       "5",
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15",
      "16"
    ],
    fontType: true,
    fontSize: true,
    fontStyle: true
  },
  {
    id: "defect",
    label: "Defect / Description",
    enabled: true,
    font: "Arial",
    size: "10",
    style: "Regular",
    fontSizes: [
      "5",
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15",
      "16"
    ],
    fontType: true,
    fontSize: true,
    fontStyle: true
  },
    {
    id: "express",
    label: "Express Service Logo",
    // enabled: true,
    font: "Arial",
    size: "10px",
    style: "Regular",
    logoURL: null,
    sizeLB:{length:"11px", width:"11px"},
    // fontSizes: [
    //   "5px",
    //   "6px",
    //   "7px",
    //   "8px",
    //   "9px",
    //   "10px",
    //   "11px",
    //   "12px",
    //   "13px",
    //   "14px",
    //   "15px",
    //   "16px"
    // ],
    fontType: false,
    fontSize: false,
    fontStyle: false
  },
];

export const challanConfigurationsInitialValue = [
  {
    id: "challanDate",
    label: "Challan Date",
    enabled: true,
    font: "Arial",
    size: "7px",
    style: "normal",
    fontSizes: ["5px", "6px", "7px", "8px"],
    isTable: false
  },
  {
    id: "challanNumber",
    label: "Challan No.",
    enabled: true,
    font: "Arial",
    size: "7px",
    style: "normal",
    fontSizes: ["5px", "6px", "7px", "8px"],
    isTable: false
  },
  {
    id: "customerName",
    label: "Customer Name",
    enabled: true,
    font: "Arial",
    size: "7px",
    style: "normal",
    fontSizes: [
      "5px",
      "6px",
      "7px",
      "8px",
      "9px",
      "10px",
      "11px",
      "12px",
      "13px",
      "14px"
    ],
    isTable: false
  },
  {
    id: "storeNumber",
    label: "Store No.",
    enabled: true,
    font: "Arial",
    size: "7px",
    style: "normal",
    fontSizes: ["5px", "6px", "7px", "8px"],
    isTable: false
  }
];

export const challanConfigurationTableInitialValue = [
  {
    id: "dropOffNumber",
    label: "Drop-off Number",
    enabled: true,
    font: "Arial",
    size: "7px",
    style: "normal",
    fontSizes: ["5px", "6px", "7px", "8px"],
    isControllable: true,
    isTable: true
  },
  {
    id: "dueDate",
    label: "Due Date",
    enabled: true,
    font: "Arial",
    size: "7px",
    style: "normal",
    fontSizes: ["5px", "6px", "7px", "8px"],
    isControllable: true,
    isTable: true
  },
  {
    id: "orderDate",
    label: "Order Date",
    enabled: true,
    font: "Arial",
    size: "7px",
    style: "normal",
    fontSizes: ["5px", "6px", "7px", "8px"],
    isControllable: true,
    isTable: true
  },
  {
    id: "urgentOrHome",
    label: "Urgent / Home",
    enabled: true,
    font: "Arial",
    size: "7px",
    style: "normal",
    fontSizes: ["5px", "6px", "7px", "8px"],
    isControllable: false,
    isTable: true
  },
  {
    id: "workshopRemark",
    label: "Workshop Remark",
    enabled: true,
    font: "Arial",
    size: "7px",
    style: "normal",
    fontSizes: ["5px", "6px", "7px", "8px"],
    isControllable: false,
    isTable: true
  },
  {
    id: "serviceName",
    label: "Service Name",
    enabled: true,
    font: "Arial",
    size: "7px",
    style: "normal",
    fontSizes: ["5px", "6px", "7px", "8px"],
    isControllable: true,
    isTable: true
  },
  {
    id: "packagingType",
    label: "Packaging Type",
    enabled: true,
    font: "Arial",
    size: "7px",
    style: "normal",
    fontSizes: ["5px", "6px", "7px", "8px"],
    isControllable: true,
    isTable: true
  },
  {
    id: "pcs",
    label: "Pcs",
    enabled: true,
    font: "Arial",
    size: "7px",
    style: "normal",
    fontSizes: ["5px", "6px", "7px", "8px"],
    isControllable: false,
    isTable: true
  },
  {
    id: "garmentDetails",
    label: "Garment Details",
    enabled: true,
    font: "Arial",
    size: "7px",
    style: "normal",
    fontSizes: ["5px", "6px", "7px", "8px"],
    isControllable: true,
    isTable: true
  },
  {
    id: "defectsOrDescription",
    label: "Defects / Description",
    enabled: true,
    font: "Arial",
    size: "7px",
    style: "normal",
    fontSizes: ["5px", "6px", "7px", "8px"],
    isControllable: false,
    isTable: true
  },
  {
    id: "colors",
    label: "Colors",
    enabled: true,
    font: "Arial",
    size: "7px",
    style: "normal",
    fontSizes: ["5px", "6px", "7px", "8px"],
    isControllable: false,
    isTable: true
  },
  {
    id: "brands",
    label: "Brands",
    enabled: true,
    font: "Arial",
    size: "7px",
    style: "normal",
    fontSizes: ["5px", "6px", "7px", "8px"],
    isControllable: false,
    isTable: true
  }
];

export const headerConfigurationValue = [
  {
    id: "storeName",
    label: "Store Name",
    enabled: true,
    font: "Arial",
    size: "10px",
    style: "normal",
    fontSizes: [
      "10px",
      "11px",
      "12px",
      "13px",
      "14px",
      "15px",
      "16px",
      "17px",
      "18px",
      "19px",
      "20px",
      "21px",
      "22px",
      "23px",
      "24px"
    ],
    fontType: true,
    fontSize: true,
    fontStyle: true
  },
  {
    id: "storeAddress",
    label: "Store Address",
    enabled: true,
    font: "Arial",
    size: "10px",
    style: "normal",
    fontSizes: [
      "10px",
      "11px",
      "12px",
      "13px",
      "14px",
      "15px",
      "16px",
      "17px",
      "18px",
      "19px",
      "20px",
      "21px",
      "22px",
      "23px",
      "24px"
    ],
    fontType: true,
    fontSize: true,
    fontStyle: true
  }
];

export const headerSloganConfigurationValue = [
  {
    id: "receiptSlogan",
    label: "Receipt Slogan",
    enabled: true,
    font: "Arial",
    size: "10px",
    style: "normal",
    fontSizes: [
      "10px",
      "11px",
      "12px",
      "13px",
      "14px",
      "15px",
      "16px",
      "17px",
      "18px",
      "19px",
      "20px",
      "21px",
      "22px",
      "23px",
      "24px"
    ],
    fontType: true,
    fontSize: true,
    fontStyle: true
  },
  {
    id: "deliverSlogan",
    label: "Deliver Slogan",
    enabled: true,
    font: "Arial",
    size: "10px",
    style: "normal",
    fontSizes: [
      "10px",
      "11px",
      "12px",
      "13px",
      "14px",
      "15px",
      "16px",
      "17px",
      "18px",
      "19px",
      "20px",
      "21px",
      "22px",
      "23px",
      "24px"
    ],
    fontType: true,
    fontSize: true,
    fontStyle: true
  }
];

export const orderConfigurationValue = [
  {
    id: "orderNo",
    label: "Order No/Date",
    enabled: true,
    font: "Arial",
    size: "10px",
    style: "normal",
    fontSizes: [
      "10px",
      "11px",
      "12px",
      "13px",
      "14px",
      "15px",
      "16px",
      "17px",
      "18px",
      "19px",
      "20px",
      "21px",
      "22px",
      "23px",
      "24px"
    ],
    fontType: true,
    fontSize: true,
    fontStyle: true
  },
  {
    id: "customerName",
    label: "Customer Name/Address",
    enabled: true,
    font: "Arial",
    size: "10px",
    style: "normal",
    fontSizes: [
      "10px",
      "11px",
      "12px",
      "13px",
      "14px",
      "15px",
      "16px",
      "17px",
      "18px",
      "19px",
      "20px",
      "21px",
      "22px",
      "23px",
      "24px"
    ],
    fontType: true,
    fontSize: true,
    fontStyle: true
  }
];

export const receiptDetailConfiguration = [
  { id: "dueDate", label: "Due date to be printed.", disabled: false },
  {
    id: "taxBifurcation",
    label: "Print tax bifurcation details on invoice.",
    disabled: false
  },
  { id: "previousDue", label: "Do not print previous due.", disabled: true },
  {
    id: "packageDetail",
    label: "Print package detail on invoice.",
    disabled: false
  },
  {
    id: "inclusiveTaxes",
    label: 'Show "Inclusive of all taxes" on package invoice.',
    disabled: false
  },
  { id: "taxAmount", label: "Print tax amount on invoice.", disabled: false },
  {
    id: "orderCreationTime",
    label: "Do not print order creation time on slip.",
    disabled: true
  },
  {
    id: "outlineBorder",
    label: "Do not print outline/table border.",
    disabled: true
  },
  {
    id: "signatureBox",
    label: "Print customer signature box.",
    disabled: false
  },
  {
    id: "signatureSlip",
    label: "Print customer signature on slip.",
    disabled: false
  }
];

export const defaultPrinter = [
  "Pantum-P2500-Series",
  "Pantum-P2500-Series 1",
  "Pantum-P2500-Series 2"
];

export const mobileNotificationData = [
  {
    id: 1,
    headerMessage:
      "Pick up Request Acknowledgement - Send a notification with the pickup date and time as per the pickup request.",
    enabled: true,
    header: "Order Edited",
    message:
      "Hi, Your Tumbledry Order [[BookingNumber]] of [[Quantity]] Pcs is edited.Due Amount is Rs. [[Amount]].Delivery Date is [[DeliveryDate]]. We will inform you in case your order is updated after inspection.",
    showContent: false
  },
  {
    id: 2,
    headerMessage:
      "Reschedule  Pick up Acknowledgement - Send a notification with the rescheduled  pickup date and time as per the reschedule pickup request. ",
    enabled: true,
    header: "Order Edited",
    message:
      "Hi, Your Tumbledry Order [[BookingNumber]] of [[Quantity]] Pcs is edited.Due Amount is Rs. [[Amount]].Delivery Date is [[DeliveryDate]]. We will inform you in case your order is updated after inspection.",
    showContent: false
  },
  {
    id: 3,
    headerMessage:
      "Reschedule  Pickup and Drop-off Request Acknowledgement - Send a notification with  the rescheduled pickup and drop.",
    enabled: true,
    header: "Order Edited",
    message:
      "Hi, Your Tumbledry Order [[BookingNumber]] of [[Quantity]] Pcs is edited.Due Amount is Rs. [[Amount]].Delivery Date is [[DeliveryDate]]. We will inform you in case your order is updated after inspection.",
    showContent: false
  },
  {
    id: 4,
    headerMessage:
      "Drop-off Request Acknowledgement - Send a notification with the drop-off date and time as per the drop-off request. ",
    enabled: true,
    header: "Order Edited",
    message:
      "Hi, Your Tumbledry Order [[BookingNumber]] of [[Quantity]] Pcs is edited.Due Amount is Rs. [[Amount]].Delivery Date is [[DeliveryDate]]. We will inform you in case your order is updated after inspection.",
    showContent: false
  },
  {
    id: 5,
    headerMessage:
      "Pick up Request Acknowledgement - Send a notification with the pickup date and time as per the pickup request.",
    enabled: true,
    header: "Order Edited",
    message:
      "Hi, Your Tumbledry Order [[BookingNumber]] of [[Quantity]] Pcs is edited.Due Amount is Rs. [[Amount]].Delivery Date is [[DeliveryDate]]. We will inform you in case your order is updated after inspection.",
    showContent: false
  },
  {
    id: 6,
    headerMessage:
      "Reschedule  drop-off Acknowledgement - Send a notification with the  rescheduleddrop-off date and time.",
    enabled: true,
    header: "Order Edited",
    message:
      "Hi, Your Tumbledry Order [[BookingNumber]] of [[Quantity]] Pcs is edited.Due Amount is Rs. [[Amount]].Delivery Date is [[DeliveryDate]]. We will inform you in case your order is updated after inspection.",
    showContent: false
  },
  {
    id: 7,
    headerMessage:
      "Cancel  drop-off Acknowledgement - Send a notification with the  cancelleddrop-off date and time as per the cancel.",
    enabled: true,
    header: "Order Edited",
    message:
      "Hi, Your Tumbledry Order [[BookingNumber]] of [[Quantity]] Pcs is edited.Due Amount is Rs. [[Amount]].Delivery Date is [[DeliveryDate]]. We will inform you in case your order is updated after inspection.",
    showContent: false
  },
  {
    id: 8,
    headerMessage:
      "Pick up Request Acknowledgement - Send a notification with the pickup date and time as per the pickup request.",
    enabled: true,
    header: "Order Edited",
    message:
      "Hi, Your Tumbledry Order [[BookingNumber]] of [[Quantity]] Pcs is edited.Due Amount is Rs. [[Amount]].Delivery Date is [[DeliveryDate]]. We will inform you in case your order is updated after inspection.",
    showContent: false
  },
  {
    id: 9,
    headerMessage:
      "Reschedule  Pick up Acknowledgement - Send a notification with the rescheduled  pickup date and time as per the reschedule pickup request. ",
    enabled: true,
    header: "Order Edited",
    message:
      "Hi, Your Tumbledry Order [[BookingNumber]] of [[Quantity]] Pcs is edited.Due Amount is Rs. [[Amount]].Delivery Date is [[DeliveryDate]]. We will inform you in case your order is updated after inspection.",
    showContent: false
  },
  {
    id: 10,
    headerMessage:
      "Reschedule  Pickup and Drop-off Request Acknowledgement - Send a notification with  the rescheduled pickup and drop.",
    enabled: true,
    header: "Order Edited",
    message:
      "Hi, Your Tumbledry Order [[BookingNumber]] of [[Quantity]] Pcs is edited.Due Amount is Rs. [[Amount]].Delivery Date is [[DeliveryDate]]. We will inform you in case your order is updated after inspection.",
    showContent: false
  },
  {
    id: 11,
    headerMessage:
      "Drop-off Request Acknowledgement - Send a notification with the drop-off date and time as per the drop-off request. ",
    enabled: true,
    header: "Order Edited",
    message:
      "Hi, Your Tumbledry Order [[BookingNumber]] of [[Quantity]] Pcs is edited.Due Amount is Rs. [[Amount]].Delivery Date is [[DeliveryDate]]. We will inform you in case your order is updated after inspection.",
    showContent: false
  },
  {
    id: 12,
    headerMessage:
      "Pick up Request Acknowledgement - Send a notification with the pickup date and time as per the pickup request.",
    enabled: true,
    header: "Order Edited",
    message:
      "Hi, Your Tumbledry Order [[BookingNumber]] of [[Quantity]] Pcs is edited.Due Amount is Rs. [[Amount]].Delivery Date is [[DeliveryDate]]. We will inform you in case your order is updated after inspection.",
    showContent: false
  },
  {
    id: 13,
    headerMessage:
      "Reschedule  drop-off Acknowledgement - Send a notification with the  rescheduleddrop-off date and time.",
    enabled: true,
    header: "Order Edited",
    message:
      "Hi, Your Tumbledry Order [[BookingNumber]] of [[Quantity]] Pcs is edited.Due Amount is Rs. [[Amount]].Delivery Date is [[DeliveryDate]]. We will inform you in case your order is updated after inspection.",
    showContent: false
  },
  {
    id: 14,
    headerMessage:
      "Cancel  drop-off Acknowledgement - Send a notification with the  cancelleddrop-off date and time as per the cancel.",
    enabled: true,
    header: "Order Edited",
    message:
      "Hi, Your Tumbledry Order [[BookingNumber]] of [[Quantity]] Pcs is edited.Due Amount is Rs. [[Amount]].Delivery Date is [[DeliveryDate]]. We will inform you in case your order is updated after inspection.",
    showContent: false
  }
];

export const definitionOfVariables = [
  { id: 1, message: "Amount - Amount of the order." },
  { id: 2, message: "Cancel Reason - Reason for cancellation of an order." },
  { id: 3, message: "Cancellation Date - Date of Cancellation." },
  { id: 4, message: "Cancellation Time -  Time of Cancellation" },
  { id: 5, message: "Customer Address - Address of the customer." },
  { id: 6, message: "Customer Mobile -  Mobile number of the customer." },
  { id: 7, message: "Customer Email -  Email-id of the customer." },
  { id: 8, message: "Customer Name -  Name of the customer." },
  {
    id: 9,
    message:
      "Customer Pending Order Details -  Pending order details of the customer, including the garments and amount."
  },
  {
    id: 10,
    message:
      "Delivery Date -  Due date of the order, which is set at the time of order generation."
  },
  {
    id: 11,
    message:
      "Device Name - Any name you wish to give to the computer/laptop/mobile/tablet device that you want to allow to be able to access the software."
  },
  {
    id: 12,
    message: "Drop Off Date -  Customer requested drop off date of the order."
  },
  {
    id: 13,
    message: "Drop Off Time - Customer requested drop off time of the order."
  },
  { id: 14, message: "Feedback Text -  Replace with feedback text" },
  {
    id: 15,
    message: "Item Name With Qty -  Replace with item name with qty text"
  },
  { id: 16, message: "Order Date - Date on which the order is generated." },
  {
    id: 17,
    message: "Order Number -  That unique number which identifies an order."
  },
  {
    id: 18,
    message: "Order Ticket Details -  Replace with order ticket detail"
  },
  {
    id: 19,
    message:
      "OTP - One Time Password for customer registration through mobile app."
  },
  {
    id: 20,
    message: "Pick Up Date -  Customer requested pickup date of the order."
  },
  {
    id: 21,
    message: "Pick Up Time -  Customer requested pickup time of the order."
  },
  { id: 22, message: "Quantity - Number of garments in the order." },
  {
    id: 23,
    message:
      "Store Contact Number - The contact number of the Store as provided in the store information."
  },
  {
    id: 24,
    message:
      "Updated Order Details with Garment/Payment Status  -  Current status of the order at the time of delivery."
  },
  { id: 25, message: "Date - Pick up or Drop off date." },
  { id: 26, message: "Time - Pick up or Drop off Time." },
  { id: 27, message: "Request Type - Request is either Pick up or Drop off." },
  { id: 28, message: "Driver Name - Name of the driver." },
  { id: 29, message: "Driver Mobile Number - Driver mobile number." }
];

export const emailNotificationData = [
  {
    id: 1,
    headerMessage: "Order Created from MPOS - Send new order details from mpos",
    enabled: true,
    cc: "",
    subject: "Details about your order#[[BookingNumber]]",
    showMailContent: false
  },
  {
    id: 2,
    headerMessage:
      "Laundry Order Created from MPOS - Send new laundry order details from mpos ",
    enabled: true,
    cc: "",
    subject: "Details about your order#[[BookingNumber]]",
    showMailContent: false
  },
  {
    id: 3,
    headerMessage:
      "OTP - Send an OTP when the customer is registering through the mobile APP. ",
    enabled: true,
    cc: "",
    subject: "Details about your order#[[BookingNumber]]",
    showMailContent: false
  },
  {
    id: 4,
    headerMessage: "Order Created from MPOS - Send new order details from mpos",
    enabled: true,
    cc: "",
    subject: "Details about your order#[[BookingNumber]]",
    showMailContent: false
  },
  {
    id: 5,
    headerMessage:
      "Laundry Order Created from MPOS - Send new laundry order details from mpos ",
    enabled: true,
    cc: "",
    subject: "Details about your order#[[BookingNumber]]",
    showMailContent: false
  },
  {
    id: 6,
    headerMessage:
      "OTP - Send an OTP when the customer is registering through the mobile APP. ",
    enabled: true,
    cc: "",
    subject: "Details about your order#[[BookingNumber]]",
    showMailContent: false
  },
  {
    id: 7,
    headerMessage: "Order Created from MPOS - Send new order details from mpos",
    enabled: true,
    cc: "",
    subject: "Details about your order#[[BookingNumber]]",
    showMailContent: false
  },
  {
    id: 8,
    headerMessage:
      "Laundry Order Created from MPOS - Send new laundry order details from mpos ",
    enabled: true,
    cc: "",
    subject: "Details about your order#[[BookingNumber]]",
    showMailContent: false
  },
  {
    id: 9,
    headerMessage:
      "OTP - Send an OTP when the customer is registering through the mobile APP. ",
    enabled: true,
    cc: "",
    subject: "Details about your order#[[BookingNumber]]",
    showMailContent: false
  },
  {
    id: 10,
    headerMessage: "Order Created from MPOS - Send new order details from mpos",
    enabled: true,
    cc: "",
    subject: "Details about your order#[[BookingNumber]]",
    showMailContent: false
  },
  {
    id: 11,
    headerMessage:
      "Laundry Order Created from MPOS - Send new laundry order details from mpos ",
    enabled: true,
    cc: "",
    subject: "Details about your order#[[BookingNumber]]",
    showMailContent: false
  },
  {
    id: 12,
    headerMessage:
      "OTP - Send an OTP when the customer is registering through the mobile APP. ",
    enabled: true,
    cc: "",
    subject: "Details about your order#[[BookingNumber]]",
    showMailContent: false
  },
  {
    id: 13,
    headerMessage: "Order Created from MPOS - Send new order details from mpos",
    enabled: true,
    cc: "",
    subject: "Details about your order#[[BookingNumber]]",
    showMailContent: false
  },
  {
    id: 14,
    headerMessage:
      "Laundry Order Created from MPOS - Send new laundry order details from mpos ",
    enabled: true,
    cc: "",
    subject: "Details about your order#[[BookingNumber]]",
    showMailContent: false
  },
  {
    id: 15,
    headerMessage:
      "OTP - Send an OTP when the customer is registering through the mobile APP. ",
    enabled: true,
    cc: "",
    subject: "Details about your order#[[BookingNumber]]",
    showMailContent: false
  },
  {
    id: 16,
    headerMessage: "Order Created from MPOS - Send new order details from mpos",
    enabled: true,
    cc: "",
    subject: "Details about your order#[[BookingNumber]]",
    showMailContent: false
  },
  {
    id: 17,
    headerMessage:
      "Laundry Order Created from MPOS - Send new laundry order details from mpos ",
    enabled: true,
    cc: "",
    subject: "Details about your order#[[BookingNumber]]",
    showMailContent: false
  },
  {
    id: 18,
    headerMessage:
      "OTP - Send an OTP when the customer is registering through the mobile APP. ",
    enabled: true,
    cc: "",
    subject: "Details about your order#[[BookingNumber]]",
    showMailContent: false
  }
];

export const storeInfoRoute = "/master-data/store-Information";

export const defaultThumbnail =
  "https://wonderchef-media.farziengineer.co/__sized__/garments/Washing_Machine-thumbnail-255x255-70.jpeg";
