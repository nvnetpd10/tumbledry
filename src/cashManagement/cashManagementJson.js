// Need to remove this file during api intergration

export const cashManagementRows = Array.from({ length: 100 }, (_, index) => ({
  date: "19 May 2024",
  opening_balance: -982913875647.35,
  received: 6871.0,
  payment: 0.0,
  closing_balance: -982913875647.35
}));

export const cashManagementAdminRows = Array.from(
  { length: 100 },
  (_, index) => ({
    store_name: `Store ${String.fromCharCode(65 + (index % 26))}`, // Generate Store A to Store Z repeatedly
    opening_balance: -982913875647.35,
    received: 6871.0,
    payment: 0.0,
    closing_balance: -982913875647.35
  })
);

export const paymentManagementAdminRows = Array.from(
  { length: 100 },
  (_, index) => {
    const storeLetter = String.fromCharCode(65 + (index % 26)); // Generate Store A to Store Z repeatedly
    const paymentTypes = [
      "Advance - Cash",
      "Delivery - Cash",
      "Delivery - Paytm",
      "Package - Sale"
    ];
    const paymentType =
      paymentTypes[Math.floor(Math.random() * paymentTypes.length)]; // Randomly select a payment type
    const totalAmount = (Math.random() * 5000 + 200).toFixed(2); // Generate a random total amount between 200.00 and 5200.00

    return {
      store_name: `Store ${storeLetter}`,
      payment_type: paymentType,
      total: totalAmount
    };
  }
);

export const detailCashManagementRows = Array.from(
  { length: 100 },
  (_, index) => ({
    date: "19 May 2024",
    address: "Recd. Agt. Invoice# T13826",
    received: 6871.0,
    payment: 260.0,
    balance: -982913875647.35,
    user_id: "Testing Store",
    time_stamp: "21 May 2024 10:50:31 AM"
  })
);

export const accountReceivableRows = Array.from(
  { length: 100 },
  (_, index) => ({
    name: "Niraj Shukla",
    address: "Raipur",
    mobile: 1234567891,
    preference: "NA",
    orders: 1,
    pcs: 3,
    net_amount: 216,
    balance_pcs: 3,
    balance_amount: 216,
    first_visit: "13/4/24",
    last_visit: "13/4/24",
    registration: "Walk in"
  })
);
