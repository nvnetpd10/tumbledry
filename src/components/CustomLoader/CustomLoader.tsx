import { useTheme } from "@material-ui/core/styles";
import { Box, CircularProgress } from "@mui/material";
import React from "react";

export default function CustomLoader({ size }: { size?: number | string }) {
  const theme = useTheme();
  return (
    <Box sx={{ display: "flex" }}>
      <CircularProgress
        size={size || 20}
        sx={{
          color: theme.palette.primary.main,
          "& svg": { margin: "0 !important" }
        }}
      />
    </Box>
  );
}
