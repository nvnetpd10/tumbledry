import { makeStyles } from "@material-ui/core";
import { Box, Grid } from "@mui/material";
import SelectStore from "@saleor/components/SelectStore/SelectStore";
import CategoryList from "@saleor/CreateOrder/CategoryList";
import useUser from "@saleor/hooks/useUser.ts";
import { isUserAdmin } from "@saleor/misc";
import React, { useState } from "react";

import SequenceGarmentGallery from "./SequenceGarmentGallery";

const useStyles = makeStyles(
  theme => ({
    containerGrid: {
      marginTop: "16px !important"
    }
  }),
  { name: "GarmentPrice" }
);

const productData = [
  {
    category: "Men",
    data: [
      {
        name: "Trouser",
        price: "24",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/TrouserImg-62a8a4c92742.png",
        category: "Men",
        id: "M-1"
      },
      {
        name: "Coat",
        price: "24",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/CoatMen-86c1790bae3d.png",
        category: "Men",
        id: "M-2"
      },
      {
        name: "Pant",
        price: "24",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/PantMen-232a78fd8359.png",
        category: "Men",
        id: "M-3"
      },
      {
        name: "T-Shirt",
        price: "24",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/TshirtMen-e4b215c804cf.png",
        category: "Men",
        id: "M-4"
      },
      {
        name: "Cap",
        price: "24",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/CapMen-4e79480aaa57.png",
        category: "Men",
        id: "M-5"
      },
      {
        name: "Shirt",
        price: "24",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/ShirtMen-85dd02e0d82c.png",
        category: "Men",
        id: "M-6"
      },
      {
        name: "High Neck",
        price: "24",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/HighNeckMen-905d1a8852eb.png",
        category: "Men",
        id: "M-7"
      },
      {
        name: "Jacket",
        price: "24",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/JacketMen-fda74b392e9c.png",
        category: "Men",
        id: "M-8"
      },
      {
        name: "Jacket-2",
        price: "24",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/JacketMen-fda74b392e9c.png",
        category: "Men",
        id: "M-9"
      },
      {
        name: "Jacket-3",
        price: "24",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/JacketMen-fda74b392e9c.png",
        category: "Men",
        id: "M-10"
      },
      {
        name: "Jacket-4",
        price: "24",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/JacketMen-fda74b392e9c.png",
        category: "Men",
        id: "M-11"
      },
      {
        name: "Jacket-5",
        price: "24",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/JacketMen-fda74b392e9c.png",
        category: "Men",
        id: "M-12"
      }
    ]
  },
  {
    category: "Women",
    data: [
      {
        name: "Blouse",
        price: "24",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/image-c101df8edef2.png",
        category: "Women",
        id: "W-1"
      },
      {
        name: "Coat",
        price: "24",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/CoatWomen-7f806a96fc33.png",
        category: "Women",
        id: "W-2"
      },
      {
        name: "Pant",
        price: "24",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/pantWomen-b0e94e9db008.png",
        category: "Women",
        id: "W-3"
      },
      {
        name: "T-Shirt",
        price: "24",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/tshirtWomen-94e784260d5d.png",
        category: "Women",
        id: "W-4"
      },
      {
        name: "Top",
        price: "24",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/topWomen-2eb1935c45dc.png",
        category: "Women",
        id: "W-5"
      },
      {
        name: "Saree",
        price: "24",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/sareeWomen-bf52ff8577b8.png",
        category: "Women",
        id: "W-6"
      },
      {
        name: "Sweater",
        price: "24",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/sweaterWomen-647079e71d0e.png",
        category: "Women",
        id: "W-7"
      },
      {
        name: "Jacket",
        price: "24",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/jacketWomen-34bf2f68dce7.png",
        category: "Women",
        id: "W-8"
      },
      {
        name: "Jacket",
        price: "24",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/jacketWomen-34bf2f68dce7.png",
        category: "Women",
        id: "W-9"
      },
      {
        name: "Jacket",
        price: "24",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/jacketWomen-34bf2f68dce7.png",
        category: "Women",
        id: "W-10"
      },
      {
        name: "Jacket",
        price: "24",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/jacketWomen-34bf2f68dce7.png",
        category: "Women",
        id: "W-11"
      },
      {
        name: "Jacket",
        price: "24",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/jacketWomen-34bf2f68dce7.png",
        category: "Women",
        id: "W-12"
      }
    ]
  },
  {
    category: "Kids",
    data: [
      {
        name: "Shirt",
        price: "24",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/shirtBoys-518de1873a0f.png",
        category: "Kids",
        id: "K-1"
      },
      {
        name: "Pant",
        price: "24",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/PantBoys-a71cae5f92b0.png",
        category: "Kids",
        id: "K-2"
      },
      {
        name: "Winter Cap",
        price: "24",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/capKids-a70863fe4ff1.png",
        category: "Kids",
        id: "K-3"
      },
      {
        name: "T-Shirt",
        price: "24",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/tshirtKids-218787bcdd70.png",
        category: "Kids",
        id: "K-4"
      },
      {
        name: "Jacket",
        price: "24",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/JacketKids-0afbd19117aa.png",
        category: "Kids",
        id: "K-5"
      },
      {
        name: "Sweater",
        price: "24",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/sweaterKids-eaac2a9a1ca5.png",
        category: "Kids",
        id: "K-6"
      },
      {
        name: "Sweater",
        price: "24",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/sweaterKids-eaac2a9a1ca5.png",
        category: "Kids",
        id: "K-7"
      },
      {
        name: "Sweater",
        price: "24",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/sweaterKids-eaac2a9a1ca5.png",
        category: "Kids",
        id: "K-8"
      },
      {
        name: "Sweater",
        price: "24",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/sweaterKids-eaac2a9a1ca5.png",
        category: "Kids",
        id: "K-9"
      },
      {
        name: "Sweater",
        price: "24",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/sweaterKids-eaac2a9a1ca5.png",
        category: "Kids",
        id: "K-10"
      },
      {
        name: "Sweater",
        price: "24",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/sweaterKids-eaac2a9a1ca5.png",
        category: "Kids",
        id: "K-11"
      },
      {
        name: "Sweater",
        price: "24",
        image:
          "https://plixlifefcstage-media.farziengineer.co/hosted/sweaterKids-eaac2a9a1ca5.png",
        category: "Kids",
        id: "K-12"
      }
    ]
  }
];

const SetGarmentSequence = () => {
  const classes = useStyles();
  const { user } = useUser();
  const isAdmin = isUserAdmin(user) || false;
  const [selectedCategory, setSelectedCategroy] = useState(productData[0]);
  const [selectedStore, setSelectedStore] = useState<string>("");

  const handleCategory = item => {
    setSelectedCategroy(item);
  };

  return (
    <Box>
      {/* {isAdmin ? (
        <SelectStore
          selectedStore={selectedStore}
          setSelectedStore={setSelectedStore}
        />
      ) : (
        <></>
      )} */}
      <Grid className={classes.containerGrid} container spacing={1}>
        <Grid item xs={12} sm={3}>
          <CategoryList
            products={productData}
            selectedCategory={selectedCategory}
            handleCategory={handleCategory}
          />
        </Grid>
        <Grid item xs={12} sm={9}>
          <SequenceGarmentGallery products={selectedCategory?.data} />
        </Grid>
      </Grid>
    </Box>
  );
};

export default SetGarmentSequence;
