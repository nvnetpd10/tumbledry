import React, { FC } from "react";
import AddGarments from "./AddGarments";
import { Stack, Typography } from "@mui/material";

const AddNewGarment = () => {
  return (
    <Stack
      sx={{
        borderRadius: "1.4rem",
        paddingTop: "1rem",
        backgroundColor: "#fff" 
      }}
      spacing={2}
    >
      <AddGarments />
    </Stack>
  );
};

export default AddNewGarment;
