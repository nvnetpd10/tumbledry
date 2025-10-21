import leftArrow from "@assets/images/left-arrow-long.svg";
import rightArrow from "@assets/images/right-arrow-long.svg";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import useMediaQuery from "@material-ui/core/useMediaQuery";
import { Box, Card, Skeleton, Stack, Tooltip, IconButton } from "@mui/material";
import { Typography } from "@mui/material";
import { ArrowBendLeftUp, ArrowBendRightUp, Info } from "@phosphor-icons/react";
import SummaryMidCard from "@saleor/_CommonComponents/Summary/SummaryMidCard";
import useUser from "@saleor/hooks/useUser";
import { globalFonts } from "@saleor/theme.ts";
import React, { useEffect, useState } from "react";

import { useStoreHomePackages, useStorePackages } from "../../queries";
import CardSkeleton from "../CardSkeleton/CardSkeleton";
import BasicTooltip from "../Tooltip/InfoToolTip";

const useStyles = makeStyles(
  theme => ({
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
  }),
  { name: "MidCards" }
);

interface CardData {
  title: string;
  customers: number;
  //   icon: any;
  value: string;
  percentage: string;
}

const MidCards: React.FC<{ date: string }> = ({ date }) => {
  // const [timeRange, setTimeRange] = useState<string>("this-week");
  // const [loading, setLoading] = useState<boolean>(false); //true
  const theme = useTheme();
  const classes = useStyles();
  const isLgUpScreen = useMediaQuery(theme.breakpoints.up("lg"));
  const isVSmallScreen = useMediaQuery(theme.breakpoints.down(1360));
  const isXSmallScreen = window.innerWidth < 540;
  const { store } = useUser();
  const [cardData, setCardData] = useState<CardData[]>([]);
  const {
    data: storeHomePackages,
    loading: storeHomePackagesLoading
  } = useStoreHomePackages({
    variables: {
      clientId: store?.id,
      date
    },
    onCompleted: data => {
      setCardData([
        {
          title: "LMTD Package Orders",
          BICData: data.storeHomePackages.LMTDPackageOrderData.BICData,
          packagePercentage:
            data.storeHomePackages.LMTDPackageOrderData.packagePercentage,
          totalOrderCount:
            data.storeHomePackages.LMTDPackageOrderData.totalOrderCount,
          totalPackageOrderCount:
            data.storeHomePackages.LMTDPackageOrderData.totalPackageOrderCount,
          dateRange: data.storeHomePackages.LMTDPackageOrderData.dateRange,
          detailType: "LMTD/MTD"
        },
        {
          title: "MTD Package Orders",
          BICData: data.storeHomePackages.MTDPackageOrderData.BICData,
          packagePercentage:
            data.storeHomePackages.MTDPackageOrderData.packagePercentage,
          totalOrderCount:
            data.storeHomePackages.MTDPackageOrderData.totalOrderCount,
          totalPackageOrderCount:
            data.storeHomePackages.MTDPackageOrderData.totalPackageOrderCount,
          dateRange: data.storeHomePackages.MTDPackageOrderData.dateRange,
          detailType: "LMTD/MTD"
        },
        {
          title: "Pack Recharge",
          LMTDCount: data.storeHomePackages.packageRechargeData.LMTDCount,
          MTDCount: data.storeHomePackages.packageRechargeData.MTDCount,
          LMTDBicCount: data.storeHomePackages.packageRechargeData.LMTDBicCount,
          MTDBicCount: data.storeHomePackages.packageRechargeData.MTDBicCount,
          detailType: "Generic"
        },
        {
          title: "Pack New Sale",
          LMTDCount: data.storeHomePackages.newPackageSaleData.LMTDCount,
          MTDCount: data.storeHomePackages.newPackageSaleData.MTDCount,
          LMTDBicCount: data.storeHomePackages.newPackageSaleData.LMTDBicCount,
          MTDBicCount: data.storeHomePackages.newPackageSaleData.MTDBicCount,
          detailType: "Generic"
        }
      ]);
    }
  });
  // const { data: storeData, loading: storeDataloading } = useStorePackages({
  //   variables: {
  //     clientId: store?.id
  //   },

  //   onCompleted: data => {
  //     setCardData([
  //       {
  //         title: "LMTD Package Orders",
  //         BICPercentageData: storeHomePackages.storeHomePackages.LMTDPackageOrderData.BICPercentageData,
  //         packagePercentage: storeHomePackages.storeHomePackages.LMTDPackageOrderData.packagePercentage,
  //         totalOrderCount: storeHomePackages.storeHomePackages.LMTDPackageOrderData.totalOrderCount,
  //         totalPackageOrderCount: storeHomePackages.storeHomePackages.LMTDPackageOrderData.totalPackageOrderCount,
  //         detailType: "LMTD/MTD"
  //       },
  //       {
  //         title: "MTD Package Orders",
  //         BICPercentageData: storeHomePackages.storeHomePackages.MTDPackageOrderData.BICPercentageData,
  //         packagePercentage: storeHomePackages.storeHomePackages.MTDPackageOrderData.packagePercentage,
  //         totalOrderCount: storeHomePackages.storeHomePackages.MTDPackageOrderData.totalOrderCount,
  //         totalPackageOrderCount: storeHomePackages.storeHomePackages.MTDPackageOrderData.totalPackageOrderCount,
  //         detailType: "LMTD/MTD"
  //       },
  //       {
  //         title: "Pack Recharge",
  //         LMTDCount: storeHomePackages.storeHomePackages.packageRechargeData.LMTDCount,
  //         MTDCount: storeHomePackages.storeHomePackages.packageRechargeData.MTDCount,
  //         detailType: "Generic"
  //       },
  //       {
  //         title: "Pack New Sale",
  //         LMTDCount: storeHomePackages.storeHomePackages.newPackageSaleData.LMTDCount,
  //         MTDCount: storeHomePackages.storeHomePackages.newPackageSaleData.MTDCount,
  //         detailType: "Generic"
  //       }
  //     ]);
  //   },
  //   onError: error => {
  //     console.error(error);
  //   }
  // });

  // console.log({data: data1}, {storeID: store.id});

  //   const fetchData = async () => {
  //     setLoading(true);
  //     const token = localStorage.getItem("auth");
  //     const clientId = parseJwt(token)?.client_id;

  //     try {
  //       const response = await fetch(
  //         `https://farzitracker.farziengineer.co/farzione/get-cards-data?client_id=${clientId}&type=${timeRange}`
  //       );
  //       if (!response.ok) {
  //         throw new Error("Network response was not ok");
  //       }
  //       const result = await response.json();
  //       if (result.status === "success") {
  //         data.forEach((e, i) => {
  //           e.amount = result.resp[i].amount;
  //           e.diff = result.resp[i].percentage_increase;
  //         });
  //       }
  //     } catch (error) {
  //        console.error(error instanceof Error ? error.message : "Unknown error");
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   useEffect(() => {
  //     fetchData();
  //   }, [timeRange]);

  return (
    <>
      <Card elevation={2} className={classes.cardContainer}>
        <Box>
          <Box
            display="flex"
            alignItems="center"
            gap={1}
            sx={{ paddingLeft: "5px" }}
          >
            <Typography
              sx={{
                fontSize: "18px",
                fontWeight: 500,
                fontFamily: `${globalFonts.poppins} !important`,
                marginY: "0.5rem"
              }}
            >
              Packages
            </Typography>
            <Tooltip
              title="Lorem Epsum"
              placement="right"
              arrow
              classes={{ tooltip: classes.tooltipStyling }}
            >
              {" "}
              <IconButton sx={{ padding: 0 }}>
                <Info size={24} color="#343330" />
              </IconButton>{" "}
            </Tooltip>
          </Box>

          {storeHomePackagesLoading ? (
            <CardSkeleton width={210} height={150} count={4} direction="row" />
          ) : (
            <Box
              sx={{
                overflowX: isVSmallScreen ? "auto" : "unset",
                WebkitOverflowScrolling: "touch",
                minHeight: "9rem",
                scrollbarWidth: "thin",
                padding: "0 8px 0 8px",
                marginBottom: "1rem"
              }}
            >
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: isXSmallScreen
                    ? "repeat(2, 1fr)"
                    : "repeat(4, 1fr)",
                  gap: "0.625rem",
                  minWidth: isXSmallScreen ? "19rem" : "auto",
                  textAlign: "center"
                }}
              >
                {!isXSmallScreen &&
                  cardData.map((e, index) => (
                    <>
                      <SummaryMidCard
                        key={index}
                        loading={storeHomePackagesLoading}
                        cardData={e}
                      />
                    </>
                  ))}
                {isXSmallScreen &&
                  cardData
                    .slice(0, 2)
                    .map((e, index) => (
                      <SummaryMidCard
                        key={index}
                        loading={storeHomePackagesLoading}
                        cardData={e}
                      />
                    ))}
                {isXSmallScreen &&
                  cardData
                    .slice(2)
                    .map((e, index) => (
                      <SummaryMidCard
                        key={index + 2}
                        loading={storeHomePackagesLoading}
                        cardData={e}
                      />
                    ))}
              </Box>
            </Box>
          )}
        </Box>
      </Card>
    </>
  );
};

export default MidCards;
