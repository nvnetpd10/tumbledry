import React from "react";
import { AppBar, Typography, Button, Menu, MenuItem, Box ,Card} from "@mui/material";
import moment from "moment-timezone";
import { CaretDown } from "@phosphor-icons/react/dist/ssr";
interface CustomersHeaderProps {
  timeRange: string;
  setTimeRange: (timeRange: string) => void;
}

const CustomersHeader: React.FC<CustomersHeaderProps> = ({ timeRange, setTimeRange }) => {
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
    <AppBar
      position="static"
      sx={{
        marginBottom: "16px",
        marginTop: "-15px",
        backgroundColor: "white",
        boxShadow: "none"
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "1px"
        }}
      >
        <Box sx={{ width: "60%" }}>
          <Typography
            variant="h6"
            sx={{
              fontFamily: "Inter",
              fontSize: "35.56px",
              fontWeight: 500,
              lineHeight: "42.67px",
              textAlign: "left",
              color: "#212636"
            }}
          >
            Customers
          </Typography>
          <Typography
            sx={{
              fontFamily: "Inter",
              fontSize: "15.56px",
              fontWeight: 400,
              lineHeight: "24.42px",
              textAlign: "left",
              color: "#667085",
              marginTop: "10px"
            }}
          >
            View Customers Details
          </Typography>
        </Box>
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
                  fontSize: "14px",
                  fontWeight: 400,
                  lineHeight: "24px",
                  letterSpacing: "0.15px",
                  textAlign: "left",
                  color: "#212636",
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
                  fontSize: "14px",
                  fontWeight: 400,
                  lineHeight: "24px",
                  letterSpacing: "0.15px",
                  textAlign: "left",
                  color: "#212636"
                }}
              >
                {endDate}
              </Typography>
            </Box>
          </Card>
          <Button
            aria-controls={open ? "menu" : undefined}
            aria-haspopup="true"
            onClick={handleClick}
            sx={{
              width: 144,
              height: "40.5px",
              backgroundColor: "#8A8A8A",
              border: "1px solid #8A8A8A",
              borderRadius: "10px",
              borderColor: "#8A8A8A",
              fontFamily: "Inter",
              fontSize: "15px",
              fontWeight: 400,
              lineHeight: "26.67px",
              textAlign: "center",
              color: "white",
              cursor: "pointer",
              textTransform: "capitalize",
              "&:hover": {
                backgroundColor: "#7a7a7a",
              }
            }}
          >
            {timeRange}
            <CaretDown
              style={{ cursor: "pointer", color: "white", marginLeft: "10px" }}
              weight="bold"
            />
          </Button>
          <Menu
            id="menu"
            anchorEl={anchorEl}
            open={open}
            onClose={() => handleClose()}
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            transformOrigin={{ vertical: "top", horizontal: "right" }}
          >
            <MenuItem onClick={() => handleClose("this-week")}>
              This-Week
            </MenuItem>
            <MenuItem onClick={() => handleClose("last-15-days")}>
              Last-15-days
            </MenuItem>
            <MenuItem onClick={() => handleClose("this-month")}>
              This-month
            </MenuItem>
            <MenuItem onClick={() => handleClose("last-month")}>
              Last-Month
            </MenuItem>
            <MenuItem onClick={() => handleClose("current-year")}>
              Current-Year
            </MenuItem>
          </Menu>
        </Box>
      </Box>
    </AppBar>
  );
};

export default CustomersHeader;
