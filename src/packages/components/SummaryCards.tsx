import { makeStyles } from "@material-ui/core/styles";
import { Box, Card, Grid, Typography } from "@mui/material";
import CustomLoader from "@saleor/components/CustomLoader/CustomLoader";
import React from "react";

const useStyles = makeStyles(
  theme => ({
    summaryCard: {
      paddingTop: theme.spacing(4),
      paddingBottom: theme.spacing(4),
      textAlign: "center",
      backgroundColor: theme.palette.background.paper,
      borderRadius: theme.shape.borderRadius,
      boxShadow: theme.shadows[2],
      border: "0.5px solid #EAEAEA",
      [theme.breakpoints.down("sm")]: {
        paddingTop: theme.spacing(4),
        paddingBottom: theme.spacing(4)
      }
    }
  }),
  {
    name: "SummaryCards"
  }
);

const formatSummary = (numerator, denominator, percent) => {
  const hasAllValues =
    numerator !== undefined &&
    denominator !== undefined &&
    percent !== undefined;

  return hasAllValues
    ? `${numerator}/${denominator}`
    : "Data unavailable";
};

const SummaryCard = ({ title, numerator, denominator, percent, loading }) => {
  const classes = useStyles();

  return (
    <Card className={classes.summaryCard}>
      {loading ? (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          <CustomLoader size={24} />
        </Box>
      ) : (
        <>
          <Typography variant="h5">
            {formatSummary(numerator, denominator, percent)}
          </Typography>
          <Typography variant="body2">{title}</Typography>
        </>
      )}
    </Card>
  );
};

const SummaryCards = ({ data, loading }) => {
  const metrics = data?.packageMetrics || {};

  return (
    <Grid container style={{ marginTop: 16 }}>
      <Grid item xs={12} sm={6}>
        <SummaryCard
          title="Package Customers"
          numerator={metrics.totalCustomersWithPackage}
          denominator={metrics.totalCustomers}
          percent={metrics.totalCustomersWithPackagePercent}
          loading={loading}
        />
      </Grid>
      <Grid item xs={12} sm={6}>
        <SummaryCard
          title="Non-Package Customers"
          numerator={metrics.totalCustomersWithoutPackage}
          denominator={metrics.totalCustomers}
          percent={metrics.totalCustomersWithoutPackagePercent}
          loading={loading}
        />
      </Grid>
    </Grid>
  );
};

export default SummaryCards;
