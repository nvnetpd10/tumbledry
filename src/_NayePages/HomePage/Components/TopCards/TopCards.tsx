import React, { useState } from "react";
import Summary from "@saleor/_CommonComponents/Summary/Summary";
import HomeHeader from "../HomeHeader/HomeHeader";
import { Box, Card, Stack, Tooltip, IconButton } from "@mui/material";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import { globalFonts } from "@saleor/theme.ts";

const useStyles = makeStyles(theme => ({
  cardContainer: {
    borderRadius: "1rem !important",
    marginTop: "1rem !important",
    marginBottom: "1rem !important",
    padding: "0rem 0.5rem 0rem 0.5rem",
    backgroundColor: "#ffffff",
    boxShadow: "none !important"
  },
  tooltipStyling: {
    backgroundColor: "#FFBFA6 !important",
    color: "black !important",
    fontSize: "12px !important",
    width: "auto !important",
    maxWidth: "none !important",
    height: "30px !important",
    display: "flex",
    alignItems: "center",
    whiteSpace: "nowrap",
    "& .MuiTooltip-arrow": {
      color: "#FFBFA6 !important"
    }
  }
}));

import {
  Repeat,
  HandCoins,
  HandPointing,
  ShoppingCartSimple,
  MegaphoneSimple,
  StackOverflowLogo,
  UsersThree,
  Money,
  CalendarDots,
  CalendarStar,
  Star,
  Info
} from "@phosphor-icons/react";
import useMediaQuery from "@material-ui/core/useMediaQuery";
import { Typography } from "@mui/material";
import { useStoreRevenue } from "../../queries";
import useUser from "@saleor/hooks/useUser.ts";
import { TopCardsData } from "../../utils";
import CardSkeleton from "../CardSkeleton/CardSkeleton";

interface CardData {
  amount: string | number;
  diff: string;
  field: string;
  timePeriod: string;
  tooltip: string;
}

const TopCards: React.FC<{ date: string }> = ({ date }) => {
  const [timeRange, setTimeRange] = useState<string>("this-week");
  const [loading, setLoading] = useState<boolean>(false); //true
  const theme = useTheme();
  const classes = useStyles();
  const [revenueCard, setRevenueCard] = useState<CardData[]>([]);
  const [profitLoss, setProfitLoss] = useState<number | null>(null);
  const isLgUpScreen = useMediaQuery(theme.breakpoints.up("lg"));
  const isVSmallScreen = useMediaQuery(theme.breakpoints.down(1420));
  const isXSmallScreen = window.innerWidth < 540;
  // const [revenueCards, setRevenueCards] = useState<CardData[]>([]);
  // const [profitLoss, setProfitLoss] = useState<number | null>(null);
  const { store } = useUser();
  const storeId: string = store?.id || "";

  // const fetchData = async () => {
  //   setLoading(true);
  //   const token = localStorage.getItem("auth");
  //   const clientId = parseJwt(token)?.client_id;

  //   try {
  //     const response = await fetch(
  //       `https://farzitracker.farziengineer.co/farzione/get-cards-data?client_id=${clientId}&type=${timeRange}`
  //     );
  //     if (!response.ok) {
  //       throw new Error("Network response was not ok");
  //     }
  //     const result = await response.json();
  //     if (result.status === "success") {
  //       data.forEach((e, i) => {
  //         e.amount = result.resp[i].amount;
  //         e.diff = result.resp[i].percentage_increase;
  //       });
  //     }
  //   } catch (error) {
  //     console.error(error instanceof Error ? error.message : "Unknown error");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const { data: revenueData, loading: revenueLoading, error } = useStoreRevenue(
    {
      displayLoader: true,
      variables: {
        clientId: storeId,
        date
      }
    }
  );

  const { revenueCards } = TopCardsData(revenueData);

  // useEffect(() => {
  //   if (revenueData?.storeRevenue) {
  //     setRevenueCards([
  //       {
  //         amount: revenueData.storeRevenue?.totalRevenue || "1200",
  //         diff: "",
  //         field: "Total Revenue",
  //         timePeriod: revenueData.storeRevenue?.totalRevenueDateRange || "",
  //         tooltip: "Lorem Epsum"
  //       },
  //       {
  //         amount: revenueData.storeRevenue?.bicRevenue || "1200",
  //         diff: "",
  //         field: "Best in class",
  //         timePeriod: revenueData.storeRevenue?.bicRevenueDateRange || "",
  //         tooltip: "Lorem Epsum"
  //       },
  //       {
  //         amount: revenueData.storeRevenue?.lmtdRevenue || "1200",
  //         diff: "",
  //         field: "LMTD",
  //         timePeriod: revenueData.storeRevenue?.lmtdRevenueDateRange || "",
  //         tooltip: "Lorem Epsum"
  //       },
  //       {
  //         amount: revenueData.storeRevenue?.mtdRevenue || "1200",
  //         diff: revenueData.storeRevenue?.mtdPercentage
  //           ? `${parseFloat(revenueData.storeRevenue?.mtdPercentage).toFixed(
  //               2
  //             )}%`
  //           : "-10.20",
  //         field: "MTD",
  //         timePeriod: revenueData.storeRevenue?.mtdRevenueDateRange || "",
  //         tooltip: "Lorem Epsum"
  //       }
  //     ]);

  //     setProfitLoss(
  //       revenueData.storeRevenue?.mtdRevenue -
  //         revenueData.storeRevenue?.lmtdRevenue
  //     );
  //   }
  // }, [revenueData]);

  const colors = [
    theme.palette.background.lightGreen,
    theme.palette.background.lightOrange,
    theme.palette.background.lightBlue,
    theme.palette.background.lightPink
  ];

  return (
    <>
      <Card elevation={2} className={classes.cardContainer}>
        <Box
          display={"flex"}
          alignItems="center"
          gap={1}
          sx={{ paddingLeft: "5px" }}
        >
          <Typography
            sx={{
              fontSize: "18px",
              fontWeight: 500,
              marginY: "0.5rem",
              fontFamily: `${globalFonts.poppins} !important`
            }}
          >
            Revenue
          </Typography>

          <Tooltip
            title="Lorem Epsum"
            placement="right"
            arrow
            classes={{ tooltip: classes.tooltipStyling }}
          >
            <IconButton sx={{ padding: 0 }}>
              <Info size={24} color="#343330" />
            </IconButton>
          </Tooltip>
        </Box>

        {revenueLoading ? (
          <CardSkeleton width={210} height={150} count={4} direction="row" />
        ) : (
          <Box
            sx={{
              overflowX: isVSmallScreen ? "auto" : "hidden",
              WebkitOverflowScrolling: "touch",
              marginBottom: "1rem",
              padding: "0 8px 0 8px",
              minHeight: "9rem",
              scrollbarWidth: "thin"
            }}
          >
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: isXSmallScreen
                  ? "repeat(2, 1fr)"
                  : "repeat(4, 1fr)",
                gap: "0.625rem",
                paddingBottom: "0.1rem",
                minWidth: isXSmallScreen ? "15rem" : "auto"
              }}
            >
              {revenueCards?.map((e, index) => {
                return (
                  <>
                    <Summary
                      key={index}
                      loading={revenueLoading}
                      amount={
                        e?.field === "Total Revenue" ||
                        e?.field === "Best in class" ||
                        e?.field === "LMTD" ||
                        e?.field === "MTD" ? (
                          <>
                            <span
                              style={{
                                marginRight: "1px",
                                fontSize: isVSmallScreen ? "1.2rem" : "20px"
                              }}
                            >
                              ₹
                            </span>
                            {Number(e?.amount || 0).toLocaleString("en-IN")}
                          </>
                        ) : (
                          Number(e?.amount || 0).toLocaleString("en-IN")
                        )
                      }
                      diff={e.diff || 0.0}
                      title={e.field}
                      timePeriod={e.timePeriod}
                      cardColours={colors[index]}
                      value={e.diff}
                      tooltip={e.tooltip}
                    />
                  </>
                );
              })}
            </Box>
          </Box>
        )}
      </Card>
    </>
  );
};

export default TopCards;
