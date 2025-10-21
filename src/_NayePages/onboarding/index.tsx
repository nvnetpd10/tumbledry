import React from "react";
import { Container, Box, Typography, Paper, Button } from "@mui/material";

const OnboardingPage = () => {
  return (
    <Container
      sx={{
        display: "flex",
        flexDirection: "column",
        // background: "#3348FF",
        padding: 3
      }}
    >
      {/* <Paper
        elevation={6}
        sx={{
          padding: 4,
          textAlign: "center",
          //   backgroundColor: "#fff",
        //   background: "#3348FF",
          borderRadius: 3,
          boxShadow: 10,
          maxWidth: 600,
          color: "white",
          width: "100%"
        }}
      > */}
      <Typography
        variant="h3"
        component="h1"
        sx={{
          fontWeight: "bold",
          marginBottom: 1,
          fontSize: "2.5rem",
          lineHeight: 1.4,
          textAlign: "left"
        }}
      >
        Welcome onboard!
      </Typography>

      <Typography
        variant="body1"
        sx={{
          fontSize: "1.1rem",
          lineHeight: 1.6,
          marginBottom: 3,
          fontWeight: 500,
          textAlign: "left"
        }}
      >
        We’re excited to start working with you. Please note that the onboarding
        process will take approximately 2 business days, during which we’ll set
        everything up to ensure a smooth start.
      </Typography>

      <Typography
        variant="body2"
        sx={{
          fontStyle: "italic",
          marginTop: 2,
          fontSize: "1rem",
          fontWeight: "100",
          textAlign: "left"
        }}
      >
        If you have any questions, feel free to reach out to us!
      </Typography>
      {/* </Paper> */}
    </Container>
  );
};

export default OnboardingPage;
