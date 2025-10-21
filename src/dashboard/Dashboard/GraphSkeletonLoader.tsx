import React from "react";
import { Box, Skeleton, Stack } from "@mui/material";

const GraphSkeletonLoader: React.FC = () => {
  const barColor = "#f3b8a1";

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "400px",
        border: "1px solid #0000001A",
        borderRadius: "6px",
        backgroundColor: "#fff",
        padding: "1rem",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
      }}
    >
      {/* Title */}
      <Skeleton
        variant="text"
        width="100%"
        height={30}
        sx={{ mb: 2, bgcolor: barColor }}
      />

      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "row",
          alignItems: "flex-end",
          gap: 1,
          px: 2,
          pb: 4,
          overflow: "hidden"
        }}
      >
        {Array.from({ length: 20 }).map((_, i) => (
          <Skeleton
            key={i}
            variant="rectangular"
            sx={{
              flex: 1,
              minWidth: "20px",
              maxWidth: "60px",
              height: 100 + (i % 5) * 30,
              borderRadius: "4px",
              bgcolor: barColor
            }}
          />
        ))}
      </Box>

      <Stack
        direction="row"
        justifyContent="space-between"
        mt={1}
        spacing={0.5}
      >
        {Array.from({ length: 20 }).map((_, i) => (
          <Skeleton
            key={i}
            variant="text"
            sx={{
              flex: 1,
              minWidth: "20px",
              maxWidth: "60px",
              height: 20,
              bgcolor: barColor
            }}
          />
        ))}
      </Stack>
    </Box>
  );
};

export default GraphSkeletonLoader;
