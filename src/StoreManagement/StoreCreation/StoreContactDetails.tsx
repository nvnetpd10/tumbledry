import React, { useState } from "react";
import {
  Box,
  Grid,
  Typography,
  IconButton,
  Button,
  Stack
} from "@mui/material";
import InputTextMui from "@saleor/components/InputTextMui";
import CustomSelectNew from "@saleor/components/CustomSelect/CustomSelectNew";
import { UploadSimple, X } from "@phosphor-icons/react";
import StoreDetailsFormData from "../components/StoreDetailsFormData";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import { Plus } from "@phosphor-icons/react";

const StoreContactDetails = () => {
  // Change the below during api integration
  const initialFormState = {
    partnerName: "Raza Ali",
    mobileNumber: "9876543210",
    email: "raza@example.com",
    storeAddress: "Laxmi Nagar",
    storeCity: "New Delhi",
    storeState: "Delhi",
    pincode: "Delhi",
    partnerAddress: "Laxmi nagar",
    partnerAddressProof: "address_proof.pdf",
    partnerCity: "",
    partnerState: "",
    partnerPincode: "",

    // Store
    storeType: "COCO",
    type: "New",
    tierCategory: "",
    storeTypeDropdown: "Collection Centre New Territory",
    tallyCode: "1168",
    crmCode: "T12",
    crmName: "XYZ (FOFO)",
    callCenterNo: "9984663789",
    storeContactNo: "",
    paytmMID: "",
    gmbURL: "www.tumbledry.in",
    city: "",
    state: "",

    // People
    manager: {
      name: "",
      email: "",
      mobile: ""
    },
    tsm: { name: "", email: "", mobile: "" },
    zsm: { name: "", email: "", mobile: "" },
    ntsm: { name: "", email: "", mobile: "" },
    pmff: { name: "", email: "", mobile: "" },
    pmcc: { name: "", email: "", mobile: "" },
    runner1: {
      name: "",
      email: "",
      mobile: ""
    },
    runner2: {
      name: "",
      email: "",
      mobile: ""
    },
    runner3: {
      name: "",
      email: "",
      mobile: ""
    }
  };
  const [form, setForm] = useState(initialFormState);
  const partnerCityOptions = [
    { key: "Mumbai", value: "Mumbai" },
    { key: "Delhi", value: "Delhi" }
  ];
  const partnerStateOptions = [
    { key: "Maharashtra", value: "Maharashtra" },
    { key: "Delhi", value: "Delhi" }
  ];

  const handleChange = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const handleNestedChange = (section, field, value) => {
    setForm(prev => ({
      ...prev,
      [section]: { ...prev[section], [field]: value }
    }));
  };

  const handleImageUpload = (e, key) => {
    const file = e.target.files[0];
    if (file) {
      handleChange(key, file.name);
    }
  };

  const handleRemoveImage = key => {
    handleChange(key, "");
  };

  return (
    <>
      <Box gap={2} sx={{ display: "flex", flexDirection: "column" }}>
        <Typography
          variant="h6"
          fontFamily="Poppins"
          fontSize={16}
          fontWeight={500}
        >
          Store Contact Details
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <InputTextMui
              label="Partner Name"
              fullWidth
              isRequired
              labelProps={{
                color: "#000000",
                mb: "8px"
              }}
              value={form.partnerName}
              backendValue={"Raza Ali"}
              onChange={e => handleChange("partnerName", e.target.value)}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <InputTextMui
              label="Mobile Number"
              fullWidth
              number-positive
              isRequired
              labelProps={{
                color: "#000000",
                mb: "8px"
              }}
              value={form.mobileNumber}
              backendValue={"9876543210"}
              onChange={e => handleChange("mobileNumber", e.target.value)}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <InputTextMui
              label="Email ID"
              fullWidth
              labelProps={{
                color: "#000000",
                mb: "8px"
              }}
              value={form.email}
              backendValue={"raza@example.com"}
              onChange={e => handleChange("email", e.target.value)}
            />
          </Grid>
          <Grid item xs={12} md={12}>
            <InputTextMui
              label="Store Address"
              fullWidth
              isRequired
              labelProps={{
                color: "#000000",
                mb: "8px"
              }}
              value={form.storeAddress}
              backendValue={"Laxmi Nagar"}
              onChange={e => handleChange("storeAddress", e.target.value)}
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <InputTextMui
              label="Store City"
              fullWidth
              isRequired
              labelProps={{
                color: "#000000",
                mb: "8px"
              }}
              value={form.storeCity}
              backendValue={"New Delhi"}
              onChange={e => handleChange("storeCity", e.target.value)}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <InputTextMui
              label="Store State"
              fullWidth
              isRequired
              labelProps={{
                color: "#000000",
                mb: "8px"
              }}
              value={form.storeState}
              backendValue={"Delhi"}
              onChange={e => handleChange("storeState", e.target.value)}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <InputTextMui
              label="Pin Code"
              fullWidth
              isRequired
              labelProps={{
                color: "#000000",
                mb: "8px"
              }}
              value={form.pincode}
              backendValue={"Delhi"}
              onChange={e => handleChange("pincode", e.target.value)}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <InputTextMui
              label="Partner Address"
              fullWidth
              labelProps={{
                color: "#000000",
                mb: "8px"
              }}
              value={form.partnerAddress}
              backendValue={"Laxmi nagar"}
              onChange={e => handleChange("partnerAddress", e.target.value)}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography mb={1} sx={{ fontFamily: "poppins", color: "#000000" }}>
              Partner Address Proof
            </Typography>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: form.partnerAddressProof
                  ? "space-between"
                  : "end",
                height: "49px",
                py: "1px",
                px: 1,
                gap: 1,
                width: "100%",
                border: "1px solid #E77A50",
                borderRadius: "7.5px"
              }}
            >
              {form.partnerAddressProof ? (
                <>
                  <Typography
                    sx={{
                      fontSize: "16px",
                      color: "#000000",
                      fontWeight: 400,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                      maxWidth: "70%",
                      ml: "1rem",
                      fontFamily: "poppins"
                    }}
                  >
                    {form.partnerAddressProof}
                  </Typography>
                  <IconButton
                    component="label"
                    sx={{
                      color: "#E77A50",
                      textTransform: "none",
                      height: "36px",
                      borderRadius: "8px",
                      fontSize: "16px",
                      fontWeight: 600,
                      minWidth: "85px",
                      px: 2,
                      boxShadow: "none"
                    }}
                  >
                    UPLOAD
                    <input
                      hidden
                      accept="image/*"
                      type="file"
                      onChange={e =>
                        handleImageUpload(e, "partnerAddressProof")
                      }
                    />
                  </IconButton>
                </>
              ) : (
                <Button
                  component="label"
                  sx={{
                    color: "#E77A50",
                    textTransform: "none",
                    height: "36px",
                    borderRadius: "8px",
                    fontWeight: 600,
                    minWidth: "85px",
                    px: 2,
                    boxShadow: "none"
                  }}
                >
                  UPLOAD
                  <input
                    hidden
                    accept="image/*"
                    type="file"
                    onChange={e => handleImageUpload(e, "partnerAddressProof")}
                  />
                </Button>
              )}
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Typography mb={0.8} sx={{ fontWeight: 500 }} fontFamily="Poppins">
              Partner City
            </Typography>
            <CustomSelectNew
              fullWidth
              placeholder={"--"}
              isRadio
              options={partnerCityOptions}
              value={form.partnerCity}
              handleChange={e => handleChange("partnerCity", e.target.value)}
              sx={{
                borderRadius: "8px"
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <Typography mb={0.8} sx={{ fontWeight: 500 }} fontFamily="Poppins">
              Partner State
            </Typography>
            <CustomSelectNew
              fullWidth
              isRadio
              placeholder={"--"}
              options={partnerStateOptions}
              value={form.partnerState}
              handleChange={e => handleChange("partnerState", e.target.value)}
              sx={{
                borderRadius: "8px"
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <InputTextMui
              label="Partner Pin Code"
              fullWidth
              placeholder={"--"}
              labelProps={{
                color: "#000000",
                mb: "8px"
              }}
              value={form.partnerPincode}
              onChange={e => handleChange("partnerPincode", e.target.value)}
              sx={{
                borderRadius: "8px"
              }}
            />
          </Grid>
        </Grid>
        <StoreDetailsFormData
          form={form}
          setForm={setForm}
          handleChange={handleChange}
          handleNestedChange={handleNestedChange}
        />
        <Box mt={2} display={"flex"} justifyContent="Space-between" gap={1}>
          <Stack direction={"row"} gap={1}>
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
                boxShadow: "none",
                gap: 1,
                "&:hover": {
                  backgroundColor: "rgba(231,122,80,0.15)",
                  boxShadow: "none"
                }
              }}
            >
              Add Store Manager
            </Button>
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
                boxShadow: "none",
                gap: 1,
                "&:hover": {
                  backgroundColor: "rgba(231,122,80,0.15)",
                  boxShadow: "none"
                }
              }}
            >
              Add Runner
            </Button>
          </Stack>
          <ButtonMui
            buttonType="primary"
            sx={{
              minWidth: "4rem",
              borderRadius: "12px",
              fontFamily: "poppins",
              height: "52px",
              paddingX: "1.5rem"
            }}
          >
            Save
          </ButtonMui>
        </Box>
      </Box>
    </>
  );
};

export default StoreContactDetails;
