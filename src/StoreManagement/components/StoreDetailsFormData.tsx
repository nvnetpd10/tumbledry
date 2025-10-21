import React, { useState } from "react";
import { Box, Grid, Typography, Button, Stack } from "@mui/material";
import InputTextMui from "@saleor/components/InputTextMui";
import CustomSelectNew from "@saleor/components/CustomSelect/CustomSelectNew";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import { isUserAdmin } from "@saleor/misc";
import useUser from "@saleor/hooks/useUser.ts";
import ToggleTabs from "@saleor/components/ToggleTabs/ToggleTabs";
import { Plus } from "@phosphor-icons/react";
const StoreDetailsForm = ({
  form,
  setForm,
  handleNestedChange,
  handleChange
}) => {
  const { user } = useUser();
  const isAdmin = isUserAdmin(user);

  const commonInputStyle = {
    sx: {
      color: "#000"
    }
  };

  return (
    <Box gap={2} sx={{ display: "flex", flexDirection: "column" }}>
      <Typography fontFamily="Poppins" variant="h6" fontSize={16}>
        Store Details
      </Typography>

      {/* Store Type & Type */}
      <Grid container spacing={2} mb={1}>
        {/* Type of Store */}
        <Grid item xs={6} sm={6} md={6}>
          <Typography fontFamily="Poppins" color="#323130" mb={1}>
            Business Model
          </Typography>

          <ToggleTabs
            options={["COCO", "FOFO"]}
            value={form.storeType}
            onChange={val => handleChange("storeType", val)}
            optionSx={{
              height: "55px",
              width: "55px",
              borderRadius: "8.58px"
            }}
          />
        </Grid>

        {/* Type */}
        <Grid item xs={6} sm={6} md={6}>
          <Typography fontFamily="Poppins" color="#323130" mb={1}>
            Type
          </Typography>
          <ToggleTabs
            options={["New", "Resale"]}
            value={form.type}
            onChange={val => handleChange("type", val)}
            optionSx={{
              height: "55px",
              width: "55px",
              borderRadius: "8.58px"
            }}
          />
        </Grid>
      </Grid>

      {/* Tier Category & Store Type Dropdown */}
      <Grid container spacing={2} mb={1}>
        {/* Tier Category */}
        <Grid item xs={12} md={6}>
          <Typography fontFamily="Poppins" color="#323130" mb={1}>
            Tier Category
          </Typography>

          <ToggleTabs
            options={["T1", "T2", "T3", "T4", "T5"]}
            value={form.tierCategory}
            onChange={val => handleChange("tierCategory", val)}
            optionSx={{
              height: "55px",
              width: "55px",
              borderRadius: "8.58px"
            }}
          />
        </Grid>

        {/* Store Type */}
        <Grid item xs={12} md={6}>
          <Typography fontFamily="Poppins" color="#323130" mb={1}>
            Store Category
          </Typography>
          <CustomSelectNew
            isRadio
            value={form.storeTypeDropdown}
            options={[
              {
                key: "Collection Centre New Territory",
                value: "Collection Centre New Territory"
              }
            ]}
            sx={{
              borderRadius: "8px",
              minWidth: "100%",
              height: "55px"
            }}
            fullWidth
          />
        </Grid>
      </Grid>

      {/* Tally Code, CRM Code, CRM Name */}
      <Grid container spacing={2} mb={1}>
        <Grid item xs={4}>
          <InputTextMui
            placeholder="--"
            label="Store Tally Code"
            value={form.tallyCode}
            backendValue={"1168"}
            disabled
            labelProps={{
              color: "#323130",
              mb: "8px"
            }}
            onChange={e => handleChange("tallyCode", e.target.value)}
            fullWidth
            isRequired
            sx={{ backgroundColor: "#E9E9E9", color: "#000" }}
          />
        </Grid>
        <Grid item xs={4}>
          <InputTextMui
            placeholder="--"
            label="Store CRM Code"
            disabled
            value={form.crmCode}
            labelProps={{
              color: "#323130",
              mb: "8px"
            }}
            onChange={e => handleChange("crmCode", e.target.value)}
            fullWidth
            sx={{ backgroundColor: "#E9E9E9", color: "#000" }}
          />
        </Grid>
        <Grid item xs={4}>
          <InputTextMui
            placeholder="--"
            label="Store CRM Name"
            value={form.crmName}
            backendValue={"XYZ (FOFO)"}
            labelProps={{
              color: "#323130",
              mb: "8px"
            }}
            onChange={e => handleChange("crmName", e.target.value)}
            fullWidth
            {...commonInputStyle}
          />
        </Grid>
      </Grid>

      {/* Call Center & Store Contact No. */}
      <Grid container spacing={2} mb={1}>
        <Grid item xs={6}>
          <InputTextMui
            placeholder="--"
            label="Call Center Number"
            value={form.callCenterNo}
            labelProps={{
              color: "#323130",
              mb: "8px"
            }}
            onChange={e => handleChange("callCenterNo", e.target.value)}
            fullWidth
          />
        </Grid>
        <Grid item xs={6}>
          <InputTextMui
            placeholder="--"
            label="Store Contact No./Store Front End No."
            value={form.storeContactNo}
            labelProps={{
              color: "#323130",
              mb: "8px"
            }}
            onChange={e => handleChange("storeContactNo", e.target.value)}
            fullWidth
          />
        </Grid>
      </Grid>

      {/* Paytm MID & GMB URL */}
      <Grid container spacing={2} mb={1}>
        <Grid item xs={6}>
          <InputTextMui
            placeholder="--"
            label="Paytm MID"
            value={form.paytmMID}
            labelProps={{
              color: "#323130",
              mb: "8px"
            }}
            onChange={e => handleChange("paytmMID", e.target.value)}
            fullWidth
          />
        </Grid>
        <Grid item xs={6}>
          <InputTextMui
            placeholder="--"
            label="GMB URL"
            value={form.gmbURL}
            labelProps={{
              color: "#323130",
              mb: "8px"
            }}
            onChange={e => handleChange("gmbURL", e.target.value)}
            fullWidth
          />
        </Grid>
      </Grid>

      {/* Helper to render grouped people sections */}
      {[
        { label: "Store Manager", key: "manager" },
        { label: "Revenue TSM", key: "tsm" },
        { label: "Revenue ZSM", key: "zsm" },
        { label: "Network TSM", key: "ntsm" },
        { label: "Project TSM PMFF", key: "pmff" },
        { label: "PMCC", key: "pmcc" },
        { label: "Runner", key: "runner1" },
        { label: "Runner 2", key: "runner2" },
        { label: "Runner 3", key: "runner3" }
      ].map(section => (
        <Box key={section.key} mb={1}>
          <Grid container spacing={2}>
            <Grid item xs={4}>
              <InputTextMui
                placeholder="--"
                label={`${section.label} Name`}
                labelProps={{
                  color: "#323130",
                  mb: "8px"
                }}
                value={form[section.key].name}
                onChange={e =>
                  handleNestedChange(section.key, "name", e.target.value)
                }
                fullWidth
              />
            </Grid>
            <Grid item xs={4}>
              <InputTextMui
                placeholder="--"
                label={`${section.label} Email`}
                labelProps={{
                  color: "#323130",
                  mb: "8px"
                }}
                value={form[section.key].email}
                onChange={e =>
                  handleNestedChange(section.key, "email", e.target.value)
                }
                fullWidth
              />
            </Grid>
            <Grid item xs={4}>
              <InputTextMui
                placeholder="--"
                label={`${section.label} Mobile Number`}
                labelProps={{
                  color: "#323130",
                  mb: "8px"
                }}
                value={form[section.key].mobile}
                onChange={e =>
                  handleNestedChange(section.key, "mobile", e.target.value)
                }
                fullWidth
              />
            </Grid>
          </Grid>
        </Box>
      ))}
      {/* Below Option Might be added later */}

      {/* <Box mt={4} display="flex" gap={1}>
        {isAdmin ? (
          <>
            <Button
              variant="contained"
              startIcon={<Plus size={20} color="#E77A50" weight="bold" />}
              sx={{
                minWidth: "5rem",
                borderRadius: "12px",
                height: "52px",
                backgroundColor: "rgba(231,122,80,0.1)",
                border: "1px solid rgba(231,122,80,1)",
                color: "#E77A50",
                textTransform: "none",
                display: "flex",
                alignItems: "center",
                fontWeight: 600,
                fontFamily: "poppins",
                justifyContent: "center",
                gap: 1,
                "&:hover": {
                  backgroundColor: "rgba(231,122,80,0.15)"
                }
              }}
            >
              Add Store Manager
            </Button>

            <ButtonMui
              buttonType="primary"
              sx={{ minWidth: "5rem", borderRadius: "12px", height: "52px" }}
            >
              Download Sample
            </ButtonMui>
          </>
        ) : (
          <>
            <ButtonMui
              buttonType="primary"
              sx={{ minWidth: "5rem", borderRadius: "12px", height: "52px" }}
            >
              Add Store Manager
            </ButtonMui>
          </>
        )}
      </Box> */}
    </Box>
  );
};

export default StoreDetailsForm;
