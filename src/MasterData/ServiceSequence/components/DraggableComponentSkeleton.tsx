import React from "react";
import { Box, Stack, Typography, Grid, Skeleton } from "@mui/material";

const DraggableComponentSkeleton = ({ rowLength = 4 }) => {
  // total skeleton items → 8
  const skeletonItems = Array.from({ length: 8 }, (_, i) => i);

  // Grid column width per item
  //   const gridCols = Math.round(12 / rowLength); // keep same logic

  return (
    <Box
      sx={{
        p: 1,
        backgroundColor: "#E9E9E9",
        border: "1px solid #D8D8D8",
        borderRadius: "10px"
      }}
    >
      <Stack spacing={1}>
        <Typography fontWeight={600}>
          <Skeleton width={120} height={24} />
        </Typography>
        <Box>
          <Grid container spacing={2}>
            {skeletonItems.map(i => (
              <Grid item xs={6} md={3} key={i}>
                <Box
                  sx={{
                    px: 3,
                    py: 1,
                    textAlign: "center",
                    border: "1px solid #D8D8D8",
                    borderRadius: "24px",
                    backgroundColor: "white"
                  }}
                >
                  <Skeleton variant="text" width="80%" height={24} />
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Stack>
    </Box>
  );
};

export default DraggableComponentSkeleton;
