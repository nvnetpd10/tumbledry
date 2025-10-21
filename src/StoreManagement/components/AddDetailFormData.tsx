import React, { useState } from "react";
import { Grid, Typography, Box } from "@mui/material";
import InputTextMui from "@saleor/components/InputTextMui";
import CustomSelectNew from "@saleor/components/CustomSelect/CustomSelectNew";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";

const AddDetailFormData = ({ machineTypeOptions }) => {
  const [selectedMachineType, setSelectedMachineType] = useState("");
  const commonInputStyle = {
    sx: {
      backgroundColor: "#E9E9E9",
      color: "#000"
    },

    labelProps: {
      color: "#323130",
      mb: "8px"
    }
  };
  return (
    <Box>
      <Typography
        variant="h6"
        fontSize={16}
        sx={{ mb: 2, fontFamily: "poppins", color: "#000000" }}
      >
        Add Details (up to 50)
      </Typography>

      <Box sx={{ mb: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <InputTextMui
              label="Field Name"
              placeholder="--"
              fullWidth
              labelProps={{
                color: "#323130",
                mb: "8px"
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <InputTextMui
              label="Field Value"
              placeholder="--"
              fullWidth
              labelProps={{
                color: "#323130",
                mb: "8px"
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <InputTextMui
              label="Supplier Name"
              placeholder="--"
              fullWidth
              {...commonInputStyle}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <InputTextMui
              label="Machine Type"
              placeholder="--"
              fullWidth
              {...commonInputStyle}
            />
          </Grid>
          <Grid container spacing={2} mt={1} px={2} pr={0}>
            {/* Left Half - Brand Name and Model Number */}
            <Grid item xs={12} sm={6}>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <InputTextMui
                    label="Brand Name"
                    placeholder="--"
                    fullWidth
                    {...commonInputStyle}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <InputTextMui
                    label="Model Number"
                    placeholder="--"
                    fullWidth
                    {...commonInputStyle}
                  />
                </Grid>
              </Grid>
            </Grid>

            {/* Right Half - Royalty */}
            <Grid item xs={12} sm={6}>
              <InputTextMui
                label="Royalty"
                placeholder="--"
                fullWidth
                {...commonInputStyle}
              />
            </Grid>
          </Grid>
        </Grid>
      </Box>
      <Box mt={2} display={"flex"} justifyContent="flex-end" gap={1}>
        <ButtonMui
          buttonType="secondary"
          sx={{
            minWidth: "3rem",
            borderRadius: "12px",
            height: "52px",
            width: "80px",
            background: "#fff",
            border: "1px solid black",
            color: "black",
            fontWeight: 600
          }}
        >
          Reset
        </ButtonMui>
        <ButtonMui
          buttonType="primary"
          sx={{ width: "80px", borderRadius: "12px", fontWeight: 600 }}
        >
          Save
        </ButtonMui>
      </Box>
    </Box>
  );
};

export default AddDetailFormData;
