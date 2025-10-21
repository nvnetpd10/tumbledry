import React from "react";
import { serviceTabs } from "./constants";
import { Box, Stack, Typography } from "@mui/material";
import { useTheme } from "@material-ui/core";
import { useServiceList, useTopupList } from "../StoreInformation/queries";
import ServiceSubserviceTopupContainer from "./components/ServiceSubserviceTopupContainer";
import { parse as parseQs } from "qs";
import NotFound from "@saleor/NotFound";
import { useHistory } from "react-router";

const ServiceSequenceContainer = () => {
  const qs = parseQs(location.search.substr(1));
  const navigate = useHistory();
  const allowedTypes = ["Sub-Services", "Top-Up"];
  const type = qs?.["type"];
  const screenType =
    type === undefined
      ? "Services"
      : allowedTypes.includes(type)
      ? type
      : false;

  const [selectedSequence, setSelectedSequence] = React.useState<string>(
    screenType || "Services"
  );
  const theme = useTheme();
  const {
    data: serviceListData,
    loading: serviceListLoading,
    refetch: serviceListRefetch,
    error: serviceListError,
    loadMore: serviceListLoadMore
  } = useServiceList({
    displayLoader: true,
    variables: {
      first: 100,
      filter: {
        serviceType: "PRIMARY"
      }
    }
  });

  const {
    data: topupListData,
    loading: topupListLoading,
    refetch: topupListRefetch,
    error: topupListError,
    loadMore: topupListLoadMore
  } = useTopupList({
    displayLoader: true
  });

  return (
    <>
      {screenType ? (
        <Stack spacing={1}>
          <Box
            sx={{
              display: "flex",
              flexWrap: "nowrap",
              gap: 2,
              overflowX: "scroll",
              pb: 1,
              // Hide scrollbar for Webkit (Chrome, Safari)
              "&::-webkit-scrollbar": {
                display: "none"
              },
              // Hide scrollbar for Firefox
              scrollbarWidth: "none",
              // Hide scrollbar for IE/Edge
              msOverflowStyle: "none"
            }}
          >
            {serviceTabs.map(tab => (
              <Box
                sx={{
                  py: 1.2,
                  px: 1,
                  border:
                    tab.type === selectedSequence
                      ? `1px solid ${theme.palette.primary.main}`
                      : `1px solid black`,
                  fontWeight: 700,
                  borderRadius: "12px",
                  color: "black",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  height: "40px",
                  fontSize: "14px",
                  backgroundColor:
                    tab.type === selectedSequence ? "#FCEFEA" : "white"

                  // fontFamily: "Poppins"
                }}
                onClick={() => {
                  setSelectedSequence(tab.type);
                  navigate.replace(tab.route);
                }}
              >
                {tab.type}
              </Box>
            ))}
          </Box>
          <Typography
            sx={{ fontSize: "14px", fontWeight: 700, color: "#454545" }}
          >
            Drag and drop appropriate category and maintain the sequence to
            appear in the order generation screen.
          </Typography>
          <ServiceSubserviceTopupContainer
            type={selectedSequence}
            data={
              selectedSequence === "Services" ||
              selectedSequence === "Sub-Services"
                ? serviceListData?.serviceUnits?.edges
                : selectedSequence === "Top-Up"
                ? topupListData?.serviceUnits?.edges
                : []
            }
            loading={serviceListLoading || topupListLoading || false}
          />
        </Stack>
      ) : (
        <NotFound />
      )}
    </>
  );
};

export default ServiceSequenceContainer;
