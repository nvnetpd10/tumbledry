import * as React from "react";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  Divider,
  Paper,
  Grid,
  Typography,
  NoSsr,
  IconButton,
  Menu,
  MenuItem
} from "@mui/material";
import { Wallet as WalletIcon } from "@phosphor-icons/react";
import useMediaQuery from "@material-ui/core/useMediaQuery";
import { Cell, Pie, PieChart, Tooltip, ResponsiveContainer } from "recharts";
import { makeStyles } from "@material-ui/core/styles";
import { parseJwt } from "@saleor/auth/utils";
import useShop from "@saleor/hooks/useShop";
import { useShopMeta } from "@saleor/shopMeta/queries";
import { useEffect } from "react";
import axios from "axios";
import { useState } from "react";
import { DotsThree, SlidersHorizontal } from "@phosphor-icons/react";
import { useTheme } from "@material-ui/core/styles";



interface Data {
  name: string;
  value: number;
  color: string;
}

interface CurrentBalanceProps {
  data: Data[];
}

export function CurrentBalance() {
  const theme = useTheme();
  const shop = useShop();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const isVSmallScreen = window.innerWidth < 1415; 
  const [data, setData] = React.useState([]);

  const chartSize = isSmallScreen ? 10 : 12.5;
  const chartTickness = isSmallScreen ? 15 : 22;

  const [anchorEl, setAnchorEl] = React.useState(null);
  const [period, setPeriod] = useState("this-week");

  const handleClick = event => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const token = localStorage.getItem("auth");
  const client =
    process.env.REACT_APP_EXTERNAL_CLIENT ||
    parseJwt(token)?.client_name ||
    (shop && shop?.domain?.url?.split("/")[2]);
  let clientId = client?.includes("stage")
    ? client?.split("stage")[0]
    : client?.split("hapi")[0];

  let baseUrl = client?.includes("stage")
    ? "https://farzitracker.farziengineer.co/farzione/get-customer-data?"
    : "https://farzitracker.farziengineer.co/farzione/get-customer-data?";

  if (clientId?.includes("plix")) {
    clientId = "plixlifefc";
  }
 
 



  let CLIENT_ID = parseJwt(token)?.client_id;
  // console.log(clientId, CLIENT_ID, "cLIENT id ")
  // useEffect(() => {
  //   if (clientId) {
  //     // setLoading(true);
  //     axios
  //       .get(`${baseUrl}&client_id=${CLIENT_ID}&type=${period}`)
  //       .then(response => {
  //         const responseData = response?.data;
  //         // console.log(response, "response data");
  //         // console.log(`${baseUrl}&client_id=${CLIENT_ID}&type=${period}`)
  //         if (responseData?.status === "success") {
  //           setData([
  //             {
  //               name: "Frequent Customer",
  //               value: Number(responseData.frequent_customer),
  //               color: "#3ccb7f"
  //             },
  //             {
  //               name: "Returning Customer",
  //               value: Number(responseData.returning_customer),
  //               color: "#2e90fa"
  //             },
  //             {
  //               name: "One Time Customer",
  //               value: Number(responseData.one_time_customer),
  //               color: "#fd853a"
  //             }
  //           ]);
  //         }
  //       })
  //       .catch(err => {
  //         // console.log(`${baseUrl}&client_id=${CLIENT_ID}&type=${period}`)
  //         // console.error("Farzitracker Home Statistics API Error --> ", err);
  //       });
  //   }
  // }, [period, clientId]);

  // const total = data.reduce((acc, curr) => acc + curr.value, 0);

  return (
    <Card
      sx={{
        // marginBottom: "16px",
        backgroundColor: "#f6f7f9",
        width: "70%",
        [theme.breakpoints.down("md")]: {
          width: "100%"
        },
        [theme.breakpoints.down("sm")]: {
          width: "100%"
        },
        [theme.breakpoints.down("xs")]: {
          width: "100%"
        },
        borderRadius: "22.22px",
        minHeight: "26rem"
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <CardHeader
          avatar={
            <Avatar
              sx={{
                backgroundColor: theme.palette.background.paper,
                boxShadow: theme.shadows[2],
                color: theme.palette.text.primary
              }}
            >
              <WalletIcon fontSize="large" />
            </Avatar>
          }
          title={
            <Typography
              sx={{
                fontFamily: "Inter",
                fontSize: "18px",
                fontWeight: 500,
                lineHeight: "1.5rem"
              }}
            >
              Customers
            </Typography>
          }
        />
        <IconButton
          aria-controls="customized-menu"
          aria-haspopup="true"
          onClick={handleClick}
          sx={{ padding: "8px 20px" }}
        >
          <SlidersHorizontal size={32} />
        </IconButton>
        <Menu
          id="customized-menu"
          anchorEl={anchorEl}
          keepMounted
          open={Boolean(anchorEl)}
          onClose={handleClose}
          sx={{
            "& .MuiPaper-root": {
              boxShadow: theme.shadows[3],
              borderRadius: "1rem",
              minWidth: "5rem"
            }
          }}
        >
          <MenuItem
            
            onClick={() => {
              setPeriod("current-year");
              setAnchorEl(null);
            }}
          >
            This Year
          </MenuItem>
          <MenuItem
            
            onClick={() => {
              setPeriod("last-year");
              setAnchorEl(null);
            }}
          >
            Last Year
          </MenuItem>
          <MenuItem
            
            onClick={() => {
              setPeriod("this-week");
              setAnchorEl(null);
            }}
          >
            This Week
          </MenuItem>
          <MenuItem
            
            onClick={() => {
              setPeriod("this-month");
              setAnchorEl(null);
            }}
          >
            This Month
          </MenuItem>
          <MenuItem
            
            onClick={() => {
              setPeriod("last-month");
              setAnchorEl(null);
            }}
          >
            Last Month
          </MenuItem>
        </Menu>
      </div>
      <CardContent>
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            [theme.breakpoints.down("md")]: {
              width: "80%",
              flexDirection: "row",
              justifyContent: "space-between"
            },
            gap: "16px",
            marginTop:"43px"
          }}
        >
          <NoSsr
            fallback={
              <Box
                sx={{ height: `${chartSize}rem`, width: `${chartSize}rem` }}
              />
            }
          >
            <Box sx={{ height: `${chartSize}rem`, width: `${chartSize}rem` }}>
              <ResponsiveContainer>
                <PieChart margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
                  <Pie
                    animationDuration={300}
                    cx="50%"
                    cy="50%"
                    data={data}
                    dataKey="value"
                    innerRadius={(chartSize * 14) / 2 - chartTickness}
                    nameKey="name"
                    outerRadius={(chartSize * 14) / 2}
                    strokeWidth={0}
                  >
                    {data?.map(entry => (
                      // <Cell fill={entry.color} key={entry.name} />
                      <Cell fill={"red"} key={entry.name} />
                    ))}
                  </Pie>
                  <Tooltip
                    animationDuration={50}
                    content={<TooltipContent />}
                  />
                </PieChart>
              </ResponsiveContainer>
            </Box>
          </NoSsr>
          <Grid
            container
            spacing={2}
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              [theme.breakpoints.up("md")]: {
                width: "50%",
                alignItems: "flex-start"
              }
            }}
          >
            <Grid item xs={12}>
              <Typography
                color="#667085"
                sx={{
                  fontFamily: "Inter",
                  fontSize: "14px",
                  fontWeight: 400,
                  lineHeight: "21.98px",
                  textAlign: "left",
                  marginBottom: "7px"
                }}
              >
                Total Customers
              </Typography>
              <Typography variant="h4" color="#212636" fontFamily="inter">
                {/* {total} */} 45
              </Typography>
            </Grid>
            <Grid item xs={12}>
              <Typography
                color="#667085"
                sx={{
                  fontFamily: "Inter",
                  fontSize: "12px",
                  fontWeight: 600,
                  lineHeight: "30px",
                  letterSpacing: "0.5px",
                  textAlign: "left"
                }}
              >
                AVAILABLE CUSTOMERS
              </Typography>
              <Grid
                container
                direction="column"
                spacing={2}
                sx={{ width: "100%", listStyle: "none", margin: 0, padding: 0 }}
              >
                {data.map(entry => (
                  <Grid
                    item
                    key={entry.name}
                    sx={{
                      display: "flex",
                      justifyContent: "space-around",
                      alignItems: "center",
                      maxWidth: "215px",
                    }}
                  >
                    <Box
                      sx={{
                        bgcolor: entry.color,
                        borderRadius: "2px",
                        height: "4px",
                        width: "16px",
                        marginRight: "8px"
                      }}
                    />
                    <Typography
                      sx={{
                        flex: "1 1 auto",
                        fontFamily: "Inter",
                        fontSize: isVSmallScreen?"9px":"12px",
                        fontWeight: 500,
                        lineHeight: "21.98px",
                        textAlign: "left",
                      }}

                      color="#212636"
                    >
                      {entry.name}
                    </Typography>
                    <Typography
                      color="#667085"
                      sx={{
                        fontFamily: "Inter",
                        fontSize: "12px",
                        fontWeight: 400,
                        lineHeight: "21.98px",
                        textAlign: "right" ,
                        marginLeft:"10px",
                      }}
                    >
                      {entry.value}
                    </Typography>
                  </Grid>
                ))}
              </Grid>
            </Grid>
          </Grid>
        </div>
      </CardContent>
      <Divider />
      <CardActions>{/* <Button>Details</Button> */}</CardActions>
    </Card>
  );
}

interface TooltipContentProps {
  active?: boolean;
  payload?: any[];
}

function TooltipContent({ active, payload }: TooltipContentProps) {
  const theme = useTheme();

  if (!active) {
    return null;
  }

  return (
    <Paper sx={{ border: `1px solid ${theme.palette.divider}`,
    boxShadow: theme.shadows[16],
    padding: "8px"}}>
      <Grid container spacing={2}>
        {payload?.map((entry) => (
          <Grid item key={entry.name} sx={{display: "flex",alignItems: "center", justifyContent:"space-between"}}>
            <Box sx={{ bgcolor: entry.payload.fill,borderRadius: "2px",height: "6px",width: "6px", marginRight: "6px" }} />
            <Typography sx={{ whiteSpace: 'nowrap', marginRight:"4px" }} fontSize="12px" fontFamily="Inter" fontWeight={500}>{entry.name}&nbsp;</Typography>
            <Typography color="textSecondary" fontSize="12px" fontFamily="Inter" fontWeight={500}>
              {entry.value}
            </Typography>
          </Grid>
        ))}
      </Grid>
    </Paper>
  );
}