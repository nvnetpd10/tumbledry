const categories = ["Men", "Women", "Kids", "Home", "Curtains"];
const measurementUnits = ["Per piece", "Per weight", "Per panel"];
const garmentNames = [
  "Shirt",
  "Top",
  "T-Shirt",
  "Carpet",
  "Window Curtain",
  "Jacket",
  "Dress",
  "Jeans",
  "Skirt",
  "Sweater"
];

const getRandomDate = () => {
  const start = new Date(2023, 0, 1); // Start from Jan 1, 2023
  const end = new Date();
  const randomDate = new Date(
    start.getTime() + Math.random() * (end.getTime() - start.getTime())
  );
  return randomDate.toLocaleDateString("en-GB"); // Format as DD-MM-YYYY
};

const getRandomSource = () => {
  const sources = ["Store", "Online", "Warehouse", "Supplier", "System"];
  return sources[Math.floor(Math.random() * sources.length)];
};

export const generateGarmentList = Array.from({ length: 100 }, (_, index) => {
  const id = index + 1;
  return {
    SNo: id,
    GarmentItemName: garmentNames[index % garmentNames.length],
    AdditionalInfo: id === 1 ? "Base Garment" : "",
    Category: categories[index % categories.length],
    GarmentShortCode: `${id}bf`,
    MeasurementUnit: measurementUnits[index % measurementUnits.length],
    ReferenceGarment: `m${id}`,
    GarmentDCPrice: 40 + (id % 10) * 5,
    Actions: ["edit", "delete"]
  };
});

export const viewLogs = Array.from({ length: 100 }, (_, index) => {
  return {
    price_change_date: getRandomDate(),
    price_change_source: getRandomSource()
  };
});

export const viewLogDetails = Array.from({ length: 10 }, (_, index) => {
  return {
    garment_list: "Shirt",
    old_price: 200,
    new_price: 200
  };
});

export const storePriceData = [
  {
    thumbnail:
      "https://plixlifefcstage-media.farziengineer.co/hosted/Vector-2c2813e812db.jpg",
    garment_name: "Shirt",
    old_price: 100,
    new_price: 200,
    difference: 10
  },
  {
    thumbnail:
      "https://plixlifefcstage-media.farziengineer.co/hosted/Vector-2c2813e812db.jpg",
    garment_name: "Pant",
    old_price: 100,
    new_price: 200,
    difference: 20
  },
  {
    thumbnail:
      "https://plixlifefcstage-media.farziengineer.co/hosted/Vector-2c2813e812db.jpg",
    garment_name: "Frock",
    old_price: 100,
    new_price: 200,
    difference: 30
  },
  {
    thumbnail:
      "https://plixlifefcstage-media.farziengineer.co/hosted/Vector-2c2813e812db.jpg",
    garment_name: "Saree",
    old_price: 100,
    new_price: 200,
    difference: 40
  },
  {
    thumbnail:
      "https://plixlifefcstage-media.farziengineer.co/hosted/Vector-2c2813e812db.jpg",
    garment_name: "Lehnga",
    old_price: 100,
    new_price: 200,
    difference: 50
  },
  {
    thumbnail:
      "https://plixlifefcstage-media.farziengineer.co/hosted/Vector-2c2813e812db.jpg",
    garment_name: "Jeans",
    old_price: 100,
    new_price: 200,
    difference: 60
  },
  {
    thumbnail:
      "https://plixlifefcstage-media.farziengineer.co/hosted/Vector-2c2813e812db.jpg",
    garment_name: "Skirt",
    old_price: 100,
    new_price: 200,
    difference: 70
  },
  {
    thumbnail:
      "https://plixlifefcstage-media.farziengineer.co/hosted/Vector-2c2813e812db.jpg",
    garment_name: "Top",
    old_price: 100,
    new_price: 200,
    difference: 80
  }
];
