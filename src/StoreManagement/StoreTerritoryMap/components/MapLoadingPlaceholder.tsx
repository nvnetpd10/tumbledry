import { useTheme } from "@material-ui/core/styles";
import { Box, CircularProgress, Skeleton } from "@mui/material";
import React from "react";

const MapLoadingPlaceholder: React.FC = () => {
  const theme = useTheme();
  return (
    <Box
      sx={{ display: "flex", flexDirection: "column", gap: 4, width: "100%" }}
    >
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <Skeleton
          variant="rounded"
          sx={{ width: { xs: "100%", md: "50%" }, height: 50 }}
        />
        <Skeleton
          variant="rounded"
          sx={{ width: { xs: "100%", md: "50%" }, height: 50 }}
        />
      </Box>
      <Box
        sx={{ display: "flex", flexDirection: "column", gap: 2, width: "100%" }}
      >
        <Box
          sx={{
            display: "flex",
            gap: 1,
            flexWrap: "wrap",
            justifyContent: "end"
          }}
        >
          <Skeleton variant="rounded" width={100} height={40} />
          <Skeleton variant="rounded" width={100} height={40} />
          <Skeleton variant="rounded" width={140} height={40} />
          <Skeleton variant="rounded" width={120} height={40} />
        </Box>

        <Box
          sx={{
            width: "100%",
            height: "500px",
            backgroundColor: "#E0E0E0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "8px"
          }}
        >
          <CircularProgress sx={{ color: theme.palette.primary.main }} />
        </Box>
      </Box>
    </Box>
  );
};

export default MapLoadingPlaceholder;
