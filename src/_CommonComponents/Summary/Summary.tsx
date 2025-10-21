import React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import {
  ArrowDown,
  ArrowUp,
  Info,
  Medal,
  TrendDown as TrendDownIcon
} from "@phosphor-icons/react";
import { IconButton } from "@mui/material";
import { TrendUp as TrendUpIcon } from "@phosphor-icons/react";
import useMediaQuery from "@material-ui/core/useMediaQuery";
import { useTheme } from "@material-ui/core/styles";
import { Tooltip, Typography } from "@mui/material";
import { makeStyles } from "@material-ui/core/styles";

const useStyles = makeStyles(theme => ({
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
const Summary = ({
  amount,
  title,
  timePeriod,
  loading,
  value,
  tooltip,
  cardColours,
  profitLoss
}) => {
  const theme = useTheme();
  const isLgUpScreen = useMediaQuery(theme.breakpoints.up("lg"));
  const isVSmallScreen = window.innerWidth < 1441;
  const classes = useStyles();

  return (
    <Card
      sx={{
        backgroundColor: cardColours,
        minWidth: { xs: "10rem", md: "190px" },
        borderRadius: "12px",
        overflow: "hidden",
        boxShadow: "none !important"
      }}
    >
      <CardContent sx={{ padding: "5px 5px", height: "9rem" }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            padding: "10px",
            width: "100%"
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              width: "100%"
            }}
          >
            <Typography
              sx={{
                fontFamily: "Poppins",
                fontSize: isVSmallScreen ? "12px" : "14px",
                whiteSpace: "nowrap",
                fontWeight: 400,
                lineHeight: "130%",
                textAlign: "left",
                letterSpacing: "0%",
                color: "#454545"
              }}
            >
              {title === "Best in class" ? (
                <Box
                  sx={{ display: "flex", alignItems: "center", gap: "0.2rem" }}
                >
                  <Medal size={20} color="#edae00" weight="fill" />
                  {title}
                </Box>
              ) : (
                title
              )}
            </Typography>
            <Tooltip
              title={tooltip}
              placement="top"
              arrow
              classes={{ tooltip: classes.tooltipStyling }}
            >
              <IconButton sx={{ padding: 0 }}>
                <Info size={24} color="#343330" />
              </IconButton>{" "}
            </Tooltip>
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-start",
              alignItems: "flex-start",
              gap: "0.3rem",
              width: "100%"
            }}
          >
            <Typography
              sx={{
                fontFamily: "Poppins",
                fontSize: isVSmallScreen ? "1.2rem" : "20px",
                fontWeight: 600,
                lineHeight: "43.2px",
                letterSpacing: "-0.01em",
                textAlign: "left",
                color: "#212636"
              }}
            >
              {loading ? (
                <CircularProgress
                  sx={{ color: theme.palette.primary.main }}
                  size={20}
                />
              ) : (
                <span>{amount || 0}</span>
              )}
            </Typography>
            <Typography
              sx={{
                fontFamily: "Poppins",
                fontWeight: 400,
                marginBottom: "0.5rem",
                textAlign: "left",
                fontSize: { xs: "0.75rem", sm: "14px" },
                color: "#454545"
              }}
            >
              {/* {timePeriod} */}
              {(() => {
                // Helper to format date string
                const formatDate = (dateStr: string) => {
                  // Input: '01 Sep,25'
                  // Output: '1 Apr’24'
                  const [day, monthYear] = dateStr.split(" ");
                  const [month, year] = monthYear.split(",");
                  const months = [
                    "Jan",
                    "Feb",
                    "Mar",
                    "Apr",
                    "May",
                    "Jun",
                    "Jul",
                    "Aug",
                    "Sep",
                    "Oct",
                    "Nov",
                    "Dec"
                  ];
                  // Remove leading zero from day
                  const dayNum = parseInt(day, 10).toString();
                  // Convert year to 20xx or 19xx (assume 2000+)
                  const yearNum = year.length === 2 ? `20${year}` : year;
                  // Format year as '24' with apostrophe
                  const shortYear = yearNum.slice(-2);
                  // Find month index and get correct month abbreviation
                  const monthIndex = months.findIndex(
                    m => m.toLowerCase() === month.toLowerCase()
                  );
                  const monthAbbr =
                    monthIndex !== -1 ? months[monthIndex] : month;
                  return `${dayNum} ${monthAbbr}’${shortYear}`;
                };

                if (
                  typeof timePeriod === "string" &&
                  timePeriod.includes(" - ")
                ) {
                  const [start, end] = timePeriod.split(" - ");
                  return `${formatDate(start)} - ${formatDate(end)}`;
                }
                return timePeriod;
              })()}
            </Typography>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "0.3rem",
                marginBottom: "0.4rem"
              }}
            >
              <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontWeight: 400,
                  fontSize: "12px",
                  textAlign: "left",
                  color:
                    parseFloat(value) > 0
                      ? theme.palette.success.main
                      : theme.palette.error.main
                }}
              >
                {!value || parseFloat(value) === 0 ? "" : value}
              </Typography>
              {parseFloat(value) ? (
                parseFloat(value) > 0 ? (
                  <ArrowUp size={16} color={theme.palette.success.main} />
                ) : (
                  <ArrowDown size={16} color={theme.palette.error.main} />
                )
              ) : null}
            </Box>
          </Box>
        </Box>
      </CardContent>
      {/* <Divider /> */}
    </Card>
  );
};

export default Summary;
