import { Box, Divider, Grid, Skeleton, Stack } from "@mui/material";
import React from "react";

const OrderDetailsSummarySkeleton = () => {
  return (
    <Stack
      spacing={1}
      sx={{
        background: "#F6F6F6",
        borderRadius: "20px",
        width: "100%",
        height: "100%",
        p: 1.5
      }}
    >
      {/* Heading */}
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Skeleton variant="text" width={120} height={30} />
        <Skeleton variant="text" width={80} height={30} />
      </Box>

      <Divider sx={{ opacity: 0.6 }} />

      {/* User Details */}
      <Box sx={{ display: "flex", flexDirection: "column" }}>
        <Grid container justifyContent="space-between">
          <Grid item xs={5}>
            <Skeleton variant="text" width="70%" height={25} />
          </Grid>
          <Grid item xs={5} textAlign="end">
            <Skeleton variant="text" width="80%" height={20} />
            <Skeleton variant="text" width="60%" height={20} />
            <Skeleton variant="text" width="50%" height={18} />
          </Grid>
        </Grid>
      </Box>

      {/* Due Balance */}
      <Box>
        <Skeleton variant="text" width={100} height={25} />
        <Box
          sx={{
            background: "white",
            borderRadius: "10px",
            height: 150,
            mt: 1,
            p: 1
          }}
        >
          <Skeleton variant="rectangular" width="100%" height="100%" />
        </Box>
      </Box>

      {/* Extra Details */}
      <Stack spacing={1}>
        {/* Multiline TextField Skeleton */}
        <Skeleton
          variant="rectangular"
          height={60}
          sx={{
            borderRadius: "10px"
          }}
        />

        {/* Delivery Date InfoBox Skeleton */}
        <Box
          display="flex"
          alignItems="center"
          gap={1}
          sx={{
            background: "#fff",
            borderRadius: "10px",
            p: 1,
            height: 50
          }}
        >
          <Skeleton variant="circular" width={24} height={24} />
          <Box>
            <Skeleton variant="text" width={80} height={14} />
            <Skeleton variant="text" width={120} height={16} />
          </Box>
        </Box>

        {/* Time InfoBox Skeleton */}
        <Box
          display="flex"
          alignItems="center"
          gap={1}
          sx={{
            background: "#fff",
            borderRadius: "10px",
            p: 1,
            height: 50
          }}
        >
          <Skeleton variant="circular" width={24} height={24} />
          <Box>
            <Skeleton variant="text" width={80} height={14} />
            <Skeleton variant="text" width={120} height={16} />
          </Box>
        </Box>
      </Stack>
    </Stack>
  );
};

export default OrderDetailsSummarySkeleton;
