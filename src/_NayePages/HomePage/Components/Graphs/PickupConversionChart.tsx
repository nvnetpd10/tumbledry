import React, { useEffect } from "react";
import {
  Card,
  CardContent,
  Typography,
  Grid,
  Tooltip,
  Box,
  IconButton
} from "@mui/material";
import { PieChart, Pie, Cell, Label } from "recharts";
import { Info, Medal } from "@phosphor-icons/react";
import useUser from "@saleor/hooks/useUser.ts";
import { usePickupConversion } from "../../queries";
import useNotifier from "@saleor/hooks/useNotifier";
import { useIntl } from "react-intl";
import { globalFonts } from "@saleor/theme.ts";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import PickupConversionSkeleton from "./PickupConversionSkeleton";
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
const PickupConversion: React.FC<{ date: string }> = ({ date }) => {
  const { store } = useUser();
  const storeId: string = store?.id || "";
  const notify = useNotifier();
  const classes = useStyles();

  const intl = useIntl();
  const {
    data: pickupConversionData,
    loading: pickupConversionLoading,
    error: pickupConversionError
  } = usePickupConversion({
    displayLoader: true,
    variables: {
      clientId: storeId,
      date
    },
    onError: error => {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Pickup Conversion data fetch Error",
          description: "Error message",
          id: "pickupConversionError"
        })
      });
    }
  });
  if (pickupConversionLoading) {
    return <PickupConversionSkeleton />;
  }
  const data = {
    date: pickupConversionData?.storePickupConversion?.currentMonth,
    customers: [
      {
        type: "Existing",
        pickupConverted:
          pickupConversionData?.storePickupConversion?.existingCustomer
            ?.pickupConverted,
        pickupReceived:
          pickupConversionData?.storePickupConversion?.existingCustomer
            ?.pickupReceived,
        pickupConversion:
          pickupConversionData?.storePickupConversion?.existingCustomer
            ?.pickupConversion,
        lm:
          pickupConversionData?.storePickupConversion?.existingCustomer
            ?.lastMonthPickupConversion,
        bicValue:
          pickupConversionData?.storePickupConversion?.existingCustomer
            ?.pickupBic
      },
      {
        type: "New",
        pickupConverted:
          pickupConversionData?.storePickupConversion?.newCustomer
            ?.pickupConverted,
        pickupReceived:
          pickupConversionData?.storePickupConversion?.newCustomer
            ?.pickupReceived,
        pickupConversion:
          pickupConversionData?.storePickupConversion?.newCustomer
            ?.pickupConversion,
        lm:
          pickupConversionData?.storePickupConversion?.newCustomer
            ?.lastMonthPickupConversion,
        bicValue:
          pickupConversionData?.storePickupConversion?.newCustomer?.pickupBic
      }
    ]
  };

  const COLORS = ["#298B93", "#D0A62E"];
  const SUBCOLORS = ["#D4F5EA", "#F4EBCD"];
  return (
    <Grid item xs={12} sx={{ height: "100%" }}>
      <Card
        elevation={3}
        sx={{
          borderRadius: 3,
          padding: "0rem !important",
          height: "100%",
          boxShadow: "none !important"
        }}
      >
        <CardContent sx={{ padding: "0.5rem !important", height: "full" }}>
          <Box
            display="flex"
            alignItems="center"
            justifyContent="flex-start"
            gap={1}
            sx={{ paddingLeft: "2px" }}
          >
            <Typography
              sx={{
                fontSize: "18px",
                fontWeight: 500,
                fontFamily: `${globalFonts.poppins} !important`
              }}
            >
              Pickup Conversion
            </Typography>
            <Tooltip
              title="Lorem Epsum"
              placement="right"
              arrow
              classes={{ tooltip: classes.tooltipStyling }}
            >
              <IconButton sx={{ padding: 0 }}>
                <Info size={24} color="#343330" />
              </IconButton>{" "}
            </Tooltip>
            <Typography
              variant="subtitle2"
              fontSize={"12px"}
              fontWeight={400}
              color="#212636"
            >
              {data.date}
            </Typography>
          </Box>

          <Grid container spacing={1} mt={"8px"}>
            {data.customers?.map((customer, index) => (
              <Grid item xs={6} key={index} sx={{ paddingTop: "0 !important" }}>
                <Card
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    backgroundColor: index === 0 ? "#F1FFFA" : "#FFFCF2",
                    borderRadius: "12px",
                    boxShadow: "none !important",
                    height: "11rem",
                    paddingTop: "0 !important"
                  }}
                >
                  <CardContent sx={{ padding: "0.5rem !important" }}>
                    <Box display={"flex"} justifyContent={"space-around"}>
                      <Box
                        display={"flex"}
                        flexDirection={"column"}
                        gap={"1rem"}
                        alignItems={"center"}
                      >
                        <Typography fontSize={"10.39px"} fontWeight={500}>
                          {customer.type}
                          <br />
                          Customer
                        </Typography>
                        <Typography
                          fontSize={"8.66px"}
                          align="left"
                          color="#919191"
                          fontWeight={600}
                        >
                          Pick up %<br />
                          <span
                            style={{
                              fontSize: "10.39px",
                              fontWeight: 700,
                              textAlign: "left",
                              color: "#454545"
                            }}
                          >
                            {customer.pickupConverted}/{customer.pickupReceived}
                          </span>
                        </Typography>
                        <Typography
                          fontSize={"8.66px"}
                          align="left"
                          color="#919191"
                          fontWeight={600}
                        >
                          LM {customer?.lm?.toFixed(2)}%
                        </Typography>
                      </Box>
                      <PieChart width={100} height={100}>
                        {/* Background track */}
                        <Pie
                          data={[{ value: 100 }]}
                          dataKey="value"
                          startAngle={90}
                          endAngle={-270}
                          innerRadius={20}
                          outerRadius={30}
                          stroke="none"
                        >
                          <Cell fill={SUBCOLORS[index]} />{" "}
                          {/* light background */}
                        </Pie>

                        <Pie
                          data={[
                            {
                              value: Math.max(customer.pickupConversion, 0.0001)
                            }
                          ]}
                          dataKey="value"
                          startAngle={90}
                          endAngle={
                            90 - (customer.pickupConversion / 100) * 360
                          } // arc length
                          innerRadius={20}
                          outerRadius={38}
                          stroke="none"
                        >
                          <Cell fill={COLORS[index]} /> {/* filled part */}
                          <Label
                            position="center"
                            content={({ viewBox }) => {
                              const { cx, cy } = viewBox as any;
                              return (
                                <text
                                  x={cx}
                                  y={cy}
                                  textAnchor="middle"
                                  dominantBaseline="central"
                                  fill="#454545"
                                  fontSize="9.26px"
                                  fontWeight={600}
                                  fontFamily="Plus Jakarta Sans"
                                >
                                  {`${customer.pickupConversion?.toFixed(0)}%`}
                                </text>
                              );
                            }}
                          />
                        </Pie>
                      </PieChart>
                    </Box>
                  </CardContent>
                </Card>
                <Box
                  display={"flex"}
                  alignItems={"center"}
                  justifyContent={"flex-start"}
                  gap={1}
                  sx={{
                    borderRadius: "1rem",
                    backgroundColor: "#FCF1B6",
                    paddingX: "0.5rem",
                    paddingY: "0.3rem",
                    marginTop: "0.4rem",
                    marginBottom: "0.5rem",
                    width: "fit-content"
                  }}
                >
                  <Medal size={17} color="#edae00" weight="fill" />
                  <Typography
                    fontSize={"12.12px"}
                    variant="body2"
                  >{`${customer.bicValue?.toFixed(1)}%`}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>
    </Grid>
  );
};

export default PickupConversion;
