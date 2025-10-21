import React, { useState } from "react";
import {
  Box,
  Grid,
  Switch,
  FormControlLabel,
  InputAdornment,
  Stack,
  Typography,
  RadioGroup,
  Radio
} from "@mui/material";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import InputTextMui from "@saleor/components/InputTextMui";
import CustomSelectNew from "@saleor/components/CustomSelect/CustomSelectNew";
import {
  countryOptions,
  stateOptions,
  cityOptions,
  initialServices
} from "./constants";

interface Service {
  name: string;
  sgst: string;
  cgst: string;
  igst: string;
}
interface FormData {
  country: string;
  state: string;
  city: string;
  services: Service[];
}

const DefaultTax = () => {
  const [formData, setFormData] = useState<FormData>({
    country: "",
    state: "",
    city: "",
    services: initialServices
  });

  const handleServiceChange = (idx, key, value) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.map((s, i) =>
        i === idx ? { ...s, [key]: value } : s
      )
    }));
  };

  return (
    <Box gap={2} sx={{ display: "flex", flexDirection: "column" }}>
      <Typography variant="h6" fontFamily="Poppins" mb={2}>
        Default Tax : Default tax on Invoice Amount for applicable Services
      </Typography>
      <Grid container spacing={2} mb={2}>
        <Grid item xs={12} md={6}>
          <CustomSelectNew
            label="Country"
            inputLabel="Select Country"
            labelProps={{
              color: "#323130",
              mb: "8px",
              fontSize: "14px"
            }}
            options={countryOptions}
            isRadio
            value={formData.country}
            handleChange={e =>
              setFormData(prev => ({ ...prev, country: e.target.value }))
            }
            fullWidth
            sx={{
              backgroundColor: "#E9E9E9",
              "& .MuiSelect-select": { color: "#000" }
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <CustomSelectNew
            label="State"
            inputLabel="Select State"
            labelProps={{
              color: "#323130",
              mb: "8px",
              fontSize: "14px"
            }}
            isRadio
            options={stateOptions}
            value={formData.state}
            handleChange={e =>
              setFormData(prev => ({ ...prev, state: e.target.value }))
            }
            fullWidth
            sx={{
              backgroundColor: "#E9E9E9",
              "& .MuiSelect-select": { color: "#000" }
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <CustomSelectNew
            label="City"
            inputLabel="Select City"
            labelProps={{
              color: "#323130",
              mb: "8px",
              fontSize: "14px"
            }}
            isRadio
            options={cityOptions}
            value={formData.city}
            handleChange={e =>
              setFormData(prev => ({ ...prev, city: e.target.value }))
            }
            fullWidth
            sx={{
              backgroundColor: "#E9E9E9",
              "& .MuiSelect-select": { color: "#000" }
            }}
          />
        </Grid>
      </Grid>
      {formData.services.map((service, idx) => (
        <Grid container spacing={2} alignItems="center" mb={1} key={idx}>
          <Grid item xs={12} md={6}>
            <InputTextMui
              label="Service"
              value={service.name}
              labelProps={{
                color: "#323130",
                mb: "8px",
                fontSize: "14px"
              }}
              onChange={e => handleServiceChange(idx, "name", e.target.value)}
              fullWidth
              sx={{
                backgroundColor: "#fff",
                "& .MuiInputBase-input.Mui-disabled": {
                  WebkitTextFillColor: "#000"
                }
              }}
              disabled
            />
          </Grid>
          {/* SGST */}
          <Grid item xs={4} md={2}>
            <Box display="flex" alignItems="center" gap={1}>
              <InputTextMui
                label="SGST"
                value={service.sgst}
                labelProps={{
                  color: "#323130",
                  mb: "8px",
                  fontSize: "14px"
                }}
                onChange={e => handleServiceChange(idx, "sgst", e.target.value)}
                fullWidth
                sx={{ backgroundColor: "#fff" }}
                endAdornment={
                  <InputAdornment position="end">
                    <Typography color={"black"}>%</Typography>
                  </InputAdornment>
                }
                valueType="number-positive-no-decimal"
              />
            </Box>
          </Grid>
          {/* CGST */}
          <Grid item xs={4} md={2}>
            <Box display="flex" alignItems="center" gap={1}>
              <InputTextMui
                label="CGST"
                value={service.cgst}
                labelProps={{
                  color: "#323130",
                  mb: "8px",
                  fontSize: "14px"
                }}
                onChange={e => handleServiceChange(idx, "cgst", e.target.value)}
                fullWidth
                sx={{ backgroundColor: "#fff" }}
                endAdornment={
                  <InputAdornment position="end">
                    <Typography color={"black"}>%</Typography>
                  </InputAdornment>
                }
                valueType="number-positive-no-decimal"
              />
            </Box>
          </Grid>
          {/* IGST */}
          <Grid item xs={4} md={2}>
            <Box display="flex" alignItems="center" gap={1}>
              <InputTextMui
                label="IGST"
                value={service.igst}
                labelProps={{
                  color: "#323130",
                  mb: "8px",
                  fontSize: "14px"
                }}
                onChange={e => handleServiceChange(idx, "igst", e.target.value)}
                fullWidth
                sx={{ backgroundColor: "#fff" }}
                endAdornment={
                  <InputAdornment position="end">
                    <Typography color={"black"}>%</Typography>
                  </InputAdornment>
                }
                valueType="number-positive-no-decimal"
              />
            </Box>
          </Grid>
        </Grid>
      ))}
      <Box display="flex" justifyContent="flex-end" mt={3}>
        <ButtonMui
          buttonType="primary"
          sx={{ borderRadius: 3, px: 4, py: 1.5, fontWeight: 600 }}
        >
          Update Tax Rate
        </ButtonMui>
      </Box>
    </Box>
  );
};
export default DefaultTax;
