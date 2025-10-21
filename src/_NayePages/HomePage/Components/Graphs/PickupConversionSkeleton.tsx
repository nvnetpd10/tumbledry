import React from "react";
import {
  Card,
  CardContent,
  Grid,
  Box,
  Typography,
  Skeleton
} from "@mui/material";

const PickupConversionSkeleton: React.FC = () => {
  return (
    <Grid item xs={12} sx={{ height: "100%" }}>
      <Card
        elevation={3}
        sx={{
          borderRadius: 3,
          padding: "0rem !important",
          height: "100%",
          boxShadow: "none !important"
        }}
      >
        <CardContent sx={{ padding: "0.5rem !important", height: "full" }}>
          {/* Header Skeleton */}
          <Box
            display="flex"
            alignItems="center"
            gap={1}
            sx={{ paddingLeft: "2px" }}
          >
            <Skeleton variant="text" width={140} height={24} />
            <Skeleton variant="circular" width={24} height={24} />
            <Skeleton variant="text" width={60} height={18} />
          </Box>

          <Grid container spacing={1} mt={"8px"}>
            {[0, 1].map(index => (
              <Grid item xs={6} key={index}>
                <Card
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    borderRadius: "12px",
                    boxShadow: "none !important",
                    height: "11rem",
                    width: "9.7rem"
                  }}
                >
                  <CardContent
                    sx={{ padding: "0.5rem !important", width: "100%" }}
                  >
                    <Box
                      display="flex"
                      justifyContent="space-around"
                      width="100%"
                    >
                      <Box
                        display="flex"
                        flexDirection="column"
                        gap={"1rem"}
                        alignItems="center"
                      >
                        <Skeleton variant="text" width={60} height={16} />
                        <Skeleton variant="text" width={70} height={16} />
                        <Skeleton variant="text" width={40} height={14} />
                      </Box>
                      <Skeleton variant="circular" width={80} height={80} />
                    </Box>
                  </CardContent>
                </Card>
                {/* Medal skeleton */}
                <Box
                  display="flex"
                  alignItems="center"
                  gap={1}
                  sx={{
                    borderRadius: "1rem",
                    paddingX: "0.5rem",
                    paddingY: "0.3rem",
                    marginTop: "0.4rem",
                    marginBottom: "0.5rem",
                    width: "fit-content"
                  }}
                >
                  <Skeleton variant="circular" width={20} height={20} />
                  <Skeleton variant="text" width={40} height={16} />
                </Box>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>
    </Grid>
  );
};

export default PickupConversionSkeleton;
