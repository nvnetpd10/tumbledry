import { useTheme } from "@material-ui/core";
import { Box, Stack, Tab, Tabs, Typography } from "@mui/material";
import CustomSelect from "@saleor/components/CustomSelect/CustomSelect";
import SelectStore from "@saleor/components/SelectStore/SelectStore.tsx";
import useUser from "@saleor/hooks/useUser.ts";
import { isUserAdmin } from "@saleor/misc";
import React, { FC, useState } from "react";
import useRouter from "use-react-router";

import { priceListNav, storeList } from "../constants";
import EditPriceByPercent from "./EditPriceByPercent.tsx";
import GarmentPrice from "./GarmentPrice.tsx";
import ViewGarmentPriceChangeLogs from "./ViewGarmentPriceChangeLogs.tsx";
// import { makeStyles } from "@material-ui/core";

// const useStyle = makeStyles(theme => ({}), { name: "pricelist" });

const render = (slug, selectedStore) => {
  switch (slug) {
    case "price-edit":
      return <EditPriceByPercent store={selectedStore} />;
    case "logs":
      return <ViewGarmentPriceChangeLogs store={selectedStore} />;
    case "garment-price":
      return <GarmentPrice store={selectedStore} />;
    default:
      return <></>;
  }
};
const PriceList: FC = ({ location }) => {
  const [value, setValue] = useState(priceListNav[0]?.query);
  const { user } = useUser();
  const [selectedStore, setSelectedStore] = useState(storeList[0]);
  const theme = useTheme();
  const { history } = useRouter();
  const isAdmin = isUserAdmin(user) || false;
  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box>
      <Typography
        variant="h2"
        sx={{ fontSize: "32px", fontWeight: 700, marginBottom: 1 }}
      >
        All Garments
      </Typography>
      <Box sx={{ marginTop: "1.4rem" }}>
        <Typography
          variant="h4"
          sx={{
            alignItems: "start",
            fontWeight: 700,
            fontSize: "1.2rem",
            marginBottom: "1rem"
          }}
        >
          Select Option:{" "}
        </Typography>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "start",
            borderRadius: 1
          }}
        >
          <Tabs
            value={value}
            onChange={handleChange}
            sx={{
              "& .MuiTabs-indicator": {
                display: "none" // Hides the default indicator
              },
              "& .MuiTab-root": {
                textTransform: "none", // Prevents text capitalization
                border: "1px solid #ddd",
                borderRadius: "4px",
                minWidth: "150px",
                fontWeight: 600,
                fontSize: "0.9rem"
              },
              "& .Mui-selected": {
                backgroundColor: "#A8C820", // Selected tab background
                color: "#fff !important"
              },
              "& .MuiTabs-flexContainer": {
                columnGap: "0.5rem",
                [theme.breakpoints.down("md")]: {
                  overflowX: "auto"
                }
              }
            }}
          >
            {priceListNav?.map((item, index) => (
              <Tab key={item?.name} label={item?.name} value={item?.query} />
            ))}
          </Tabs>
        </Box>
        {isAdmin && value !== "logs" ? (
          // <Stack
          //   direction={"row"}
          //   justifyContent={"start"}
          //   alignItems={"center"}
          //   sx={{ maxWidth: "fit-content", margin: "1.5rem 0 0.5rem" }}
          // >
          //   <Typography
          //     variant="body1"
          //     sx={{
          //       fontSize: "1rem",
          //       fontWeight: 700,
          //       padding: "13px 12px",
          //       background: theme.palette.primary.main,
          //       color: "#FFF",
          //       borderRadius: "8px 0 0 8px",
          //       width: "100%"
          //     }}
          //   >
          //     Select Store
          //   </Typography>
          //   <CustomSelect
          //     options={storeList}
          //     value={selectedStore}
          //     inputLabel={""}
          //     onChange={event => {
          //       setSelectedStore(event.target.value);
          //     }}
          //   />
          // </Stack>
          <Box sx={{ marginTop: "1rem" }}>
            {" "}
            {/* <SelectStore
              selectedStore={selectedStore}
              setSelectedStore={setSelectedStore}
            /> */}
          </Box>
        ) : (
          <></>
        )}
      </Box>
      {render(value, selectedStore)}
    </Box>
  );
};

export default PriceList;
