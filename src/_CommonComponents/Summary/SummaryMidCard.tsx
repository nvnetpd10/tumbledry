import { useTheme } from "@material-ui/core/styles";
import useMediaQuery from "@material-ui/core/useMediaQuery";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CircularProgress from "@mui/material/CircularProgress";
import Typography from "@mui/material/Typography";
import { Medal } from "@phosphor-icons/react";
import moment from "moment";
import React from "react";

// const formatDateRange = (start = "01 Apr,24", end = "27 Apr,24") => {
//   const s = moment(start, "DD MMM,YY").format("D MMM’YY");
//   const e = moment(end, "DD MMM,YY").format("D MMM’YY");
//   return `${s} – ${e}`;
// };

const SummaryMidCard = ({ cardData, loading }) => {
  const theme = useTheme();
  const isVSmallScreen = window.innerWidth < 1441;

  const { detailType, title } = cardData || {};
  const isPackage = detailType === "LMTD/MTD";

  // LMTD/MTD data extraction
  const {
    packagePercentage = 0,
    totalPackageOrderCount = 0,
    totalOrderCount = 0,
    BICData = {},
    LMTDCount = 0,
    MTDCount = 0,
    dateRange,
    LMTDBicCount
  } = cardData || {};

  const percentageText = `${packagePercentage || 0}%`;
  const bicText = `${BICData?.bicPercentageValue ||
    0}% (${BICData?.bicNumerator || 0}/${BICData?.bicDenominator || 0})`;

  const formatDateRange = (range: string) => {
    const [start, end] = range.split(" - ");
    const format = (date: string) =>
      moment(date, "DD MMM,YY").format("D MMM’YY");
    return `${format(start)} – ${format(end)}`;
  };
  return (
    <Card
      sx={{
        backgroundColor: theme.palette.background.grayCard,
        minWidth: { xs: "10rem", md: "190px" },
        borderRadius: "12px",
        overflow: "hidden",
        boxShadow: "none !important"
      }}
    >
      <CardContent sx={{ padding: "0.9rem 0.8rem", height: "9.2rem" }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-start",
            alignItems: "flex-start",
            gap: "0.3rem"
          }}
        >
          {/* Title */}
          <Typography
            style={{
              fontFamily: "Poppins",
              fontSize: isVSmallScreen ? "12px" : "14px",
              lineHeight: "130%",
              letterSpacing: "0%",
              fontWeight: 400,
              color: "#454545"
            }}
          >
            {title}
          </Typography>

          {/* Main content */}
          {loading ? (
            <CircularProgress color="primary" size={20} />
          ) : isPackage ? (
            <>
              {/* Percentage and count */}
              <Typography
                sx={{
                  fontFamily: "Poppins",

                  fontSize: isVSmallScreen ? "1.2rem" : "24px",
                  fontWeight: 600,
                  color: "#000000"
                }}
              >
                {percentageText}{" "}
                <Typography
                  component="span"
                  sx={{
                    fontFamily: "Poppins",

                    fontSize: isVSmallScreen ? "1rem" : "14px",
                    fontWeight: 400,
                    color: "#414141"
                  }}
                >
                  ({totalPackageOrderCount}/{totalOrderCount})
                </Typography>
              </Typography>

              {/* Date range */}
              <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontSize: isVSmallScreen ? "0.8rem" : "14px",
                  color: "#414141",
                  fontWeight: 400
                }}
              >
                {formatDateRange(dateRange)}
              </Typography>

              {/* BIC badge */}
              <Box
                display={"flex"}
                alignItems={"center"}
                justifyContent={"flex-start"}
                gap={1}
                sx={{
                  borderRadius: "1rem",
                  backgroundColor: "#FCF1B6",
                  paddingX: "0.5rem",
                  paddingY: "0.4rem",
                  width: "fit-content"
                }}
              >
                <Medal size={20} color="#edae00" weight="fill" />
                <Typography
                  sx={{
                    fontFamily: "Poppins",
                    fontSize: isVSmallScreen ? "0.8rem" : "14px",
                    color: "#414141",
                    fontWeight: 400,
                    lineHeight: "140%",
                    letterSpacing: "0%"
                  }}
                  variant="body2"
                >
                  {bicText}
                </Typography>
              </Box>
            </>
          ) : (
            <>
              {/* LMTD + MTD values */}
              <Box
                sx={{
                  display: "flex",
                  width: "100%",
                  alignItems: "center",
                  gap: 1
                }}
              >
                <Box
                  sx={{
                    width: "3.5rem",
                    borderRight: "2px solid #DCDCDC",
                    textAlign: "start"
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "Poppins",

                      fontSize: isVSmallScreen ? "1.2rem" : "24px",
                      fontWeight: 600,
                      color: "#000000"
                    }}
                  >
                    {LMTDCount}
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: "Poppins",

                      fontSize: isVSmallScreen ? "0.8rem" : "14px",
                      color: "#454545",
                      fontWeight: 500
                    }}
                  >
                    LMTD
                  </Typography>
                </Box>

                <Box
                  sx={{
                    width: "3.5rem",
                    textAlign: "start",
                    pl: 1
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "Poppins",
                      fontSize: isVSmallScreen ? "1.2rem" : "24px",
                      fontWeight: 600,
                      color: "#000000"
                    }}
                  >
                    {MTDCount}
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: "Poppins",
                      fontSize: isVSmallScreen ? "0.8rem" : "14px",
                      color: "#454545",
                      fontWeight: 500
                    }}
                  >
                    MTD
                  </Typography>
                </Box>
              </Box>

              {/* Total badge */}
              <Box
                display={"flex"}
                alignItems={"center"}
                justifyContent={"flex-start"}
                gap={1}
                sx={{
                  mt: "4px",
                  borderRadius: "1rem",
                  backgroundColor: "#FCF1B6",
                  paddingX: "0.5rem",
                  paddingY: "0.4rem",
                  width: "fit-content"
                }}
              >
                <Medal size={20} color="#edae00" weight="fill" />
                <Typography
                  sx={{
                    fontFamily: "Poppins",
                    fontSize: isVSmallScreen ? "0.8rem" : "14px",
                    color: "#414141",
                    fontWeight: 400,
                    lineHeight: "140%",
                    letterSpacing: "0%"
                  }}
                  variant="body2"
                >
                  {LMTDBicCount}
                </Typography>
              </Box>
            </>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

export default SummaryMidCard;
