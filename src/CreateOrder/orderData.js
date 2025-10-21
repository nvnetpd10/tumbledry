// Need to remove this file when backend apis are ready to integrate

export const services = [
  { name: "Cleaning", id: "1", slug:"cleaning", children: [] },
  {
    name: "Laundry",
    id: "2",
    slug:"laundry",
    children: [
      {
        name: "Wash & Steam Iron",
        id: "21",
        children: []
      },
      { name: "Wash & Fold", id: "22", children: [] },
      { name: "Premium Laundry", id: "23", children: [] },
      { name: "Woolen Wash & Steam Iron", id: "24", children: [] },
      { name: "Woolen Wash & Fold", id: "25", children: [] }
    ]
  },
  { name: "Steam Iron", slug:"steam-iron", id: "3", children: [] },
  { name: "Shoes", id: "4", slug:"shoes", children: [] },
  { name: "Carpet", id: "5", slug:"carpet", children: [] },
  { name: "Curtains", id: "6", slug:"curtain", children: [] },
  { name: "Home Cleaning", id: "7", slug:"home-cleaning", children: [] }
];

export const productData = [
  {
    category: "Men",
    data: [
      {
        name: "Trouser",
        price: "24.00",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/TrouserImg-62a8a4c92742.png",
        category: "Men",
        id: "M-1"
      },
      {
        name: "Coat",
        price: "24.00",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/CoatMen-86c1790bae3d.png",
        category: "Men",
        id: "M-2"
      },
      {
        name: "Pant",
        price: "24.00",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/PantMen-232a78fd8359.png",
        category: "Men",
        id: "M-3"
      },
      {
        name: "T-Shirt",
        price: "24.00",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/TshirtMen-e4b215c804cf.png",
        category: "Men",
        id: "M-4"
      },
      {
        name: "Cap",
        price: "24.00",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/CapMen-4e79480aaa57.png",
        category: "Men",
        id: "M-5"
      },
      {
        name: "Shirt",
        price: "24.00",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/ShirtMen-85dd02e0d82c.png",
        category: "Men",
        id: "M-6"
      },
      {
        name: "High Neck",
        price: "24.00",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/HighNeckMen-905d1a8852eb.png",
        category: "Men",
        id: "M-7"
      },
      {
        name: "Jacket",
        price: "24.00",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/JacketMen-fda74b392e9c.png",
        category: "Men",
        id: "M-8"
      }
    ]
  },
  {
    category: "Women",
    data: [
      {
        name: "Blouse",
        price: "24.00",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/image-c101df8edef2.png",
        category: "Women",
        id: "W-1"
      },
      {
        name: "Coat",
        price: "24.00",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/CoatWomen-7f806a96fc33.png",
        category: "Women",
        id: "W-2"
      },
      {
        name: "Pant",
        price: "24.00",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/pantWomen-b0e94e9db008.png",
        category: "Women",
        id: "W-3"
      },
      {
        name: "T-Shirt",
        price: "24.00",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/tshirtWomen-94e784260d5d.png",
        category: "Women",
        id: "W-4"
      },
      {
        name: "Top",
        price: "24.00",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/topWomen-2eb1935c45dc.png",
        category: "Women",
        id: "W-5"
      },
      {
        name: "Saree",
        price: "24.00",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/sareeWomen-bf52ff8577b8.png",
        category: "Women",
        id: "W-6"
      },
      {
        name: "Sweater",
        price: "24.00",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/sweaterWomen-647079e71d0e.png",
        category: "Women",
        id: "W-7"
      },
      {
        name: "Jacket",
        price: "24.00",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/jacketWomen-34bf2f68dce7.png",
        category: "Women",
        id: "W-8"
      }
    ]
  },
  {
    category: "Kids",
    data: [
      {
        name: "Shirt",
        price: "24.00",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/shirtBoys-518de1873a0f.png",
        category: "Kids",
        id: "K-1"
      },
      {
        name: "Pant",
        price: "24.00",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/PantBoys-a71cae5f92b0.png",
        category: "Kids",
        id: "K-2"
      },
      {
        name: "Winter Cap",
        price: "24.00",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/capKids-a70863fe4ff1.png",
        category: "Kids",
        id: "K-3"
      },
      {
        name: "T-Shirt",
        price: "24.00",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/tshirtKids-218787bcdd70.png",
        category: "Kids",
        id: "K-4"
      },
      {
        name: "Jacket",
        price: "24.00",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/JacketKids-0afbd19117aa.png",
        category: "Kids",
        id: "K-5"
      },
      {
        name: "Sweater",
        price: "24.00",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/sweaterKids-eaac2a9a1ca5.png",
        category: "Kids",
        id: "K-6"
      }
    ]
  }
];

export const laundryServiceJson = [
  { field: "Weight", suffix: "Kg", required: true },
  { field: "Price", suffix: "Per/Kg", required: true },
  { field: "No of Garments", suffix: "", required: true }
];

export const curtainDoorServiceJson = [
  { field: "Number of Panels", suffix: "", required: true },
  { field: "Price Per Panel", suffix: "", required: true },
  { field: "Length", suffix: "", required: true },
  { field: "Width", suffix: "", required: true }
];

export const curtainWindowServiceJson = [
  { field: "Number of Panels", suffix: "", required: true },
  { field: "Price Per Panel", suffix: "", required: true }
];

export const topupServiceTabData = [
  {
    id: "t1",
    name: "Top Up Service"
  },
  {
    id: "t2",
    name: "Defect/Description"
  },
  { id: "t3", name: "Brand" },
  { id: "t4", name: "Color" }
];

export const Colors = [
  { name: "yellow", color: "rgba(245, 232, 82, 1)" },
  { name: "brown", color: "rgba(132, 89, 50, 1)" },
  { name: "green", color: "rgba(146, 209, 72, 1)" },
  { name: "Dark green", color: "rgba(77, 116, 33, 1)" },
  { name: "pink", color: "rgba(173, 41, 216, 1)" },
  { name: "purple", color: "rgba(132, 33, 244, 1)" },
  { name: "Blue", color: "rgba(92, 142, 220, 1)" },
  { name: "light blue", color: "rgba(124, 224, 195, 1)" },
  { name: "light green", color: "rgba(194, 232, 145, 1)" },
  { name: "black", color: "rgba(0, 0, 0, 1)" },
  { name: "light black", color: "rgba(74, 74, 74, 1)" },
  { name: "gray", color: "rgba(155, 155, 155, 1)" },
  { name: "white", color: "rgba(244, 244, 244, 1)" }
];

export const DEFAULT_COLORS = [
  "#000000",
  "#E89623",
  "#ADD8E6",
  "#6495ED",
  "#90EE90",
  "#FF7F7F",
  "#9370DB",
  "#F0E68C",
  "#778899",
  "#FFDAB9",
  "#FFB347",
  "#D8BFD8",
  "#C71585",
  "#40E0D0",
  "#8FBC8F",
  "#FF6347",
  "#FFA07A",
  "PATTERN",
  "CHECKED"
];