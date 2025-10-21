import React from "react";
import { Box, Typography, Paper } from "@material-ui/core";
import { NewCheckedSvg } from "@saleor/_assets/svgIcons/NewCheckedSvg";

const OrderAndPackageConfirmationModal = ({ heading }) => {
  return (
    <Box
      marginBottom={2}
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "30vh"
      }}
    >
      <Box
        height="8rem"
        width="8rem"
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        <NewCheckedSvg />
      </Box>
      <Typography variant="h6" fontFamily={"Inter"} fontWeight="600">
        {heading}
      </Typography>
    </Box>
  );
};

export default OrderAndPackageConfirmationModal;
