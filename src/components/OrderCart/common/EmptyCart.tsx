import React from "react";
import { Stack, Box, Typography } from "@mui/material";
import EmptyCartSvg from "../../../_assets/svgIcons/EmptyCartSvg";
import CartEmpty from "@assets/images/Black.svg";

const EmptyCart = () => {
  return (
    <Stack
      direction="column"
      sx={{ justifyContent: "center", alignItems: "center", height: "25rem" }}
    >
      <img
        src={CartEmpty}
        alt="Empty Cart"
        style={{ width: "250px", height: "200px" }}
      />
      <Box>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            fontSize: "14px",
            marginBottom: 0.3,
            marginTop: 1,
            color: "#E77A50"
          }}
        >
          Your Cart is Empty
        </Typography>
      </Box>
    </Stack>
  );
};

export default EmptyCart;
