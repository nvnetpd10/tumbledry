import { Box, Stack, Tab, Tabs, Typography, useTheme } from "@mui/material";
import useUser from "@saleor/hooks/useUser.ts";
import { isUserAdmin } from "@saleor/misc";
import React, { FC, useState } from "react";

import Coupon from "../Coupon/Coupon";
import Discount from "../Discount/Discount";
import Referral from "../Referral/Referral";

const revenueOptions = [
  {
    name: "Discount",
    query: "discount"
  },
  {
    name: "Coupon",
    query: "coupon"
  },
  {
    name: "Referral",
    query: "referral"
  }
];

const Revenue: FC = () => {
  const theme = useTheme();
  const { user } = useUser();
  const isAdmin = isUserAdmin(user) || false;
  const [selectedStore, setSelectedStore] = useState<string>("");

  const [revenueType, setRevenueType] = useState<string>(
    revenueOptions[0]?.query
  );

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setRevenueType(newValue);
  };

  const renderScreen = (name: string) => {
    switch (name) {
      case "coupon":
        return <Coupon />;
      case "referral":
        return <Referral />;
      default:
        return <Discount />;
    }
  };

  return (
    <Stack spacing={3}>
      <Typography
        variant="h2"
        sx={{ fontSize: "32px", fontWeight: 700, marginBottom: 1 }}
      >
        Revenue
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
          value={revenueType}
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
          {revenueOptions?.map((item, index) => (
            <Tab key={item?.name} label={item?.name} value={item?.query} />
          ))}
        </Tabs>
      </Box>
      {renderScreen(revenueType)}
    </Stack>
  );
};

export default Revenue;
