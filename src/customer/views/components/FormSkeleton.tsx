import { Box, Grid, Skeleton } from "@mui/material";
import React from "react";

const FormSkeleton = () => (
  <Grid container spacing={2}>
    {/* Row 1 */}
    <Grid item xs={12} sm={6}>
      <Box display={"flex"}>
        <Box sx={{ mr: 1, minWidth: 120 }}>
          <Skeleton variant="rectangular" width={120} height={40} />
        </Box>
        <Box sx={{ width: "100%" }}>
          <Skeleton variant="rectangular" height={40} />
        </Box>
      </Box>
    </Grid>
    <Grid item xs={12} sm={6}>
      <Skeleton variant="rectangular" height={40} />
    </Grid>

    {/* Row 2 */}
    <Grid item xs={12} sm={6}>
      <Skeleton variant="rectangular" height={40} />
    </Grid>
    <Grid item xs={12} sm={6}>
      <Skeleton variant="rectangular" height={40} />
    </Grid>

    {/* Row 3 */}
    <Grid item xs={12} sm={6}>
      <Skeleton variant="rectangular" height={40} />
    </Grid>
    <Grid item xs={12} sm={6}>
      <Skeleton variant="rectangular" height={40} />
    </Grid>

    {/* Row 4 */}
    <Grid item xs={12} sm={6}>
      <Skeleton variant="rectangular" height={40} />
    </Grid>
    <Grid item xs={12} sm={6}>
      <Skeleton variant="rectangular" height={40} />
    </Grid>

    {/* Row 5 */}
    <Grid item xs={12} sm={6}>
      <Skeleton variant="rectangular" height={40} />
    </Grid>

    {/* Submit Button */}
    <Grid item xs={12} sx={{ display: "flex", justifyContent: "flex-end" }}>
      <Skeleton variant="rectangular" width={123} height={40} />
    </Grid>
  </Grid>
);

export default FormSkeleton;
