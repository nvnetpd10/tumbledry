import React from "react";
import { Stack } from "@mui/material";
import Skeleton from "@mui/material/Skeleton";

const AppLayoutSkeleton = () => {
  return (
    <Stack
      sx={{ width: "15rem", marginTop: "2rem" }}
      alignItems={"center"}
      spacing={1}
    >
      <Skeleton variant="text" sx={{ fontSize: "2rem", width: "90%" }} />
      <Skeleton variant="text" sx={{ fontSize: "2rem", width: "90%" }} />
      <Skeleton variant="text" sx={{ fontSize: "2rem", width: "90%" }} />
      <Skeleton variant="text" sx={{ fontSize: "2rem", width: "90%" }} />
      <Skeleton variant="text" sx={{ fontSize: "2rem", width: "90%" }} />
      <Skeleton variant="text" sx={{ fontSize: "2rem", width: "90%" }} />
      <Skeleton variant="text" sx={{ fontSize: "2rem", width: "90%" }} />
      <Skeleton variant="text" sx={{ fontSize: "2rem", width: "90%" }} />
      <Skeleton variant="text" sx={{ fontSize: "2rem", width: "90%" }} />
      <Skeleton variant="text" sx={{ fontSize: "2rem", width: "90%" }} />
      <Skeleton variant="text" sx={{ fontSize: "2rem", width: "90%" }} />
    </Stack>
  );
};

export default AppLayoutSkeleton;
