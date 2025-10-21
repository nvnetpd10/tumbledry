import { Box, Stack, Tab, Tabs, Typography, useTheme } from "@mui/material";
import NotFound from "@saleor/NotFound";
import { parse as parseQs } from "qs";
import React, { FC, useState } from "react";

import CancelOrder from "../CancelOrder/CancelOrder";
import EditOrder from "../EditOrder/EditOrder";
import UnprocessedReturn from "../UnprocessedReturn/UnprocessedReturn";
import RevenueLeakageRoutingCards from "./components/RevenueLeakageRoutingCards";
import moment, { Moment } from "moment-timezone";

const RevenueLeakage: FC = ({ location }) => {
  const theme = useTheme();
  const qs = parseQs(location.search.substr(1));
  const allowedTypes = ["cancel-order", "edit-order"];
  const type = qs?.["type"];
  const leakageType =
    type === undefined ? true : allowedTypes.includes(type) ? type : false;
  const [selectedMonth, setSelectedMonth] = useState<Moment | null>(moment());

  const renderScreen = (leakageType: string | undefined) => {
    switch (leakageType) {
      case "cancel-order":
        return (
          <CancelOrder
            selectedMonth={selectedMonth}
            setSelectedMonth={setSelectedMonth}
          />
        );
      case "edit-order":
        return <EditOrder />;
      default:
        return (
          <UnprocessedReturn
            selectedMonth={selectedMonth}
            setSelectedMonth={setSelectedMonth}
          />
        );
    }
  };

  return (
    <>
      {leakageType ? (
        <Box
          sx={{
            backgroundColor: "white",
            padding: "1rem",
            paddingBottom: "0px !important",
            borderRadius: "24px"
          }}
        >
          <Typography
            sx={{
              fontWeight: "bold",
              fontFamily: "Inter",
              fontSize: "1.2rem"
            }}
          >
            Revenue Leakage
          </Typography>
          <RevenueLeakageRoutingCards location={location} />
          {renderScreen(leakageType)}
        </Box>
      ) : (
        <NotFound />
      )}
    </>
  );
};

export default RevenueLeakage;
