import { Skeleton, Stack } from "@mui/material";
import React from "react";

interface CardSkeletonProps {
  width?: string | number;
  height?: string | number;
  count?: number;
  direction?: "row" | "column";
  spacing?: number;
}

const CardSkeleton: React.FC<CardSkeletonProps> = ({
  width = 300,
  height = 200,
  count = 3,
  direction = "row",
  spacing = 2,
  ...props
}) => (
  <Stack
    direction={direction}
    spacing={spacing}
    sx={{ marginBottom: "12px" }}
    {...props}
  >
    {Array.from({ length: count }).map((_, idx) => (
      <Skeleton
        key={idx}
        variant="rectangular"
        width={width}
        height={height}
        animation="wave"
        sx={{ borderRadius: "0.5rem" }}
      />
    ))}
  </Stack>
);

export default CardSkeleton;
