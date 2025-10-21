import React from "react";
import Avatar from "@mui/material/Avatar";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import { TrendDown as TrendDownIcon } from "@phosphor-icons/react";
import { TrendUp as TrendUpIcon } from "@phosphor-icons/react";

const Summary = ({ amount, diff, title, trend, timePeriod, icon, loading }) => (
  <Card
    sx={{
      backgroundColor: "#F6F7F9",
      minWidth: "30%",
      borderRadius: "1rem",
      overflow: "hidden",
      marginRight: "15px",
      marginBottom: "15px"
    }}
  >
    <CardContent sx={{ padding: "12px 5px", height: "6.5rem" }}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "flex-start",
          padding: "10px"
        }}
      >
        <Box
          sx={{
            width: "48px",
            height: "48px",
            backgroundColor: "white",
            borderRadius: "50%",
            boxShadow: "0px 3px 14px 0px #00000014",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "#212636",
            marginBottom: "26px",
            marginRight: "10px"
          }}
        >
          {icon}
        </Box>
        <Box sx={{ marginLeft: "10px" }}>
          <Typography
            sx={{
              fontFamily: "Inter",
              fontSize: "13px",
              fontWeight: 400,
              lineHeight: "24px",
              textAlign: "left",
              color: "#667085"
            }}
          >
            {title}
          </Typography>
          <Typography
            sx={{
              fontFamily: "Inter",
              fontSize: "22px",
              fontWeight: 500,
              lineHeight: "43.2px",
              letterSpacing: "-0.01em",
              textAlign: "left",
              color: "#212636",
              marginTop: "2px"
            }}
          >
            {loading ? <CircularProgress color="primary" size={20} /> : <span>{amount}</span>}
          </Typography>
        </Box>
      </Box>
    </CardContent>
    <Divider />
    <Box
        sx={{
          padding: "10px",
          display: "flex",
          flexDirection: "row",
          alignItems: "flex-start",
          gap: "10px",
          backgroundColor: "white"
          // marginBottom: "10px"
        }}
      ></Box>
    {/* {loading ? (
      <CircularProgress size={20} color="primary" />
    ) : (
      <Box
        sx={{
          padding: "10px",
          display: "flex",
          flexDirection: "row",
          alignItems: "flex-start",
          gap: "10px",
          backgroundColor: "white"
          // marginBottom: "10px"
        }}
      >
        <Box
          sx={{
            alignItems: "center",
            display: "flex",
            justifyContent: "center",
            color: trend === "up" ? `rgba(21, 183, 159, 1)` : "error.main"
          }}
        >
          {trend === "up" ? (
            <TrendUpIcon size="20"  color="#00D13C"/>
          ) : (
            <TrendDownIcon size="20" />
          )}
        </Box>
        <Typography color="text.secondary" variant="body2">
          <Typography
            color={trend === "up" ? `#00D13C` : "error.main"}
            component="span"
            variant="subtitle2"
          >
            {new Intl.NumberFormat("en-IN", {
              style: "percent"
            }).format(diff / 100)}
          </Typography>{" "}
          {trend === "up" ? "increase" : "decrease"} {timePeriod}
        </Typography>
      </Box>
    )} */}
  </Card>
);

export default Summary;
