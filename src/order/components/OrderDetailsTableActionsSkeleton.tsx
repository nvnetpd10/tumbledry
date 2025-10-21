import React from "react";
import { Box, Skeleton } from "@mui/material";

const ActionButtonsSkeleton = () => {
  return (
    <Box sx={{ display: "flex", flexWrap: "wrap" }} gap={2}>
      {/* Tertiary Buttons with Icons */}
      {[1, 2, 3, 4].map((_, idx) => (
        <Skeleton
          key={`tertiary-${idx}`}
          variant="rectangular"
          width={160}
          height={40}
          sx={{ borderRadius: "8px" }}
        />
      ))}

      {/* Primary Buttons */}
      {[1, 2, 3, 4].map((_, idx) => (
        <Skeleton
          key={`primary-${idx}`}
          variant="rectangular"
          width={180}
          height={40}
          sx={{ borderRadius: "8px" }}
        />
      ))}
    </Box>
  );
};

export default ActionButtonsSkeleton;
