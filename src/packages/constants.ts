import { PackageTypesEnum } from "../types/globalTypes";

export const COLORS = ["#E77A50", "#24D2E3"]; 
export const formFieldsConfig = {
  [PackageTypesEnum.SERVICE]: [
    {
      inputType: "input",
      type: "text",
      label: "Package Name",
      key: "name",
      required: true,
      regex: "^.{10,}$",
      validationMessage: "Package Name must be at least 10 characters long."
    },
    {
      inputType: "input",
      type: "text",
      label: "Package Description",
      key: "description",
      multiline: true,
      rows: 3,
      required: false
    },
    {
      inputType: "select",
      label: "Service",
      items: ["Service 1", "Service 2"],
      key: "validServices",
      required: true
    },
    {
      inputType: "input",
      type: "number",
      label: "Amount",
      key: "purchaseAmount",
      required: true
    },
    {
      inputType: "input",
      type: "number",
      label: "Customer Package Credit Amount",
      key: "amount",
      required: true
    },
    // {
    //   inputType: "input",
    //   type: "number",
    //   label: "Discount Percent",
    //   key: "disountPercent",
    //   required: true
    // },
    {
      inputType: "input",
      type: "date",
      label: "Validity (Unlimited if no date is chosen)",
      key: "validity",
      title: "Validity",
      required: false
    },
    {
      inputType: "select",
      label: "Available for",
      items: ["None", "Option 1", "Option 2"],
      key: "availableFor",
      required: false
    }
  ],
  [PackageTypesEnum.MULTI_SERVICE]: [
    {
      inputType: "input",
      label: "Package Name",
      type: "text",
      key: "name",
      required: true,
      regex: "^.{10,}$",
      validationMessage: "Package Name must be at least 10 characters long."
    },
    {
      inputType: "input",
      label: "Package Description",
      type: "text",
      multiline: true,
      rows: 3,
      key: "description",
      required: false
    },
    {
      inputType: "multiSelect",
      label: "Services",
      items: ["Service 1", "Service 2"],
      defaultValue: "Select Service(s)",
      key: "validServices",
      required: true
    },
    {
      inputType: "input",
      label: "Amount",
      type: "number",
      key: "purchaseAmount",
      required: true
    },
    {
      inputType: "input",
      type: "number",
      label: "Customer Package Credit Amount",
      key: "amount",
      required: true
    },
    // {
    //   inputType: "input",
    //   label: "Discount Percent",
    //   type: "text",
    //   key: "disountPercent",
    //   required: true
    // },
    {
      inputType: "input",
      type: "date",
      label: "Validity (Unlimited if no date is chosen)",
      title: "Validity",
      key: "validity",
      required: false
    },
    {
      inputType: "select",
      label: "Available For",
      items: ["None", "Option 1", "Option 2"],
      key: "availableFor",
      required: false
    }
  ],
  [PackageTypesEnum.DISCOUNT_AND_SERVICE]: [
    {
      inputType: "input",
      type: "text",
      label: "Package Name",
      key: "name",
      required: true,
      regex: "^.{10,}$",
      validationMessage: "Package Name must be at least 10 characters long."
    },
    {
      inputType: "input",
      type: "text",
      label: "Package Description",
      key: "description",
      multiline: true,
      rows: 3,
      required: false
    },
    {
      inputType: "input",
      type: "number",
      label: "Amount",
      key: "purchaseAmount",
      required: true
    },
    {
      inputType: "input",
      type: "number",
      label: "Customer Package Credit Amount",
      key: "amount",
      required: true
    },
    {
      inputType: "input",
      type: "number",
      label: "Discount Percent",
      key: "disountPercent",
      required: true
    },
    {
      inputType: "select",
      label: "Service",
      items: ["Service 1", "Service 2", "Service 3"],
      key: "freeService",
      required: true
    },
    {
      inputType: "input",
      label: "Validity",
      title: "Validity",
      key: "validity",
      type: "date",
      required: true
    },
    {
      inputType: "select",
      label: "Available For",
      items: ["None", "Option 1", "Option 2"],
      key: "availableFor",
      required: false
    }
  ],
  [PackageTypesEnum.GARMENT]: [
    {
      inputType: "input",
      type: "text",
      label: "Package Name",
      key: "name",
      required: true,
      regex: "^.{10,}$",
      validationMessage: "Package Name must be at least 10 characters long."
    },
    {
      inputType: "input",
      type: "text",
      label: "Package Description",
      multiline: true,
      rows: 3,
      key: "description",
      required: false
    },
    {
      inputType: "input",
      type: "number",
      label: "Amount",
      key: "purchaseAmount",
      required: true
    },
    {
      inputType: "input",
      type: "number",
      label: "Customer Package Credit Amount",
      key: "amount",
      required: true
    },
    // {
    //   inputType: "input",
    //   type: "number",
    //   label: "Discount Percent",
    //   key: "disountPercent",
    //   required: true
    // },
    {
      inputType: "input",
      type: "text",
      label: "Number of Garments",
      key: "numberOfGarments",
      required: true
    },
    {
      inputType: "select",
      label: "Garments",
      items: ["None", "Option 1", "Option 2"],
      key: "validGarments",
      required: true
    },
    {
      inputType: "input",
      type: "date",
      label: "Validity (Unlimited if no date is chosen)",
      title: "Validity",
      key: "validity",
      required: false
    },
    {
      inputType: "select",
      label: "Available for",
      items: ["None", "Option 1", "Option 2"],
      key: "availableFor",
      required: false
    }
  ],
  [PackageTypesEnum.UNPAID]: [
    {
      inputType: "input",
      type: "text",
      label: "Package Name",
      key: "name",
      required: true,
      regex: "^.{10,}$",
      validationMessage: "Package Name must be at least 10 characters long."
    },
    {
      inputType: "input",
      type: "text",
      label: "Package Description",
      key: "description",
      multiline: true,
      rows: 3,
      required: false
    },
    {
      inputType: "input",
      type: "text",
      label: "Voucher Name",
      key: "voucherName",
      required: true
    },
    {
      inputType: "input",
      type: "number",
      label: "Voucher Value",
      key: "voucherValue",
      required: true
    },
    {
      inputType: "input",
      type: "number",
      label: "Amount",
      key: "purchaseAmount",
      required: true
    },
    {
      inputType: "input",
      type: "number",
      label: "Customer Package Credit Amount",
      key: "amount",
      required: true
    },
    // {
    //   inputType: "input",
    //   type: "number",
    //   label: "Discount Percent",
    //   key: "disountPercent",
    //   required: true
    // },
    {
      inputType: "input",
      label: "Validity",
      title: "Validity",
      key: "validity",
      type: "date",
      required: true
    },
    {
      inputType: "select",
      label: "Available For",
      items: ["None", "Option 1", "Option 2"],
      key: "availableFor",
      required: false
    }
  ],
  [PackageTypesEnum.DISCOUNT_AND_VOUCHER]: [
    {
      inputType: "input",
      type: "text",
      label: "Package Name",
      key: "name",
      required: true,
      regex: "^.{10,}$",
      validationMessage: "Package Name must be at least 10 characters long."
    },
    {
      inputType: "input",
      label: "Package Description",
      type: "text",
      multiline: true,
      rows: 3,
      key: "description",
      required: false
    },
    {
      inputType: "input",
      type: "number",
      label: "Amount",
      key: "purchaseAmount",
      required: true
    },
    {
      inputType: "input",
      type: "number",
      label: "Customer Package Credit Amount",
      key: "amount",
      required: true
    },
    {
      inputType: "input",
      type: "number",
      label: "Discount Percent",
      key: "disountPercent",
      required: true
    },
    {
      inputType: "input",
      type: "text",
      label: "Voucher Name",
      key: "voucherName",
      required: true
    },
    {
      inputType: "input",
      type: "number",
      label: "Voucher Value",
      key: "voucherValue",
      required: true
    },
    {
      inputType: "input",
      label: "Validity",
      title: "Validity",
      key: "validity",
      type: "date",
      required: true
    },
    {
      inputType: "select",
      label: "Available For",
      items: ["None", "Option 1", "Option 2"],
      key: "availableFor",
      required: false
    }
  ],
  [PackageTypesEnum.DEFAULT]: [
    {
      inputType: "input",
      type: "text",
      label: "Package Name",
      key: "name",
      required: true,
      regex: "^.{10,}$",
      validationMessage: "Package Name must be at least 10 characters long."
    },
    {
      inputType: "input",
      type: "text",
      label: "Package Description",
      key: "description",
      multiline: true,
      rows: 3,
      required: false
    },
    {
      inputType: "input",
      type: "number",
      label: "Amount",
      key: "purchaseAmount",
      required: true
    },
    {
      inputType: "input",
      type: "number",
      label: "Customer Package Credit Amount",
      key: "amount",
      required: true
    },
    {
      inputType: "input",
      type: "number",
      label: "Discount Percent",
      key: "disountPercent",
      required: true
    },
    {
      inputType: "input",
      type: "date",
      label: "Validity (Unlimited if no date is chosen)",
      title: "Validity",
      key: "validity",
      required: false
    },
    {
      inputType: "select",
      label: "Available for",
      items: ["None", "Option 1", "Option 2"],
      key: "availableFor",
      required: false
    }
  ]
};

export const PACAKGE_DEFAULT_VALUE = { key: "All", value: "" };

export const PackageTypes = {
  DEFAULT: "Default",
  SERVICE: "Service",
  GARMENT: "Garment",
  MULTI_SERVICE: "Multi Service",
  DISCOUNT_AND_SERVICE: "Discount and Service",
  DISCOUNT_AND_VOUCHER: "Discount and Voucher",
  UNPAID: "Unpaid"
};

// export const customerSearchApi = (clientId: string, search: string) =>
//   `${
//     process.env.REACT_APP_REST_URI
//   }/globalSearch/?client_id=${clientId}&search=${encodeURIComponent(search)}`;
export const packageInitialState = {
  name: "",
  description: "",
  amount: null as number | null,
  packageType: "FIX_DISCOUNT",
  discountPercent: null as number | null,
  walletBalance: null as number | null,
  validity: "Unlimited",
  isActive: false,
  isPopular: false,
  validServiceInputs: []
};

export const packageTypeOptions = [
  { key: "Fixed Discount", value: "FIX_DISCOUNT" },
  { key: "Variable Discount", value: "VARIABLE_DISCOUNT" },
  { key: "Garment Count", value: "COUNT" }
];

export const voucherTypeOptions = [
  { key: "Cash", value: "Cash" },
  { key: "Garment Count Discount", value: "Garment Count Discount" }
];

export const packageValidityOptions = [
  { key: "Unlimited", value: "Unlimited" },
  { key: "30 Days", value: 30 },
  { key: "60 Days", value: 60 },
  { key: "90 Days", value: 90 },
  { key: "120 Days", value: 120 },
  { key: "150 Days", value: 150 },
  { key: "180 Days", value: 180 },
  { key: "210 Days", value: 210 },
  { key: "240 Days", value: 240 },
  { key: "270 Days", value: 270 },
  { key: "300 Days", value: 300 },
  { key: "330 Days", value: 330 },
  { key: "360 Days", value: 360 },
  { key: "Custom", value: "custom" }
];
export const customerSearchApi = (clientId: string, search: string) =>
  `${
    process.env.REACT_APP_REST_URI
  }/globalSearch/?client_id=${clientId}&search=${encodeURIComponent(search)}`;

// Dummy data for Sales Table
export const dummyPackages = [
  {
    package: "50000_with 30% discount",
    count: 120,
    sales: 2400,
    noOfStoresSales: 5,
    rechargeCount: 80,
    recharge: 1600,
    noOfStoresRecharge: 3,
    totalCount: 200,
    total: 4000,
    noOfStoresTotal: 6,
    newSaleCount: 120,
    newSales: 2400,
    rechargeCountStoreManager: 80,
    rechargeStoreManager: 1600,
    totalStoreManager: 4000,
    storeCode: "T123",
    storeName: "Tumbledry Delhi"
  },
  {
    package: "Tumbledry Rs 2,000 Pro PackageTest",
    count: 90,
    sales: 1800,
    noOfStoresSales: 4,
    rechargeCount: 60,
    recharge: 1200,
    noOfStoresRecharge: 2,
    totalCount: 150,
    total: 3000,
    noOfStoresTotal: 5,
    newSaleCount: 90,
    newSales: 1800,
    rechargeCountStoreManager: 60,
    rechargeStoreManager: 1200,
    totalStoreManager: 3000,
    storeCode: "T123",
    storeName: "Tumbledry Delhi"
  },
  {
    package: "50000_with 30% discount",
    count: 60,
    sales: 1200,
    noOfStoresSales: 3,
    rechargeCount: 40,
    recharge: 800,
    noOfStoresRecharge: 2,
    totalCount: 100,
    total: 2000,
    noOfStoresTotal: 4,
    newSaleCount: 60,
    newSales: 1200,
    rechargeCountStoreManager: 40,
    rechargeStoreManager: 800,
    totalStoreManager: 2000,
    storeCode: "T123",
    storeName: "Tumbledry Delhi"
  },
  {
    package: "Tumbledry Rs 2,000 Pro PackageTest",
    count: 150,
    sales: 3000,
    noOfStoresSales: 6,
    rechargeCount: 100,
    recharge: 2000,
    noOfStoresRecharge: 4,
    totalCount: 250,
    total: 5000,
    noOfStoresTotal: 7,
    newSaleCount: 150,
    newSales: 3000,
    rechargeCountStoreManager: 100,
    rechargeStoreManager: 2000,
    totalStoreManager: 5000,
    storeCode: "T123",
    storeName: "Tumbledry Delhi"
  },
  {
    package: "50000_with 30% discount",
    count: 70,
    sales: 1400,
    noOfStoresSales: 3,
    rechargeCount: 50,
    recharge: 1000,
    noOfStoresRecharge: 2,
    totalCount: 120,
    total: 2400,
    noOfStoresTotal: 4,
    newSaleCount: 70,
    newSales: 1400,
    rechargeCountStoreManager: 50,
    rechargeStoreManager: 1000,
    totalStoreManager: 2400,
    storeCode: "T123",
    storeName: "Tumbledry Delhi"
  },
  {
    package: "Premium 10000 Package",
    count: 55,
    sales: 1100,
    noOfStoresSales: 2,
    rechargeCount: 30,
    recharge: 600,
    noOfStoresRecharge: 1,
    totalCount: 85,
    total: 1700,
    noOfStoresTotal: 3,
    newSaleCount: 55,
    newSales: 1100,
    rechargeCountStoreManager: 30,
    rechargeStoreManager: 600,
    totalStoreManager: 1700,
    storeCode: "T123",
    storeName: "Tumbledry Delhi"
  },
  {
    package: "Silver 5000 Package",
    count: 80,
    sales: 1600,
    noOfStoresSales: 3,
    rechargeCount: 45,
    recharge: 900,
    noOfStoresRecharge: 2,
    totalCount: 125,
    total: 2500,
    noOfStoresTotal: 4,
    newSaleCount: 80,
    newSales: 1600,
    rechargeCountStoreManager: 45,
    rechargeStoreManager: 900,
    totalStoreManager: 2500,
    storeCode: "T123",
    storeName: "Tumbledry Delhi"
  },
  {
    package: "Gold 20000 Package",
    count: 100,
    sales: 2000,
    noOfStoresSales: 4,
    rechargeCount: 70,
    recharge: 1400,
    noOfStoresRecharge: 3,
    totalCount: 170,
    total: 3400,
    noOfStoresTotal: 5,
    newSaleCount: 100,
    newSales: 2000,
    rechargeCountStoreManager: 70,
    rechargeStoreManager: 1400,
    totalStoreManager: 3400,
    storeCode: "T123",
    storeName: "Tumbledry Delhi"
  },
  {
    package: "Family 15000 Package",
    count: 65,
    sales: 1300,
    noOfStoresSales: 2,
    rechargeCount: 35,
    recharge: 700,
    noOfStoresRecharge: 1,
    totalCount: 100,
    total: 2000,
    noOfStoresTotal: 3,
    newSaleCount: 65,
    newSales: 1300,
    rechargeCountStoreManager: 35,
    rechargeStoreManager: 700,
    totalStoreManager: 2000,
    storeCode: "T123",
    storeName: "Tumbledry Delhi"
  },
  {
    package: "Student 3000 Package",
    count: 40,
    sales: 800,
    noOfStoresSales: 1,
    rechargeCount: 20,
    recharge: 400,
    noOfStoresRecharge: 1,
    totalCount: 60,
    total: 1200,
    noOfStoresTotal: 2,
    newSaleCount: 40,
    newSales: 800,
    rechargeCountStoreManager: 20,
    rechargeStoreManager: 400,
    totalStoreManager: 1200,
    storeCode: "T123",
    storeName: "Tumbledry Delhi"
  }
];

//Dummy Staffs table data
export const dummyStaffs = [
  {
    staff: "Zebag",
    count: 120,
    sales: 2400,
    noOfStoresSales: 5,
    rechargeCount: 80,
    recharge: 1600,
    noOfStoresRecharge: 3,
    totalCount: 200,
    total: 4000,
    noOfStoresTotal: 6,
    newSaleCount: 120,
    newSales: 2400,
    rechargeCountStoreManager: 80,
    rechargeStoreManager: 1600,
    totalStoreManager: 4000,
    storeCode: "T123",
    storeName: "Tumbledry Delhi"
  },
  {
    staff: "Pragya TD",
    count: 90,
    sales: 1800,
    noOfStoresSales: 4,
    rechargeCount: 60,
    recharge: 1200,
    noOfStoresRecharge: 2,
    totalCount: 150,
    total: 3000,
    noOfStoresTotal: 5,
    newSaleCount: 90,
    newSales: 1800,
    rechargeCountStoreManager: 60,
    rechargeStoreManager: 1200,
    totalStoreManager: 3000,
    storeCode: "T123",
    storeName: "Tumbledry Delhi"
  },
  {
    staff: "Garv",
    count: 60,
    sales: 1200,
    noOfStoresSales: 3,
    rechargeCount: 40,
    recharge: 800,
    noOfStoresRecharge: 2,
    totalCount: 100,
    total: 2000,
    noOfStoresTotal: 4,
    newSaleCount: 60,
    newSales: 1200,
    rechargeCountStoreManager: 40,
    rechargeStoreManager: 800,
    totalStoreManager: 2000,
    storeCode: "T123",
    storeName: "Tumbledry Delhi"
  },
  {
    staff: "Hariom",
    count: 150,
    sales: 3000,
    noOfStoresSales: 6,
    rechargeCount: 100,
    recharge: 2000,
    noOfStoresRecharge: 4,
    totalCount: 250,
    total: 5000,
    noOfStoresTotal: 7,
    newSaleCount: 150,
    newSales: 3000,
    rechargeCountStoreManager: 100,
    rechargeStoreManager: 2000,
    totalStoreManager: 5000,
    storeCode: "T123",
    storeName: "Tumbledry Delhi"
  },
  {
    staff: "Testing Store",
    count: 70,
    sales: 1400,
    noOfStoresSales: 3,
    rechargeCount: 50,
    recharge: 1000,
    noOfStoresRecharge: 2,
    totalCount: 120,
    total: 2400,
    noOfStoresTotal: 4,
    newSaleCount: 70,
    newSales: 1400,
    rechargeCountStoreManager: 50,
    rechargeStoreManager: 1000,
    totalStoreManager: 2400,
    storeCode: "T123",
    storeName: "Tumbledry Delhi"
  },
  {
    staff: "Amit Kumar",
    count: 85,
    sales: 1700,
    noOfStoresSales: 2,
    rechargeCount: 45,
    recharge: 900,
    noOfStoresRecharge: 1,
    totalCount: 130,
    total: 2600,
    noOfStoresTotal: 3,
    newSaleCount: 85,
    newSales: 1700,
    rechargeCountStoreManager: 45,
    rechargeStoreManager: 900,
    totalStoreManager: 2600,
    storeCode: "T123",
    storeName: "Tumbledry Delhi"
  },
  {
    staff: "Rohit Sharma",
    count: 110,
    sales: 2200,
    noOfStoresSales: 4,
    rechargeCount: 70,
    recharge: 1400,
    noOfStoresRecharge: 2,
    totalCount: 180,
    total: 3600,
    noOfStoresTotal: 5,
    newSaleCount: 110,
    newSales: 2200,
    rechargeCountStoreManager: 70,
    rechargeStoreManager: 1400,
    totalStoreManager: 3600,
    storeCode: "T123",
    storeName: "Tumbledry Delhi"
  },
  {
    staff: "Sneha Gupta",
    count: 95,
    sales: 1900,
    noOfStoresSales: 3,
    rechargeCount: 55,
    recharge: 1100,
    noOfStoresRecharge: 2,
    totalCount: 150,
    total: 3000,
    noOfStoresTotal: 4,
    newSaleCount: 95,
    newSales: 1900,
    rechargeCountStoreManager: 55,
    rechargeStoreManager: 1100,
    totalStoreManager: 3000,
    storeCode: "T123",
    storeName: "Tumbledry Delhi"
  },
  {
    staff: "Vikas Singh",
    count: 75,
    sales: 1500,
    noOfStoresSales: 2,
    rechargeCount: 35,
    recharge: 700,
    noOfStoresRecharge: 1,
    totalCount: 110,
    total: 2200,
    noOfStoresTotal: 3,
    newSaleCount: 75,
    newSales: 1500,
    rechargeCountStoreManager: 35,
    rechargeStoreManager: 700,
    totalStoreManager: 2200,
    storeCode: "T123",
    storeName: "Tumbledry Delhi"
  },
  {
    staff: "Priya Mehra",
    count: 105,
    sales: 2100,
    noOfStoresSales: 4,
    rechargeCount: 65,
    recharge: 1300,
    noOfStoresRecharge: 2,
    totalCount: 170,
    total: 3400,
    noOfStoresTotal: 5,
    newSaleCount: 105,
    newSales: 2100,
    rechargeCountStoreManager: 65,
    rechargeStoreManager: 1300,
    totalStoreManager: 3400,
    storeCode: "T123",
    storeName: "Tumbledry Delhi"
  }
];

export const packageFilterInitialState = {
  nameSearch: "",
  active: null,
  descriptionSearch: "",
  discount: {
    gte: "",
    lte: ""
  },
  validService: [],
  walletAmount: {
    gte: "",
    lte: ""
  }
};
