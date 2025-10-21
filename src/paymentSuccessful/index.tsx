import React from "react";
import { Box, Typography, Paper } from "@material-ui/core";
import CheckCircleIcon from "@material-ui/icons/CheckCircle";
import { makeStyles } from "@material-ui/core/styles";

const useStyles = makeStyles((theme) => ({
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    backgroundColor: "#f5f7fb",
  },
  card: {
    padding: theme.spacing(5),
    textAlign: "center",
    borderRadius: theme.spacing(2),
    maxWidth: 400,
    width: "90%",
  },
  icon: {
    fontSize: 80,
    color: theme.palette.primary.main,
    marginBottom: theme.spacing(2),
  },
}));

const PaymentSuccessful = () => {
  const classes = useStyles();

  return (
    <Box className={classes.container}>
      <Paper elevation={3} className={classes.card}>
        <CheckCircleIcon className={classes.icon} />
        <Typography variant="h5" style={{ fontWeight: 600 }} gutterBottom>
          Payment Successful
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Thank you! Your payment has been processed successfully.
        </Typography>
      </Paper>
    </Box>
  );
};

export default PaymentSuccessful;
