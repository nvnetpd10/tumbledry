import React, { useState, useMemo } from "react";
import CustomDialogMui from "@saleor/components/CustomDialogMui/CustomDialogMui";
import InputTextMui from "@saleor/components/InputTextMui/InputTextMui";
import CustomSelectNew from "@saleor/components/CustomSelect/CustomSelectNew";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import { Grid, Typography, Box, Stack } from "@mui/material";
import { packageFilterInitialState } from "../../constants";

const PackageListingFilterModal = ({
  open,
  handleClose,
  serviceList,
  setFilter,
  setFiltersApplied
}) => {
  const [tempFilter, setTempFilter] = useState(packageFilterInitialState);

  const handleChange = (field: string, value: any) => {
    if (field === "validService") {
      setTempFilter(prev => ({
        ...prev,
        validService: value
      }));
    } else if (field.includes(".")) {
      const keys = field.split(".");
      setTempFilter(prev => {
        const newState = { ...prev };
        let obj: any = newState;
        for (let i = 0; i < keys.length - 1; i++) {
          obj[keys[i]] = { ...obj[keys[i]] };
          obj = obj[keys[i]];
        }
        obj[keys[keys.length - 1]] = Number(value);
        return newState;
      });
    } else {
      setTempFilter(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  const serviceListOptions = useMemo(() => {
    return [
      {
        key: "All Servies",
        value: "All Services"
      },
      ...(serviceList?.serviceUnits?.edges?.map(({ node }) => ({
        key: node?.name,
        value: node?.id,
        children:
          node?.subServices?.edges?.map(({ node: subNode }) => ({
            key: subNode?.name,
            value: subNode?.id,
            isSubService: true // Add this flag
          })) || []
      })) || [])
    ];
  }, [serviceList]);

  return (
    <CustomDialogMui
      open={open}
      handleClose={handleClose}
      title={
        <Typography variant="h6" fontWeight={600}>
          Filters
        </Typography>
      }
      sx={{
        fontFamily: '"Poppins", sans-serif',
        "& *": {
          fontFamily: '"Poppins", sans-serif !important'
        },
        "& .MuiDialog-paper": {
          borderRadius: "1.2rem",
          width: { xs: "95%", sm: "85%", md: "750px", lg: "850px" },
          maxWidth: "90vw"
        },
        "& .MuiDialogContent-root": {
          maxHeight: "fit-content",
          overflowY: "auto"
        }
      }}
    >
      <Grid container spacing={2}>
        {/* Package Name */}
        <Grid item xs={12} md={6}>
          <Typography
            style={{
              color: "black",
              fontSize: "14px",
              fontWeight: 400,
              marginBottom: "5px"
            }}
          >
            Package Name
          </Typography>
          <InputTextMui
            name="packageName"
            placeholder="Enter"
            fullWidth
            value={tempFilter.nameSearch}
            onChange={e => handleChange("nameSearch", e.target.value)}
            labelProps={{
              color: "#323130",
              mb: "8px"
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                height: 56,
                borderRadius: "8px",
                boxSizing: "border-box"
              }
            }}
            InputProps={{
              sx: {
                "& .MuiOutlinedInput-notchedOutline": {
                  border: "1px solid #D1D1D1"
                }
              }
            }}
          />
        </Grid>

        {/* Active vs Expired */}
        <Grid item xs={12} md={6}>
          <Typography
            style={{
              color: "black",
              fontSize: "14px",
              fontWeight: 400,
              marginBottom: "5px"
            }}
          >
            Active vs Expired
          </Typography>
          <CustomSelectNew
            fullWidth
            isRadio
            value={
              tempFilter.active === null
                ? "" // no selection
                : tempFilter.active === true
                ? "true"
                : "false"
            }
            handleChange={e => {
              const val = e.target.value;
              if (val === "true") {
                handleChange("active", true);
              } else if (val === "false") {
                handleChange("active", false);
              } else {
                handleChange("active", null);
              }
            }}
            options={[
              {
                key: "Active",
                value: "true"
              },
              { key: "Expired", value: "false" }
            ]}
          />
        </Grid>

        {/* Description */}
        <Grid item xs={12} md={6}>
          <Typography
            style={{
              color: "black",
              fontSize: "14px",
              fontWeight: 400,
              marginBottom: "5px"
            }}
          >
            Package Description
          </Typography>
          <InputTextMui
            name="packageDescription"
            placeholder="Enter"
            fullWidth
            value={tempFilter.descriptionSearch}
            onChange={e => handleChange("descriptionSearch", e.target.value)}
            labelProps={{
              color: "#323130",
              mb: "8px"
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                height: 56,
                borderRadius: "8px",
                boxSizing: "border-box"
              }
            }}
            InputProps={{
              sx: {
                "& .MuiOutlinedInput-notchedOutline": {
                  border: "1px solid #D1D1D1"
                }
              }
            }}
          />
        </Grid>

        {/* Discount */}
        <Grid item xs={12} md={6}>
          <Box>
            {/* Shared label above both inputs */}
            <Typography
              style={{
                color: "black",
                fontSize: "14px",
                fontWeight: 400,
                marginBottom: "5px"
              }}
            >
              Discount to be added
            </Typography>

            {/* Row of inputs; on xs they become column */}
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              alignItems="stretch"
            >
              {/* Min */}
              <InputTextMui
                name="discountMin"
                placeholder="Min"
                value={tempFilter.discount.gte}
                onChange={(e: any) => {
                  const value = e.target.value;
                  if (value === "" || /^\d+$/.test(value)) {
                    handleChange("discount.gte", value);
                  }
                }}
                sx={{
                  flex: 1, // equal width
                  "& .MuiOutlinedInput-root": {
                    height: 56,
                    borderRadius: "8px",
                    boxSizing: "border-box"
                  }
                }}
                InputProps={{
                  sx: {
                    "& .MuiOutlinedInput-notchedOutline": {
                      border: "1px solid #D1D1D1"
                    },
                    "& .MuiOutlinedInput-input": {
                      padding: "16px 14px"
                    }
                  }
                }}
              />

              {/* Max */}
              <InputTextMui
                name="discountMax"
                placeholder="Max"
                value={tempFilter.discount.lte}
                onChange={(e: any) => {
                  const value = e.target.value;
                  if (value === "" || /^\d+$/.test(value)) {
                    handleChange("discount.lte", value);
                  }
                }}
                sx={{
                  flex: 1, // equal width
                  "& .MuiOutlinedInput-root": {
                    height: 56,
                    borderRadius: "8px",
                    boxSizing: "border-box"
                  }
                }}
                InputProps={{
                  sx: {
                    "& .MuiOutlinedInput-notchedOutline": {
                      border: "1px solid #D1D1D1"
                    },
                    "& .MuiOutlinedInput-input": {
                      padding: "16px 14px"
                    }
                  }
                }}
              />
            </Stack>
          </Box>
        </Grid>

        {/* Services */}
        <Grid item xs={12} md={6}>
          <Typography
            style={{
              color: "black",
              fontSize: "14px",
              fontWeight: 400,
              marginBottom: "5px"
            }}
          >
            Services
          </Typography>
          <CustomSelectNew
            fullWidth
            isCheckbox
            multiSelect
            value={tempFilter.validService || []}
            handleChange={e => handleChange("validService", e.target.value)}
            options={serviceListOptions}
            sx={{
              "& .MuiMenuItem-root": {}
            }}
          />
        </Grid>

        {/* Customer Wallet */}
        <Grid item xs={12} md={6}>
          <Box>
            {/* Shared label above both inputs */}
            <Typography
              style={{
                color: "black",
                fontSize: "14px",
                fontWeight: 400,
                marginBottom: "5px"
              }}
            >
              Customer Wallet
            </Typography>

            {/* Row of inputs; on xs they become column */}
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              alignItems="stretch"
            >
              {/* Min */}
              <InputTextMui
                name="walletMin"
                placeholder="Min"
                value={tempFilter.walletAmount.gte}
                onChange={(e: any) => {
                  const value = e.target.value;
                  if (value === "" || /^\d+$/.test(value)) {
                    handleChange("walletAmount.gte", value);
                  }
                }}
                sx={{
                  flex: 1, // equal width
                  "& .MuiOutlinedInput-root": {
                    height: 56,
                    borderRadius: "8px",
                    boxSizing: "border-box"
                  }
                }}
                InputProps={{
                  sx: {
                    "& .MuiOutlinedInput-notchedOutline": {
                      border: "1px solid #D1D1D1"
                    },
                    "& .MuiOutlinedInput-input": {
                      padding: "16px 14px"
                    }
                  }
                }}
              />

              {/* Max */}
              <InputTextMui
                name="walletMax"
                placeholder="Max"
                value={tempFilter.walletAmount.lte}
                onChange={(e: any) => {
                  const value = e.target.value;
                  if (value === "" || /^\d+$/.test(value)) {
                    handleChange("walletAmount.lte", value);
                  }
                }}
                sx={{
                  flex: 1, // equal width
                  "& .MuiOutlinedInput-root": {
                    height: 56,
                    borderRadius: "8px",
                    boxSizing: "border-box"
                  }
                }}
                InputProps={{
                  sx: {
                    "& .MuiOutlinedInput-notchedOutline": {
                      border: "1px solid #D1D1D1"
                    },
                    "& .MuiOutlinedInput-input": {
                      padding: "16px 14px"
                    }
                  }
                }}
              />
            </Stack>
          </Box>
        </Grid>

        {/* Buttons */}
        <Grid item xs={12}>
          <Box display="flex" justifyContent="space-between" mt={2}>
            <ButtonMui
              variant="outlined"
              buttonType="secondary"
              sx={{
                flex: 1,
                mr: 1,
                borderRadius: "12px",
                height: "48px",
                background: "white"
              }}
              onClick={() => {
                setTempFilter(packageFilterInitialState);
                setFilter(packageFilterInitialState);
                setFiltersApplied(false);
                handleClose();
              }}
            >
              Clear
            </ButtonMui>
            <ButtonMui
              buttonType="primary"
              sx={{ flex: 1, ml: 1, borderRadius: "12px", height: "48px" }}
              onClick={() => {
                setFilter(tempFilter);
                setFiltersApplied(true);
                handleClose();
              }}
            >
              Apply
            </ButtonMui>
          </Box>
        </Grid>
      </Grid>
    </CustomDialogMui>
  );
};

export default PackageListingFilterModal;
