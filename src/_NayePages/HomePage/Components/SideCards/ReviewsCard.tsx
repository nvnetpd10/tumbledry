import { Box, Typography, Rating, Paper, SvgIcon } from "@mui/material";
import React from "react";
import { MdStar } from "react-icons/md";
const StoreRating = () => {
  return (
    <Paper
      sx={{
        borderRadius: "0.8rem",
        padding: "1.5rem ",
        width: "100%",
        boxShadow: "none",
        backgroundColor: "#f5f5f5",
        fontFamily: "Poppins, sans-serif"
      }}
    >
      <Typography
        sx={{
          fontFamily: "Poppins",
          fontWeight: 500,
          fontStyle: "Medium",
          fontSize: "14px",
          lineHeight: "130%",
          letterSpacing: "0%",
          color: "#454545",
          marginBottom: "0.5rem"
        }}
      >
        Store Rating
      </Typography>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: "0.2rem",
          mt: 0.5,
          mb: 0.9
        }}
      >
        <Typography
          sx={{
            fontFamily: "Poppins",
            fontWeight: 600,
            fontStyle: "SemiBold",
            fontSize: "14px",
            lineHeight: "140%",
            letterSpacing: "0%",
            mt: "5px"
          }}
        >
          4.7
        </Typography>
        <Rating
          value={4}
          precision={0.1}
          readOnly
          icon={<MdStar style={{ fontSize: "2rem", color: "#F1C644" }} />}
          emptyIcon={<MdStar style={{ fontSize: "2rem", color: "#9A9999" }} />}
        />
      </Box>

      <Typography
        sx={{
          fontFamily: "Poppins",
          fontWeight: 400,
          fontStyle: "Regular",
          fontSize: "12px",
          lineHeight: "140%",
          letterSpacing: "0%",
          color: "#737373",
          marginTop: "1.5px"
        }}
      >
        374 Google reviews Desired rating
      </Typography>
      <Typography
        sx={{
          fontFamily: "Poppins",
          fontWeight: 400,
          fontStyle: "Regular",
          fontSize: "12px",
          lineHeight: "140%",
          letterSpacing: "0%",
          color: "#737373"
        }}
      >
        4.9 / minimum 100 reviews
      </Typography>
    </Paper>
  );
};

export default StoreRating;
