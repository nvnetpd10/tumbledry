import React from "react";
import AppBar from "@mui/material/AppBar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Box from "@mui/material/Box";
import moment from "moment-timezone";
import { CaretDown } from "@phosphor-icons/react/dist/ssr";
import { Card, IconButton } from "@mui/material";
import { SlidersHorizontal } from "@phosphor-icons/react";
import { useTheme } from '@material-ui/core/styles';

// Define props type
interface AppUsageTImeProps {
  timeRange: string;
  setTimeRange: (timeRange: string) => void;
}

const AppUsageTIme: React.FC<AppUsageTImeProps> = ({ timeRange, setTimeRange }) => {
const theme = useTheme()
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [startDate, setStartDate] = React.useState<string | null>(null);
  const [endDate, setEndDate] = React.useState<string | null>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = (option?: string) => {
    if (option) {
      setTimeRange(option);
    }
    setAnchorEl(null);
  };

  React.useEffect(() => {
    if (timeRange === "this-week") {
      setStartDate(
        moment()
          .startOf("isoWeek")
          .format("DD-MM-YYYY")
      );
      setEndDate(
        moment()
          .endOf("isoWeek")
          .format("DD-MM-YYYY")
      );
    }
    if (timeRange === "last-15-days") {
      setStartDate(
        moment()
          .subtract(14, "days")
          .format("DD-MM-YYYY")
      );
      setEndDate(moment().format("DD-MM-YYYY"));
    }
    if (timeRange === "this-month") {
      setStartDate(
        moment()
          .startOf("month")
          .format("DD-MM-YYYY")
      );
      setEndDate(
        moment()
          .endOf("month")
          .format("DD-MM-YYYY")
      );
    }
    if (timeRange === "last-month") {
      setStartDate(
        moment()
          .subtract(1, "month")
          .startOf("month")
          .format("DD-MM-YYYY")
      );
      setEndDate(
        moment()
          .subtract(1, "month")
          .endOf("month")
          .format("DD-MM-YYYY")
      );
    }
    if(timeRange === 'last-year'){
        setStartDate(
            moment()
            .subtract(1, "year")
              .startOf("year")
              .format("DD-MM-YYYY")
          );
          setEndDate(
            moment()
            .subtract(1, "year")
              .endOf("year")
              .format("DD-MM-YYYY")
          );
      }
  
    if (timeRange === "current-year") {
      setStartDate(
        moment()
          .startOf("year")
          .format("DD-MM-YYYY")
      );
      setEndDate(
        moment()
          .endOf("year")
          .format("DD-MM-YYYY")
      );
    }
  }, [timeRange]);

  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <Card
            sx={{
              borderRadius: 2,
              padding: "8px"
            }}
            variant="outlined"
          >
            <Box sx={{ display: "flex", alignItems: "center" }}>
              {/* ******** from ********/}
              <Typography
                component="span"
                sx={{
                  fontFamily: "Inter",
                  fontSize: "12px",
                  fontWeight: 600,
                  lineHeight: "24px",
                  letterSpacing: "0.15px",
                  textAlign: "left",
                  color: '#212636',
                }}
              >
                From:
              </Typography>
              <Typography
                component="span"
                sx={{
                  fontFamily: "Inter",
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "24px",
                  letterSpacing: "0.15px",
                  textAlign: "left",
                  color: "#212636",
                  marginLeft:"5px"
                }}
              >
                {startDate}
              </Typography>

               {/* ******** To ********/}
              <Typography
                component="span"
                sx={{
                  fontFamily: "Inter",
                  fontSize: "12px",
                  fontWeight: 600,
                  lineHeight: "24px",
                  letterSpacing: "0.15px",
                  textAlign: "left",
                  color: '#212636',
                  marginLeft:"10px"
                }}
              >
                To:
              </Typography>
              <Typography
                component="span"
                sx={{
                  fontFamily: "Inter",
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "24px",
                  letterSpacing: "0.15px",
                  textAlign: "left",
                  color: "#212636",
                  marginLeft:"5px"
                }}
              >
                {endDate}
              </Typography>
            </Box>
          </Card>
          <IconButton
            aria-controls={open ? "menu" : undefined}
            aria-haspopup="true"
            onClick={handleClick}
            sx={{padding:"20px 20px"}}
          >
            <SlidersHorizontal size={32} />
          </IconButton>
          <Menu
            id="customized-menu"
            anchorEl={anchorEl}
            open={open}
            onClose={() => handleClose()}
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            transformOrigin={{ vertical: "top", horizontal: "right" }}
            sx={{'& .MuiPaper-root': {
                boxShadow: theme.shadows[3],
                borderRadius: '1rem',
                minWidth: '5rem',
              },}}
          >
             <MenuItem onClick={() => handleClose("current-year")}>
              This Year 
            </MenuItem>
             <MenuItem onClick={() => handleClose("last-year")}>
              Last Year 
            </MenuItem>
            <MenuItem onClick={() => handleClose("this-week")}>
              This Week
            </MenuItem>
            <MenuItem onClick={() => handleClose("this-month")}>
              This Month
            </MenuItem>
            <MenuItem onClick={() => handleClose("last-month")}>
              Last Month
            </MenuItem>
           
          </Menu>
        </Box>
  );
};

export default AppUsageTIme;
