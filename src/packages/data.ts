export interface Row {
  name: string;
  customers: number;
  stores: number;
  type: string;
  amount: number;
  validity: string;
}

export const rows: Row[] = [
  {
    name: "10000 TSO",
    customers: 2000,
    stores: 10,
    type: "Default",
    amount: 221,
    validity: "Unlimited"
  },
  {
    name: "5000 - Free Shoe",
    customers: 1000,
    stores: 5,
    type: "Service",
    amount: 110,
    validity: "Unlimited"
  },
  {
    name: "SuperSaver Package 2000 (10%)",
    customers: 500,
    stores: 10,
    type: "Garment",
    amount: 48,
    validity: "Unlimited"
  },
  {
    name: "5000 - Free Shoe",
    customers: 750,
    stores: 20,
    type: "Garment",
    amount: 38,
    validity: "Unlimited"
  }
];
export interface SummaryData {
  value: string;
  label: string;
}
export const summaryData: SummaryData[] = [
  { value: "2000/200000 (10%)", label: "Package Customers" },
  { value: "180000/200000 (90%)", label: "Non-Package Customer " }
];

export const section = {
  "HOME": "Home",
  "PACKAGES_INSIGHT": "Packages Insight & Sales",
  "UPSELL_PROSPECTS": "Upsell Prospects",
  "VIEW_AND_ASSIGN_PACKAGES": "View & Assign Packages"
}

export const customerPackageRows = [
  {
    packageName: "50000_with 30% discount",
    orders: 1,
    packageAmount: 5000,
    availableCredit: 2300,
    validity: "Unlimited",
    lastRecharge: "18 May 2025",
    status: "Active",
    action: ["Recharge", "Statement", "Saving"]
  },
  {
    packageName: "Tumbledry Rs 2,000 Pro PackageTest",
    orders: 2,
    packageAmount: 6000,
    availableCredit: 3300,
    validity: "1 year",
    lastRecharge: "18 May 2025",
    status: "Active",
    action: ["Recharge", "Statement", "Saving"]
  },
  {
    packageName: "Premium Rs 10,000 Package",
    orders: 3,
    packageAmount: 10000,
    availableCredit: 7500,
    validity: "2 years",
    lastRecharge: "10 Apr 2025",
    status: "Active",
    action: ["Recharge", "Statement", "Saving"]
  },
  {
    packageName: "Silver Rs 5,000 Package",
    orders: 5,
    packageAmount: 5000,
    availableCredit: 1200,
    validity: "6 months",
    lastRecharge: "05 Mar 2025",
    status: "Inactive",
    action: ["Recharge", "Statement", "Saving"]
  },
  {
    packageName: "Gold Rs 20,000 Package",
    orders: 7,
    packageAmount: 20000,
    availableCredit: 14500,
    validity: "1 year",
    lastRecharge: "22 May 2025",
    status: "Active",
    action: ["Recharge", "Statement", "Saving"]
  },
  {
    packageName: "Platinum Rs 50,000 Package",
    orders: 10,
    packageAmount: 50000,
    availableCredit: 30000,
    validity: "2 years",
    lastRecharge: "15 Jan 2025",
    status: "Active",
    action: ["Recharge", "Statement", "Saving"]
  },
  {
    packageName: "Student Rs 1,000 Mini Package",
    orders: 2,
    packageAmount: 1000,
    availableCredit: 200,
    validity: "3 months",
    lastRecharge: "28 Jun 2025",
    status: "Active",
    action: ["Recharge", "Statement", "Saving"]
  },
  {
    packageName: "Corporate Rs 1,00,000 Mega Package",
    orders: 20,
    packageAmount: 100000,
    availableCredit: 75000,
    validity: "3 years",
    lastRecharge: "01 Jul 2025",
    status: "Active",
    action: ["Recharge", "Statement", "Saving"]
  },
  {
    packageName: "Family Rs 15,000 Package",
    orders: 4,
    packageAmount: 15000,
    availableCredit: 6000,
    validity: "1 year",
    lastRecharge: "12 Feb 2025",
    status: "Inactive",
    action: ["Recharge", "Statement", "Saving"]
  },
  {
    packageName: "Introductory Rs 500 Package",
    orders: 1,
    packageAmount: 500,
    availableCredit: 50,
    validity: "1 month",
    lastRecharge: "20 Aug 2025",
    status: "Active",
    action: ["Recharge", "Statement", "Saving"]
  }
];

export const availablePackageRows = [
  {
    packageName: "Default 2000",
    packageDescription: "Lorem Ipsum",
    packageAmount: 5000,
    packageDiscount: 10,
    customerWalletAmount: 2000,
    voucher: ["Voucher 1", "Voucher 2", "Voucher 3"],
    garments: 4,
    services: ["Cleaning", "Laundry", "Shoes"],
    packageValidity: "Unlimited",
    voucherValidity: "Unlimited",
    totCustOnPackage: 100,
  },
  {
    packageName: "Default 5000",
    packageDescription: "Lorem Ipsum",
    packageAmount: 2500,
    packageDiscount: 15,
    customerWalletAmount: 2500,
    voucher: [],
    garments: 2,
    services: ["Dry Cleaning", "Laundry"],
    packageValidity: "Unlimited",
    voucherValidity: "Unlimited",
    totCustOnPackage: 75,
  },
  {
    packageName: "Default 1000",
    packageDescription: "Lorem Ipsum",
    packageAmount: 1500,
    packageDiscount: 20,
    customerWalletAmount: 2000,
    voucher: ["Voucher 1", "Voucher 2", "Voucher 3"],
    garments: 1,
    services: ["Laundry"],
    packageValidity: "Unlimited",
    voucherValidity: "Unlimited",
    totCustOnPackage: 120,
  },
  {
    packageName: "Package 1",
    packageDescription: "Recharge Rs. 5000 & get Rs. 7000 wallet balance with 25% discount on all services",
    packageAmount: 5000,
    packageDiscount: 25,
    customerWalletAmount: 7000,
    voucher: [],
    garments: 6,
    services: ["Cleaning", "Laundry", "Shoes", "Ironing"],
    packageValidity: "Unlimited",
    voucherValidity: "Unlimited",
    totCustOnPackage: 210,
  },
  {
    packageName: "Package 2",
    packageDescription: "Pay Rs. 1000 & get Rs. 1050 wallet balance with 5% discount on ironing services",
    packageAmount: 1000,
    packageDiscount: 5,
    customerWalletAmount: 1050,
    voucher: ["Voucher 1", "Voucher 2", "Voucher 3"],
    garments: 2,
    services: ["Ironing"],
    packageValidity: "Unlimited",
    voucherValidity: "Unlimited",
    totCustOnPackage: 40,
  },
  {
    packageName: "Package 3",
    packageDescription: "Pay Rs. 2500 & get Rs. 2800 in wallet balance with 12% discount on shoes cleaning",
    packageAmount: 2500,
    packageDiscount: 12,
    customerWalletAmount: 2800,
    voucher: [],
    garments: 3,
    services: ["Shoes", "Laundry"],
    packageValidity: "Unlimited",
    voucherValidity: "Unlimited",
    totCustOnPackage: 95,
  },
  {
    packageName: "Package 4",
    packageDescription: "Recharge Rs. 2000 & get Rs. 2400 wallet balance with 18% discount on premium laundry",
    packageAmount: 2000,
    packageDiscount: 18,
    customerWalletAmount: 2400,
    voucher: ["Voucher 1", "Voucher 2", "Voucher 3"],
    garments: 3,
    services: ["Premium Laundry", "Cleaning"],
    packageValidity: "Unlimited",
    voucherValidity: "Unlimited",
    totCustOnPackage: 60,
  },
  {
    packageName: "Package 5",
    packageDescription: "Pay Rs. 4000 & get Rs. 5000 wallet balance with 22% discount on all garments",
    packageAmount: 4000,
    packageDiscount: 22,
    customerWalletAmount: 5000,
    voucher: [],
    garments: 5,
    services: ["Laundry", "Ironing", "Cleaning"],
    packageValidity: "Unlimited",
    voucherValidity: "Unlimited",
    totCustOnPackage: 150,
  },
  {
    packageName: "Package 6",
    packageDescription: "Recharge Rs. 6000 & get Rs. 8000 wallet balance with 28% discount on bulk laundry",
    packageAmount: 6000,
    packageDiscount: 28,
    customerWalletAmount: 8000,
    voucher: ["Voucher1", "Voucher2", "Voucher3"],
    garments: 7,
    services: ["Bulk Laundry", "Shoes", "Ironing"],
    packageValidity: "Unlimited",
    voucherValidity: "Unlimited",
    totCustOnPackage: 300,
  },
  {
    packageName: "Package 7",
    packageDescription: "Pay Rs. 10000 & get Rs. 15000 wallet balance with 35% discount on all premium services",
    packageAmount: 10000,
    packageDiscount: 35,
    customerWalletAmount: 15000,
    voucher: [],
    garments: 10,
    services: ["All"],
    packageValidity: "Unlimited",
    voucherValidity: "Unlimited",
    totCustOnPackage: 500,
  },
];

