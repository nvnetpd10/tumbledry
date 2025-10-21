import moment from "moment-timezone";

export const monthColumnHeaders24 = [
  "",
  "Jul'22",
  "Aug'22",
  "Sep'22",
  "Oct'22",
  "Nov'22",
  "Dec'22",
  "Jan'23",
  "Feb'23",
  "Mar'23",
  "Apr'23",
  "May'23",
  "Jun'23",
  "Aug'23",
  "Sep'23",
  "Oct'23",
  "Nov'23",
  "Dec'23",
  "Jan'24",
  "Feb'24",
  "Mar'24",
  "Apr'24",
  "May'24",
  "Jun'24",
  "Best in Class (May'24)"
];

export const revenuRowData = [
  {
    name: "Overall",
    values: Array(23)
      .fill("15,30,000")
      .concat("50,00,000")
  },
  {
    name: "New Customers",
    values: Array(23)
      .fill("2,00,000")
      .concat("30,00,000")
  },
  {
    name: "Existing Customers",
    values: Array(23)
      .fill("3,00,000")
      .concat("40,00,000")
  },
  {
    name: "Offline",
    values: Array(23)
      .fill("1,50,000")
      .concat("50,00,000")
  },
  {
    name: "Online",
    values: Array(23)
      .fill("3,00,000")
      .concat("20,00,000")
  },
  {
    name: "W+F",
    values: Array(23)
      .fill("50,000")
      .concat("10,00,000")
  },
  {
    name: "W+I",
    values: Array(23)
      .fill("70,000")
      .concat("50,00,000")
  },
  {
    name: "CL",
    values: Array(23)
      .fill("4,00,000")
      .concat("50,00,000")
  },
  {
    name: "Shoes",
    values: Array(23)
      .fill("15,000")
      .concat("50,00,000")
  },
  {
    name: "Carpets",
    values: Array(23)
      .fill("15,000")
      .concat("50,00,000")
  },
  {
    name: "Curtains",
    values: Array(23)
      .fill("15,000")
      .concat("50,00,000")
  },
  {
    name: "Steam Iron",
    values: Array(23)
      .fill("15,000")
      .concat("50,00,000")
  }
];

export const customerRowData = [
  {
    name: "New Customers",
    values: Array(23)
      .fill("500")
      .concat("20,000")
  },
  {
    name: "Existing Customers",
    values: Array(23)
      .fill("700")
      .concat("10,000")
  },
  {
    name: "Total Customers",
    values: Array(23)
      .fill("12000")
      .concat("10,000")
  }
];

export const arpuRowData = [
  {
    name: "Overall ARPU",
    values: Array(23)
      .fill("157000")
      .concat("200000")
  },
  {
    name: "New Customers ARPU",
    values: Array(23)
      .fill("20000")
      .concat("100000")
  },
  {
    name: "Existing Customers ARPU",
    values: Array(23)
      .fill("30000")
      .concat("150000")
  },
  {
    name: "Offline",
    values: Array(23)
      .fill("15000")
      .concat("100000")
  },
  {
    name: "Online",
    values: Array(23)
      .fill("30000")
      .concat("200000")
  },
  {
    name: "Package Customer",
    values: Array(23)
      .fill("50000")
      .concat("200000")
  },
  {
    name: "Non Package Customer",
    values: Array(23)
      .fill("7000")
      .concat("200000")
  }
];

export const repeatTrendsColumnHeaders = [
  "Unique Customers",
  "Jul'22",
  "Aug'22",
  "Sep'22",
  "Oct'22",
  "Nov'22",
  "Dec'22",
  "Jan'23",
  "Feb'23",
  "Mar'23",
  "Apr'23",
  "May'23",
  "Jun'23",
  "Grand Total",
  "Repeat %",
  "Balance base"
];

export const repeatTrendsColumnRowData = [
  {
    name: "Jun'24",
    values: [
      "500",
      "50",
      "50",
      "50",
      "30",
      "20",
      "10",
      "",
      "",
      "",
      "",
      "",
      "",
      "160",
      "32%",
      "340"
    ]
  },
  {
    name: "Jul'24",
    values: [
      "400",
      "",
      "50",
      "50",
      "30",
      "20",
      "30",
      "50",
      "",
      "",
      "",
      "",
      "",
      "230",
      "46%",
      "170"
    ]
  },
  {
    name: "Aug'24",
    values: [
      "600",
      "",
      "",
      "50",
      "30",
      "20",
      "10",
      "10",
      "10",
      "",
      "",
      "",
      "",
      "130",
      "26%",
      "120"
    ]
  },
  {
    name: "Sep'24",
    values: [
      "450",
      "",
      "",
      "",
      "30",
      "80",
      "20",
      "10",
      "10",
      "50",
      "",
      "",
      "",
      "200",
      "40%",
      "250"
    ]
  },
  {
    name: "Oct'24",
    values: [
      "500",
      "",
      "",
      "",
      "",
      "50",
      "20",
      "30",
      "10",
      "20",
      "20",
      "",
      "",
      "150",
      "30%",
      "250"
    ]
  },
  {
    name: "Nov'24",
    values: [
      "500",
      "",
      "",
      "",
      "",
      "",
      "50",
      "50",
      "50",
      "20",
      "20",
      "10",
      "",
      "200",
      "40%",
      "300"
    ]
  },
  {
    name: "Dec'24",
    values: [
      "500",
      "",
      "",
      "",
      "",
      "",
      "",
      "50",
      "100",
      "30",
      "30",
      "30",
      "10",
      "250",
      "50%",
      "250"
    ]
  },
  {
    name: "Jan'24",
    values: [
      "450",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "10",
      "10",
      "10",
      "10",
      "10",
      "450",
      "90%",
      "50"
    ]
  },
  {
    name: "Feb'24",
    values: [
      "500",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "20",
      "10",
      "20",
      "50",
      "300",
      "60%",
      "200"
    ]
  },
  {
    name: "Mar'24",
    values: [
      "500",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "50",
      "40",
      "10",
      "300",
      "60%",
      "200"
    ]
  },
  {
    name: "Apr'24",
    values: [
      "500",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "50",
      "10",
      "440",
      "88%",
      "60"
    ]
  },
  {
    name: "May'24",
    values: [
      "500",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "80",
      "420",
      "84%",
      "20"
    ]
  },
  {
    name: "Jun'24",
    values: [
      "00",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "00",
      "00%",
      "00"
    ]
  }
];

export const packageBalanceGreaterColumn = [
  "",
  "Aug'22",
  "Sep'22",
  "Oct'22",
  "Nov'22",
  "Dec'22",
  "Jan'23",
  "Feb'23",
  "Mar'23",
  "Apr'23",
  "May'23",
  "Jun'23",
  "Aug'23",
  "Sep'23",
  "Oct'23",
  "Nov'23",
  "Dec'23",
  "Jan'24",
  "Feb'24",
  "Mar'24",
  "Apr'24",
  "May'24",
  "Jun'24",
  "Best in Class (May'24)"
];

export const packageBalanceGreaterRowData = [
  {
    name: "No. of Customers with Package balance greater than ₹ 500",
    values: [
      "400",
      "500",
      "600",
      "400",
      "200",
      "400",
      "500",
      "300",
      "200",
      "100",
      "200",
      "300",
      "100",
      "500"
    ]
  },
  {
    name: "Order of Package customer %",
    values: Array(14).fill("20%")
  },
  {
    name: "Package balance low (not renewed) customer ordered on rack rate",
    values: [
      "400",
      "500",
      "600",
      "400",
      "200",
      "400",
      "500",
      "300",
      "200",
      "100",
      "200",
      "300",
      "100",
      "500"
    ]
  },
  {
    name: " Total complaints",
    values: [
      "400",
      "500",
      "600",
      "400",
      "200",
      "400",
      "500",
      "300",
      "200",
      "100",
      "200",
      "300",
      "100",
      "500"
    ]
  },
  {
    name: "Total Orders",
    values: [
      "400",
      "500",
      "600",
      "400",
      "200",
      "400",
      "500",
      "300",
      "200",
      "100",
      "200",
      "300",
      "100",
      "500"
    ]
  },
  {
    name: "Call center complaints %",
    values: Array(14).fill("30%")
  },
  {
    name: "Pick up on time ",
    values: [
      "400",
      "500",
      "600",
      "400",
      "200",
      "400",
      "500",
      "300",
      "200",
      "100",
      "200",
      "300",
      "100",
      "500"
    ]
  },
  {
    name: "Delivery on time",
    values: [
      "400",
      "500",
      "600",
      "400",
      "200",
      "400",
      "500",
      "300",
      "200",
      "100",
      "200",
      "300",
      "100",
      "500"
    ]
  },
  {
    name: "Digital Conversion % (for new customers)",
    values: Array(14).fill("30%")
  }
];

export const packageBalanceLowColumn = [
  "",
  "Aug'22",
  "Sep'22",
  "Oct'22",
  "Nov'22",
  "Dec'22",
  "Jan'23",
  "Feb'23",
  "Mar'23",
  "Apr'23",
  "May'23",
  "Jun'23",
  "Aug'23",
  "Sep'23",
  "Oct'23",
  "Nov'23",
  "Dec'23",
  "Jan'24",
  "Feb'24",
  "Mar'24",
  "Apr'24",
  "May'24",
  "Jun'24",
  "Best in Class (May'24)"
];

export const packageBalanceLowRowData = [
  {
    name: "Customers Placed Single orders in Last 6 months",
    values: [
      "10",
      "10",
      "10",
      "10",
      "20",
      "30",
      "20",
      "25",
      "10",
      "20",
      "20",
      "25",
      "10",
      "10"
    ]
  },
  {
    name: "Regular customers from last 3-3 months out of package",
    values: [
      "10",
      "10",
      "10",
      "10",
      "20",
      "30",
      "20",
      "25",
      "10",
      "20",
      "20",
      "25",
      "10",
      "10"
    ]
  }
];

export const complaintsOrdersCallCenterColumn = [
  "",
  "Aug'22",
  "Sep'22",
  "Oct'22",
  "Nov'22",
  "Dec'22",
  "Jan'23",
  "Feb'23",
  "Mar'23",
  "Apr'23",
  "May'23",
  "Jun'23",
  "Aug'23",
  "Sep'23",
  "Oct'23",
  "Nov'23",
  "Dec'23",
  "Jan'24",
  "Feb'24",
  "Mar'24",
  "Apr'24",
  "May'24",
  "Jun'24",
  "Best in Class (May'24)"
];

export const complaintsOrdersCallCenterRowData = [
  {
    name: "Total Complaints",
    values: Array(13)
      .fill("10")
      .concat("0")
  },
  {
    name: "Total Orders",
    values: Array(13)
      .fill("100")
      .concat("1000")
  },
  {
    name: "Call Centre complaints %",
    values: Array(13)
      .fill("10%")
      .concat("0")
  }
];

export const pickupDeliveryColumn = [
  "",
  "Jun'23",
  "Jul'23",
  "Aug'23",
  "Sep'23",
  "Oct'23",
  "Nov'23",
  "Dec'23",
  "Jan'24",
  "Feb'24",
  "Mar'24",
  "Apr'24",
  "May'24",
  "Jun'24",
  "Best in Class (May'24)"
];

export const pickupDeliveryRowData = [
  {
    name: "Pick up on time",
    values: [
      "100",
      "100",
      "200",
      "100",
      "50",
      "100",
      "200",
      "160",
      "150",
      "120",
      "100",
      "125%",
      "150"
    ]
  },
  {
    name: "Delivery on time",
    values: [
      "100",
      "100",
      "200",
      "100",
      "50",
      "100",
      "200",
      "160",
      "150",
      "120",
      "100",
      "125%",
      "150"
    ]
  }
];



export const clothesMovementColumn = [
  "",
  "01",
  "02",
  "03",
  "04",
  "05",
  "06",
  "07",
  "08",
  "09",
  "10",
  "11",
  "May'24 avg"
];

export const clothesMovementRowData = [
  {
    name: "Clothes In",
    values: Array(12).fill("100")
  },
  {
    name: "Clothes Ready",
    values: Array(12).fill("100")
  },
  {
    name: "Pendency Clothes ",
    values: Array(12).fill("100")
  },
  {
    name: "Delivered",
    values: Array(12).fill("100")
  }
];

export const keyPackagingColumn = [
  "Key Packaging",
  "Unit",
  "Dec'23",
  "Jan'24",
  "Feb'24",
  "Mar'24",
  "Apr'24",
  "May'24",
  "Jun'24"
];

export const keyPackagingRowData = [
  {
    name: "Packaging 1",
    values: Array(8).fill("100")
  },
  {
    name: "Packaging 2",
    values: Array(8).fill("100")
  },
  {
    name: "Packaging 3",
    values: Array(8).fill("100")
  },
  {
    name: "Packaging 4",
    values: Array(8).fill("100")
  },
  {
    name: "Packaging 5",
    values: Array(8).fill("100")
  },
  {
    name: "Grand Total of Packaging (in rupees)",
    values: Array(8).fill("100")
  },
  {
    name: "Total revenue",
    values: Array(8).fill("100")
  },
  {
    name: "% of Revenue",
    values: ["0.37%"]
  }
];

export const chemicalsColumn = [
  "Chemicals",
  "Unit",
  "Dec'23",
  "Jan'24",
  "Feb'24",
  "Mar'24",
  "Apr'24",
  "May'24",
  "Jun'24",
];

export const chemicalsRowData = [
  {
    name: "Chemical 1",
    unit: "kg", 
    values: Array(8).fill("100")
  },
  {
    name: "Chemical 2",
    values: Array(8).fill("100")
  },
  {
    name: "Chemical 3",
    values: Array(8).fill("100")
  },
  {
    name: "Chemical 4",
    values: Array(8).fill("100")
  },
  {
    name: "Chemical 5",
    values: Array(8).fill("100")
  },
  {
    name: "Grand Total of Chemical (in rupees)",
    values: Array(8).fill("₹100")
  },
  {
    name: "Total revenue",
    values: Array().fill("100")
  },
  {
    name: "% of Revenue",
    values: ["0.37%"]
  }
];

export const oppurtunityTable2Column = [
  "Base of 500 Blanket - Customer ever taken blanket service from us in last 12 month or last 6 month active customer = unique of both",
  "Unique Customer",
  "Jan'24",
  "Feb'24",
  "Mar'24",
  "Apr'24",
  "May'24",
  "Jun'24",
  "Jul'24",
  "Bal Value"
];

export const oppurtunityTable3Column = [
  "",
  "Jan'24",
  "Feb'24",
  "Mar'24",
  "Apr'24",
  "May'24",
  "Jun'24",
  "Best in class (May'24)"
];

export const oppurtunityTable3RowData = [
  {
    name: "Customers having greater than 1k orders but no package",
    values: Array(7).fill("100")
  },
  {
    name: "Customers Placed Single orders in Last 6 months",
    values: Array(7).fill("100")
  },
  {
    name: "Regular customers from last 3-3 months out of package",
    values: Array(7).fill("100")
  }
];

export const digitalConversionColumn = [
  "",
  "Jun'24",
  "Jul'24",
  "Aug'24",
  "Sep'24",
  "Oct'24",
  "Nov'24",
  "Dec'24",
  "Jan'25",
  "Feb'25",
  "Mar'25",
  "Apr'25",
  "May'25",
  "Jun'25",
  "Best in Class (May’24)"
];

export const digitalConversionRowData = [
  {
    name: "Digital Conversion % (for new customers)",
    values: [
      "10%",
      "20%",
      "30%",
      "40%",
      "50%",
      "10%",
      "20%",
      "30%",
      "20%",
      "20%",
      "10%",
      "20%",
      "22%"
    ]
  }
];

export const undeliveredColumn = [
  "",
  "Jun'24",
  "Jul'24",
  "Aug'24",
  "Sep'24",
  "Oct'24",
  "Nov'24",
  "Dec'24",
  "Jan'25",
  "Feb'25",
  "Mar'25",
  "Apr'25",
  "May'25",
  "Jun'25",
  "Best in Class (May’24)"
];

export const undeliveredRowData = [
  {
    name: "Greater than 10 days undelivered",
    values: [
      "100",
      "100",
      "200",
      "100",
      "50",
      "100",
      "200",
      "160",
      "150",
      "120",
      "100",
      "120",
      "150"
    ]
  }
];

export const oppurtunityLast6MonthColumn = [
  "In last 6 months customer has given 3 order minimum-fixed base (2000)",
  "Dec'23",
  "Jan'24",
  "Feb'24",
  "Mar'24",
  "Apr'24",
  "May'24",
  "Jun'24",
  "Best in Class (May’24)"
];

export const oppurtunityLast6MonthRowData = [
  {
    name:
      "Only DC (In last 6 months this customer has given 3 order minimum and that too in DC) Need both Count and %",
    values: [
      { count: "300", percentage: "20%" },
      { count: "300", percentage: "20%" },
      { count: "300", percentage: "20%" },
      { count: "300", percentage: "20%" },
      { count: "300", percentage: "20%" },
      { count: "300", percentage: "20%" },
      { count: "300", percentage: "20%" },
      { count: "1000" }
    ]
  },
  {
    name:
      "Only Laundry (In last 6 months this customer has got only Laundry done) Need both Count and %",
    values: [
      { count: "100", percentage: "20%" },
      { count: "120", percentage: "20%" },
      { count: "120", percentage: "20%" },
      { count: "120", percentage: "20%" },
      { count: "120", percentage: "20%" },
      { count: "120", percentage: "20%" },
      { count: "120", percentage: "20%" },
      { count: "1200" }
    ]
  },
  {
    name: "Package balance low (not renewed) customer ordered on rack rate",
    values: [
      { count: "100", percentage: "20%" },
      { count: "120", percentage: "20%" },
      { count: "120", percentage: "20%" },
      { count: "120", percentage: "20%" },
      { count: "120", percentage: "20%" },
      { count: "120", percentage: "20%" },
      { count: "120", percentage: "20%" },
      { count: "1200" }
    ]
  },
  {
    name: "No Shoe",
    values: [
      { count: "200", percentage: "20%" },
      { count: "225", percentage: "20%" },
      { count: "225", percentage: "20%" },
      { count: "225", percentage: "20%" },
      { count: "225", percentage: "20%" },
      { count: "225", percentage: "20%" },
      { count: "225", percentage: "20%" },
      { count: "500" }
    ]
  },
  {
    name: "Only Men's DC",
    values: [
      { count: "75", percentage: "20%" },
      { count: "85", percentage: "20%" },
      { count: "85", percentage: "20%" },
      { count: "85", percentage: "20%" },
      { count: "85", percentage: "20%" },
      { count: "85", percentage: "20%" },
      { count: "85", percentage: "20%" },
      { count: "850" }
    ]
  },
  {
    name: "Only Women's DC",
    values: [
      { count: "80", percentage: "20%" },
      { count: "90", percentage: "20%" },
      { count: "90", percentage: "20%" },
      { count: "90", percentage: "20%" },
      { count: "90", percentage: "20%" },
      { count: "90", percentage: "20%" },
      { count: "90", percentage: "20%" },
      { count: "900" }
    ]
  }
];

export const packageBalanceGreaterColumnHeader = [
  "",
  "Jun'23",
  "Jul'23",
  "Aug'23",
  "Sep'23",
  "Oct'23",
  "Nov'23",
  "Dec'23",
  "Jan'24",
  "Feb'24",
  "Mar'24",
  "Apr'24",
  "May'24",
  "Jun'24",
  "Best in Class (May'24)"
];

export const packageBalanceLowColumnHeader = [
  "",
  "Jun'23",
  "Jul'23",
  "Aug'23",
  "Sep'23",
  "Oct'23",
  "Nov'23",
  "Dec'23",
  "Jan'24",
  "Feb'24",
  "Mar'24",
  "Apr'24",
  "May'24",
  "Jun'24",
  "Best in Class (May'24)"
];

export const complaintsOrdersCallCenterColumnHeader = [
  "",
  "Jun'23",
  "Jul'23",
  "Aug'23",
  "Sep'23",
  "Oct'23",
  "Nov'23",
  "Dec'23",
  "Jan'24",
  "Feb'24",
  "Mar'24",
  "Apr'24",
  "May'24",
  "Jun'24",
  "Best in Class (May'24)"
];

export const chemicalChartData = [
  {
    name: "Jan",
    chemical1: 10200,
    chemical2: 12100,
    chemical3: 11800,
    chemical4: 21500,
    chemical5: 11200,
    totalChemical: 9800
  },
  {
    name: "Feb",
    chemical1: 11300,
    chemical2: 12200,
    chemical3: 11850,
    chemical4: 21600,
    chemical5: 11300,
    totalChemical: 10250
  },
  {
    name: "Mar",
    chemical1: 13400,
    chemical2: 12150,
    chemical3: 11900,
    chemical4: 21700,
    chemical5: 11250,
    totalChemical: 10400
  },
  {
    name: "Apr",
    chemical1: 13100,
    chemical2: 12000,
    chemical3: 11750,
    chemical4: 21550,
    chemical5: 11100,
    totalChemical: 9500
  },
  {
    name: "May",
    chemical1: 13500,
    chemical2: 12250,
    chemical3: 11950,
    chemical4: 21800,
    chemical5: 11400,
    totalChemical: 10900
  },
  {
    name: "Jun",
    chemical1: 13600,
    chemical2: 12300,
    chemical3: 12000,
    chemical4: 21850,
    chemical5: 11450,
    totalChemical: 11200
  },
  {
    name: "Jul",
    chemical1: 13700,
    chemical2: 12400,
    chemical3: 12100,
    chemical4: 21900,
    chemical5: 11500,
    totalChemical: 11600
  },
  {
    name: "Aug",
    chemical1: 13800,
    chemical2: 12450,
    chemical3: 12150,
    chemical4: 22000,
    chemical5: 11550,
    totalChemical: 11950
  },
  {
    name: "Sep",
    chemical1: 13900,
    chemical2: 12500,
    chemical3: 12200,
    chemical4: 22050,
    chemical5: 11600,
    totalChemical: 12250
  },
  {
    name: "Oct",
    chemical1: 14000,
    chemical2: 12550,
    chemical3: 12250,
    chemical4: 22100,
    chemical5: 11650,
    totalChemical: 12550
  },
  {
    name: "Nov",
    chemical1: 14100,
    chemical2: 12600,
    chemical3: 12300,
    chemical4: 22150,
    chemical5: 11700,
    totalChemical: 12850
  },
  {
    name: "Dec",
    chemical1: 14200,
    chemical2: 12650,
    chemical3: 12350,
    chemical4: 22200,
    chemical5: 11750,
    totalChemical: 13150
  }
];

export const packagingChartData = [
  {
    name: "Jan",
    packaging1: 10200,
    packaging2: 12100,
    packaging3: 11800,
    packaging4: 21500,
    packaging5: 11200,
    totalPackaging: 9800
  },
  {
    name: "Feb",
    packaging1: 11300,
    packaging2: 12200,
    packaging3: 11850,
    packaging4: 21600,
    packaging5: 11300,
    totalPackaging: 10250
  },
  {
    name: "Mar",
    packaging1: 13400,
    packaging2: 12150,
    packaging3: 11900,
    packaging4: 21700,
    packaging5: 11250,
    totalPackaging: 10400
  },
  {
    name: "Apr",
    packaging1: 13100,
    packaging2: 12000,
    packaging3: 11750,
    packaging4: 21550,
    packaging5: 11100,
    totalPackaging: 9500
  },
  {
    name: "May",
    packaging1: 13500,
    packaging2: 12250,
    packaging3: 11950,
    packaging4: 21800,
    packaging5: 11400,
    totalPackaging: 10900
  },
  {
    name: "Jun",
    packaging1: 13600,
    packaging2: 12300,
    packaging3: 12000,
    packaging4: 21850,
    packaging5: 11450,
    totalPackaging: 11200
  },
  {
    name: "Jul",
    packaging1: 13700,
    packaging2: 12400,
    packaging3: 12100,
    packaging4: 21900,
    packaging5: 11500,
    totalPackaging: 11600
  },
  {
    name: "Aug",
    packaging1: 13800,
    packaging2: 12450,
    packaging3: 12150,
    packaging4: 22000,
    packaging5: 11550,
    totalPackaging: 11950
  },
  {
    name: "Sep",
    packaging1: 13900,
    packaging2: 12500,
    packaging3: 12200,
    packaging4: 22050,
    packaging5: 11600,
    totalPackaging: 12250
  },
  {
    name: "Oct",
    packaging1: 14000,
    packaging2: 12550,
    packaging3: 12250,
    packaging4: 22100,
    packaging5: 11650,
    totalPackaging: 12550
  },
  {
    name: "Nov",
    packaging1: 14100,
    packaging2: 12600,
    packaging3: 12300,
    packaging4: 22150,
    packaging5: 11700,
    totalPackaging: 12850
  },
  {
    name: "Dec",
    packaging1: 14200,
    packaging2: 12650,
    packaging3: 12350,
    packaging4: 22200,
    packaging5: 11750,
    totalPackaging: 13150
  }
];

export const revenueRowDefinitions = [
  { label: "Overall", key: "totalRevenue" },
  { label: "New Customer", key: "newCustomerRevenue" },
  { label: "Existing Customer", key: "existingCustomerRevenue" },
  { label: "Offline", key: "offlineCustomerRevenue" },
  { label: "Online", key: "onlineCustomerRevenue" },
  { label: "W + F", key: "washFoldRevenue" },
  { label: "W + I", key: "washIronRevenue" },
  { label: "CL", key: "cleaningRevenue" },
  { label: "Shoes", key: "shoesRevenue" },
  { label: "Carpets", key: "carpetRevenue" },
  { label: "Curtains", key: "curtainRevenue" },
  { label: "Steam Iron", key: "steamIronRevenue" },
  { label: "Other", key: "otherServicesRevenue" }
];

export const othersRowDefinitions = [
  {
    label: "Customers Placed Single orders in Last 6 months",
    key: "customerWithSingleOrder"
  },
  {
    label: "Regular customers from last 3-3 months out of package",
    key: "customerWithOutOfPackage"
  },
  {
    label: "Customer registered, but not placed any order",
    key: "customerWithOutOfPackage"
  }
];

export const opportunityRowDefinitions = [
  {
    label: "In last 6 months customer has given 3 order minimum",
    key: "orderMinimumFixedBase2000",
    percentKey: "minimimOrderPercentage"
  },
  {
    label:
      "Only DC (In last 6 months this customer has given 3 order minimum and that too in DC) Need both Count and %",
    key: "onlyDc",
    percentKey: "onlyDcPercentage"
  },
  {
    label:
      "Only Laundry(In last 6 months this customer has got only Laundry done) Need both Count and %",
    key: "onlyLaundry",
    percentKey: "onlyLaundryPercentage"
  },
  { label: "No Shoe", key: "noShoe", percentKey: "noShoePercentage" },
  { label: "Only Men's DC", key: "onlyMenDc", percentKey: "menDcPercentage" },
  {
    label: "Only Women's DC",
    key: "onlyWomenDc",
    percentKey: "womenDcPercentage"
  }
];

export const revenueListItem = [
  { key: "Overall", value: "totalRevenue", color: "#70CED6" },
  { key: "New Customer", value: "newCustomerRevenue", color: "#99D670" },
  {
    key: "Existing Customer",
    value: "existingCustomerRevenue",
    color: "#707FD6"
  },
  { key: "Offline", value: "offlineCustomerRevenue", color: "#008BCE" },
  { key: "Online", value: "onlineCustomerRevenue", color: "#E8F700" },
  { key: "W + F", value: "washFoldRevenue", color: "#6A089F" },
  { key: "W + I", value: "washIronRevenue", color: "#40FFC9" },
  { key: "CL", value: "cleaningRevenue", color: "#C3C307" },
  { key: "Shoes", value: "shoesRevenue", color: "#FF8B4D" },
  { key: "Carpets", value: "carpetRevenue", color: "#CE008D" },
  { key: "Curtains", value: "curtainRevenue", color: "#f53b31" },
  { key: "Steam Iron", value: "steamIronRevenue", color: "#eaed85" },
  { key: "Other", value: "otherServicesRevenue", color: "#2f7842" }
  // { key: "Best in class", value: "bestInClass",color: "#f5f5f5" }
];

export const avgBillListItem = [
  {
    key: "Existing Customer",
    value: "existingCustomerRevenue",
    color: "#FF0000"
  },
  { key: "New Customer", value: "newCustomerRevenue", color: "#00C5DC" },
  { key: "Total", value: "totalRevenue", color: "#FFA800" }
];

export const customerRowDefinitions = [
  { label: "Total Customer", key: "totalCount" },
  { label: "New Customer", key: "newCustomerCount" },
  { label: "Existing Customer", key: "existingCustomerCount" }
];

export const arpuRowDefinitions = [
  { label: "Overall", key: "totalRevenue" },
  { label: "New Customers", key: "newCustomerRevenue" },
  { label: "Existing Customers", key: "existingCustomerRevenue" }
];

export const chartConfigs3 = [
  {
    type: "bar",
    dataKey: "existingCustomerRevenue",
    color: "#FF0000"
  },
  {
    type: "bar",
    dataKey: "newCustomerRevenue",
    color: "#00C5DC"
  },
  {
    type: "bar",
    dataKey: "totalRevenue",
    color: "#FFA800"
  }
];

export const customerChartConfig = [
  {
    type: "line",
    dataKey: "totalCount",
    color: "#70CDD5"
  },
  {
    type: "line",
    dataKey: "existingCustomerCount",
    color: "#99D670"
  },
  {
    type: "line",
    dataKey: "newCustomerCount",
    color: "#707FD6"
  }
];

export const customerCountListItem = [
  {
    key: "Total Customer",
    value: "totalCount",
    color: "#70CDD5"
  },
  {
    key: "Existing Customer",
    value: "existingCustomerCount",
    color: "#99D670"
  },
  { key: "New Customer", value: "newCustomerCount", color: "#707FD6" }
];

export const clothesMovementChartData = data => {
  return (
    data?.map(item => {
      return {
        name: item?.dayMonth ?? "00",
        clothesIn: item?.clothesIn ?? 0,
        clothesReady: item?.clothesReady ?? 0,
        pendencyClothes: item?.pendencyClothes ?? 0,
        delivered: item?.Delivered ?? 0
      };
    }) || []
  );
};

export const clothesMovementChartConfig = [
  {
    type: "line",
    dataKey: "clothesIn",
    color: "#70CDD5"
  },
  {
    type: "line",
    dataKey: "clothesReady",
    color: "#FF0EBB"
  },
  {
    type: "line",
    dataKey: "pendencyClothes",
    color: "#99D670"
  },
  {
    type: "line",
    dataKey: "delivered",
    color: "#707FD6"
  }
  // {
  //   type: "line",
  //   dataKey: "name",
  //   color: "#E77A50"
  // }
];

export const clothMovementChartSignificance = data => {
  return [
    {
      key: "Clothes In",
      value: "clothesIn",
      color: "#70CDD5"
    },
    {
      key: "Clothes Ready",
      value: "clothesReady",
      color: "#FF0EBB"
    },
    {
      key: "Pendency Clothes",
      value: "pendencyClothes",
      color: "#99D670"
    },
    {
      key: "Delivered",
      value: "delivered",
      color: "#707FD6"
    }
    // {
    //   key: data?.[data?.length - 1]?.dayMonth,
    //   value: "name",
    //   color: "#E77A50"
    // }
  ];
};
function formatMonthYear(input) {
  if (!input) return "";

  // Normalize common delimiters
  const cleanInput = input.trim().replace(/[-.\s]/g, "/");

  // Try parsing with MM/YYYY first
  let date = moment(cleanInput, ["MM/YYYY", "M/YYYY", "MM/YY", "M/YY"], true);

  // If that failed, try parsing with YYYY/MM (in case format is reversed)
  if (!date.isValid()) {
    date = moment(cleanInput, ["YYYY/MM", "YYYY/M", "YY/MM", "YY/M"], true);
  }

  // If still invalid, return empty string (or some fallback)
  if (!date.isValid()) {
    return "";
  }

  // Format into Aug'24 style
  return date.format("MMM'YY");
}

export const otherChartData = data => {
  if (data) {
    return data?.map(item => {
      return {
        name: formatMonthYear(item.monthYear),
        singleOrder: item.customerWithSingleOrder,
        outOfPackage: item.customerWithOutOfPackage
      };
    });
  }
};

export const otherChartConfig = [
  {
    type: "line",
    dataKey: "singleOrder",
    color: "#4A3AFF"
  },
  {
    type: "line",
    dataKey: "outOfPackage",
    color: "#C893FD"
  }
];

export const otherChartSignificance = [
  {
    key: "Customers Placed Single orders in Last 6 months",
    value: "singleOrder",
    color: "#4A3AFF"
  },
  {
    key: "Regular customers from last 3-3 months out of package",
    value: "outOfPackage",
    color: "#C893FD"
  }
];

export const trendChartConfig = [
  {
    type: "bar",
    dataKey: "overall",
    color: "#FF0000"
  },
  {
    type: "bar",
    dataKey: "laundry",
    color: "#FFA800"
  },
  {
    type: "bar",
    dataKey: "shoes",
    color: "#93AAFD"
  },
  {
    type: "bar",
    dataKey: "dc",
    color: "#00C5DC"
  }
];

export const trendPieChartConfig = [
  {
    type: "pie",
    dataKey: "newCustomer",
    color: "#E77A50"
  },
  {
    type: "pie",
    dataKey: "grandTotal",
    color: "#24D2E3"
  }
];

export const trendLegend = [
  { key: "Repeat Trends", value: "overall", color: "#FF0000" },

  { key: "Repeat Trends for Laundry", value: "laundry", color: "#FFA800" },
  { key: "Repeat Trends for Shoes", value: "shoes", color: "#93AAFD" },
  { key: "Repeat Trends for DC", value: "dc", color: "#00C5DC" }
];

export const uniqueCustomerChartData = [
  {
    name: "Aug'24",
    saree: 3000,
    carpet: 3500,
    lehnga: 2000,
    jacket: 3000,
    coat: 2500,
    curtain: 3500,
    blanket: 2000
  },
  {
    name: "Sep'24",
    saree: 2000,
    carpet: 3300,
    lehnga: 2200,
    jacket: 4000,
    coat: 3300,
    curtain: 2500,
    blanket: 2500
  },
  {
    name: "Oct'24",
    saree: 3800,
    carpet: 2500,
    lehnga: 4000,
    jacket: 5000,
    coat: 3000,
    curtain: 2000,
    blanket: 2500
  },
  {
    name: "Nov'24",
    saree: 3800,
    carpet: 2500,
    lehnga: 4000,
    jacket: 5000,
    coat: 3000,
    curtain: 2000,
    blanket: 2500
  },
  {
    name: "Dec'24",
    saree: 3800,
    carpet: 2500,
    lehnga: 4000,
    jacket: 5000,
    coat: 3000,
    curtain: 2000,
    blanket: 2500
  },
  {
    name: "Jan'25",
    saree: 3800,
    carpet: 2500,
    lehnga: 4000,
    jacket: 5000,
    coat: 3000,
    curtain: 2000,
    blanket: 2500
  },
  {
    name: "Feb'25",
    saree: 2000,
    carpet: 3300,
    lehnga: 2200,
    jacket: 4000,
    coat: 3300,
    curtain: 2500,
    blanket: 2500
  },
  {
    name: "Mar'25",
    saree: 1850,
    carpet: 2560,
    lehnga: 2000,
    jacket: 3000,
    coat: 5000,
    curtain: 2000,
    blanket: 4000
  },
  {
    name: "Apr'25",
    saree: 2000,
    carpet: 3300,
    lehnga: 2200,
    jacket: 4000,
    coat: 3300,
    curtain: 2500,
    blanket: 2500
  },
  {
    name: "May'25",
    saree: 3800,
    carpet: 2500,
    lehnga: 4000,
    jacket: 5000,
    coat: 3000,
    curtain: 2000,
    blanket: 2500
  },
  {
    name: "Jun'25",
    saree: 2000,
    carpet: 3300,
    lehnga: 2200,
    jacket: 4000,
    coat: 3300,
    curtain: 2500,
    blanket: 2500
  },
  {
    name: "Jul'25",
    saree: 2000,
    carpet: 3300,
    lehnga: 2200,
    jacket: 4000,
    coat: 3300,
    curtain: 2500,
    blanket: 2500
  }
];

export const uniqueCustomerConfig = [
  {
    type: "stackedBar",
    dataKey: "saree",
    color: "#9EE1F3"
  },
  {
    type: "stackedBar",
    dataKey: "carpet",
    color: "#008BCE"
  },
  {
    type: "stackedBar",
    dataKey: "lehnga",
    color: "#FD4800"
  },
  {
    type: "stackedBar",
    dataKey: "jacket",
    color: "#E77A50"
  },
  {
    type: "stackedBar",
    dataKey: "coat",
    color: "#E77A50B2"
  },
  {
    type: "stackedBar",
    dataKey: "curtain",
    color: "#E77A5066"
  },
  {
    type: "stackedBar",
    dataKey: "blanket",
    color: "#E77A5033"
  }
];

export const uniqueCustomerLegend = [
  { key: "Blanket/Quilt", value: "blanket", color: "#E77A5033" },
  { key: "Curtain", value: "curtain", color: "#E77A5066" },
  { key: "Coat", value: "coat", color: "#E77A50B2" },
  { key: "Jacket", value: "jacket", color: "#E77A50" },
  { key: "Lehnga", value: "lehnga", color: "#FD4800" },
  { key: "Carpet", value: "carpet", color: "#008BCE" },
  { key: "Saree/Heavy Saree", value: "saree", color: "#9EE1F3" }
];

export const chartConfigs4 = [
  {
    type: "bar",
    dataKey: "chemical1",
    color: "#962DFF"
  },
  {
    type: "bar",
    dataKey: "chemical2",
    color: "#4A3AFF"
  },
  {
    type: "bar",
    dataKey: "chemical3",
    color: "#E0C6FD"
  },
  {
    type: "bar",
    dataKey: "chemical4",
    color: "#93AAFD"
  },
  {
    type: "bar",
    dataKey: "totalChemical",
    color: "#E77A50"
  }
];

export const chemicalListItem = [
  { key: "Chemical 1", value: "chemical1", color: "#962DFF" },
  { key: "Chemical 2", value: "chemical2", color: "#4A3AFF" },
  { key: "Chemical 3", value: "chemical3", color: "#E0C6FD" },
  { key: "Chemical 4", value: "chemical4", color: "#93AAFD" },
  { key: "Chemical 5", value: "chemical5", color: "#E77A50" },
  { key: "Tot. of Chemical", value: "totalChemical", color: "#E77A50" }
];

export const chartConfigs5 = [
  {
    type: "bar",
    dataKey: "packaging1",
    color: "#962DFF"
  },
  {
    type: "bar",
    dataKey: "packaging2",
    color: "#4A3AFF"
  },
  {
    type: "bar",
    dataKey: "packaging3",
    color: "#E0C6FD"
  },
  {
    type: "bar",
    dataKey: "packaging4",
    color: "#93AAFD"
  },
  {
    type: "bar",
    dataKey: "totalPackaging",
    color: "#E77A50"
  }
];

export const packagingListItem = [
  { key: "Packaging 1", value: "packaging1", color: "#962DFF" },
  { key: "Packaging 2", value: "packaging2", color: "#4A3AFF" },
  { key: "Packaging 3", value: "packaging3", color: "#E0C6FD" },
  { key: "Packaging 4", value: "packaging4", color: "#93AAFD" },
  { key: "Packaging 5", value: "packaging5", color: "#E77A50" },
  { key: "Tot. of Packaging", value: "totalPackaging", color: "#E77A50" }
];
