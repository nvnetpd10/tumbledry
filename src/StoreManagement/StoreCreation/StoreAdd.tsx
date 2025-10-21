import {
  Box,
  Grid,
  InputLabel,
  Typography,
  Stack,
  InputAdornment,
  Button
} from "@mui/material";
import InputTextMui from "@saleor/components/InputTextMui";
import ButtonMui from "@saleor/components/ButtonMui";
import CustomLoader from "@saleor/components/CustomLoader/CustomLoader";
import React, { useState } from "react";
import CustomDialogMui from "@saleor/components/CustomDialogMui/CustomDialogMui";
import useFormValidate from "@saleor/hooks/useFormValidate";
import StoreCreatedOrangeTick from "@saleor/_assets/svgIcons/StoreCreatedOrangeTick";
import DialogMui from "@saleor/components/DialogMui/DialogMui";
import useNavigator from "@saleor/hooks/useNavigator";
import StoreCreationActions from "./components/StoreCreationActions";
import CustomSelect from "@saleor/components/CustomSelect/CustomSelect";
import { City, Country, State } from "country-state-city";

interface FormData {
  phone_prefix: string;
  partner_name: string;
  mobile: string;
  email: string | null;
  storeCity: string | null;
  storeState: string | null;
  partnerAddress: string | null;
  partnerAddressProof: string | null;
  partnerCity: string | null;
  partnerState: string | null;
  partnerPinCode: string | null;
  storeTallyCode: string | null;
  storeCRMCode: string | null;
  storeCRMName: string | null;
}

function StoreAdd() {
  const [isFormSubmitting, setIsFormSubmitting] = useState<boolean>(false);
  const [formData, setFormData] = useState<FormData>({
    phone_prefix: "+91",
    partnerName: "",
    mobileNumber: "",
    email: "",
    storeCity: "",
    storeState: "",
    partnerAddress: "",
    partnerAddressProof: "",
    partnerCity: "",
    partnerState: "",
    partnerPinCode: "",
    storeTallyCode: "",
    storeCRMCode: "",
    storeCRMName: ""
  });

  const [openDialog, setOpenDialog] = React.useState({
    enable: false,
    dialog: "confirmation",
    submit: () => {},
    closeDialog: () => {},
    paperProps: { borderRadius: "20px", width: "30rem", height: "25rem" },
    props: {}
  });
  const [stateList, setStateList] = useState([]);
  const [cityList, setCityList] = useState([]);
  const [partnerCityList, setPartnerCityList] = useState([]);

  const allCountryList = Country.getAllCountries();

  const getCountryByPhonePrefix = React.useCallback(
    () =>
      allCountryList.find(
        country =>
          country.phonecode.replace("+", "") ===
          formData.phone_prefix?.replace("+", "")
      ),
    [formData.phone_prefix]
  );

  React.useEffect(() => {
    const country = getCountryByPhonePrefix();
    if (country) {
      const states = State.getStatesOfCountry(country.isoCode).map(
        state => state.name
      );
      setStateList(states);
    }
  }, [formData.phone_prefix]);

  React.useEffect(() => {
    const country = getCountryByPhonePrefix();
    if (country) {
      const state = State.getStatesOfCountry(country.isoCode).find(
        state => state.name === formData.storeState
      );

      const partnerState = State.getStatesOfCountry(country.isoCode).find(
        state => state.name === formData.partnerState
      );
      if (state) {
        const cities =
          City.getCitiesOfState(country.isoCode, state.isoCode)?.map(
            city => city.name
          ) || [];
        setCityList(cities);
      }
      if (partnerState) {
        const cities =
          City.getCitiesOfState(country.isoCode, partnerState.isoCode)?.map(
            city => city.name
          ) || [];
        setPartnerCityList(cities);
      }
    }
  }, [formData.storeState, formData.partnerState]);

  const { errors, validate, validateCustomField } = useFormValidate(formData, [
    {
      key: "partner_name",
      title: "Partner Name"
    },
    { key: "mobile", title: "Mobile Number", validation: { type: "phone" } },
    {
      key: "email",
      title: "Email",
      validation: { type: "email", required: false }
    },
    {
      key: "storeCity",
      title: "Store City"
    },
    {
      key: "storeState",
      title: "Store State"
    },
    {
      key: "partnerAddress",
      title: "Partner Address",
      validation: { required: false }
    },
    {
      key: "partnerAddressProof",
      title: "Partner Address Proof",
      validation: {
        type: "file",
        required: false
      }
    },
    {
      key: "partnerCity",
      title: "Partner City",
      validation: {
        required: false
      }
    },
    {
      key: "partnerState",
      title: "Partner State",
      validation: {
        required: false
      }
    },
    {
      key: "partnerPinCode",
      title: "Partner Pin Code",
      validation: {
        required: false
      }
    },
    {
      key: "storeTallyCode",
      title: "Store Tally Code"
    },
    {
      key: "storeCRMCode",
      title: "Store CRM Code",
      validation: { required: false }
    },
    {
      key: "storeCRMName",
      title: "Store CRM Name",
      validation: { required: false }
    }
  ]);

  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      return;
    } else {
      setOpenDialog({
        ...openDialog,
        enable: true,
        dialog: "confirmation",
        submit: () => {
          // refetch();
          handleClose();
        },
        closeDialog: handleClose,
        props: {}
      });
    }
  };

  const handleClose = () => {
    setOpenDialog({
      ...openDialog,
      enable: false,
      dialog: "",
      submit: () => {},
      closeDialog: () => {},
      props: {}
    });
  };

  return (
    <>
      <Box>
        <Typography
          fontFamily={"poppins"}
          fontSize={16}
          fontWeight={500}
          sx={{ marginTop: "1rem" }}
          color={"#000"}
        >
          Add New Store
        </Typography>
      </Box>
      <Stack>
        <Grid container spacing={4}>
          <Grid item xs={12} sm={6} md={4}>
            <Box>
              <InputTextMui
                onChange={e => {
                  errors.partner_name = null;
                  setFormData({ ...formData, partner_name: e.target.value });
                }}
                value={formData.partner_name}
                label="Partner Name"
                isRequired={true}
                error={errors.partner_name}
                placeholder="Partner Name"
                sx={{
                  "& .MuiInputBase-input": {
                    paddingLeft: "1.3rem",
                    fontWeight: 400,
                    fontFamily: "Poppins"
                  },
                  "&.MuiOutlinedInput-root": {
                    boxShadow: "none !important"
                  },
                  "&:hover": {
                    boxShadow: "none !important"
                  },
                  "&.Mui-focused": {
                    boxShadow: "none !important"
                  }
                }}
              />
            </Box>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <Box>
              <InputTextMui
                onChange={e => {
                  const value = e.target.value;
                  if (/^\+?\d*$/.test(value)) {
                    errors.mobile = null;
                    setFormData({ ...formData, mobile: e.target.value });
                  }
                }}
                value={formData.mobile}
                label="Mobile Number"
                isRequired={true}
                error={errors.mobile}
                placeholder="Mobile Number"
                type="tel"
                sx={{
                  "& .MuiInputBase-input": {
                    paddingLeft: "1.3rem",
                    fontWeight: 400,
                    fontFamily: "Poppins"
                  },
                  "&.MuiOutlinedInput-root": {
                    boxShadow: "none !important"
                  },
                  "&:hover": {
                    boxShadow: "none !important"
                  },
                  "&.Mui-focused": {
                    boxShadow: "none !important"
                  }
                }}
              />
            </Box>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <Box>
              <InputTextMui
                onChange={e => {
                  errors.email = null;
                  setFormData({ ...formData, email: e.target.value });
                }}
                value={formData.email}
                error={errors.email}
                label="Email ID"
                placeholder="Email ID"
                sx={{
                  "& .MuiInputBase-input": {
                    paddingLeft: "1.3rem",
                    fontWeight: 400,
                    fontFamily: "Poppins"
                  },
                  "&.MuiOutlinedInput-root": {
                    boxShadow: "none !important"
                  },
                  "&:hover": {
                    boxShadow: "none !important"
                  },
                  "&.Mui-focused": {
                    boxShadow: "none !important"
                  }
                }}
              />
            </Box>
          </Grid>

          <Grid item xs={12} sm={6} md={6}>
            <Box width={"100%"}>
              <InputLabel sx={{ marginBottom: "0.5rem", color: "#000",fontFamily:"Poppins" }}>
                Store State
                <Typography sx={{ color: "red", display: "inline" ,fontFamily:"Poppins"}}>
                  *
                </Typography>
              </InputLabel>
              <CustomSelect
                options={stateList}
                disabled={!formData.phone_prefix}
                value={formData.storeState}
                sx={{
                  height:"51px",
                  "& .MuiSelect-select": {
                    color: "#000 !important",
                    paddingLeft: "1.3rem",
                    fontFamily: "poppins",
                    fontWeight: "400",
                    fontSize: "16px",
                    height:"51px",
                  },
                  "&.MuiOutlinedInput-root": {
                    boxShadow: "none !important",
                    height:"51px",
                  },
                  "&:hover": {
                    boxShadow: "none !important",
                    height:"51px",
                  },
                  "&.Mui-focused": {
                    boxShadow: "none !important",
                    height:"51px",
                  }
                }}
                onChange={e => {
                  errors.storeState = null;
                  setFormData({ ...formData, storeState: e.target.value });
                }}
                MenuProps={{
                  PaperProps: {
                    style: {
                      maxHeight: 48 * 8 + 8
                    }
                  }
                }}
              />
              {errors.storeState && (
                <Typography color="error">{errors.storeState}</Typography>
              )}
            </Box>
          </Grid>

          <Grid item xs={12} lg={6}>
            <Box width={"100%"}>
              <InputLabel sx={{ marginBottom: "0.5rem", color: "#000" ,fontFamily:"Poppins" }}>
                Store City
                <Typography sx={{ color: "red", display: "inline" ,fontFamily:"Poppins"}}>
                  *
                </Typography>
              </InputLabel>
              <CustomSelect
                options={cityList}
                disabled={!formData.storeState}
                value={formData.storeCity}
                sx={{
                  height:"51px",
                  "& .MuiSelect-select": {
                    color: "#000 !important",
                    paddingLeft: "1.3rem",
                    fontFamily: "poppins",
                    fontWeight: "400",
                    fontSize: "16px",
                    height:"51px",
                  },
                  "&.MuiOutlinedInput-root": {
                    boxShadow: "none !important",
                    height:"51px",

                     "&.Mui-disabled .MuiOutlinedInput-notchedOutline": {
                    borderColor: "rgba(220, 223, 228, 1) !important", // Same as default border color
                  },
                  },
                  "&:hover": {
                    boxShadow: "none !important",
                    height:"51px",
                  },
                  "&.Mui-focused": {
                    boxShadow: "none !important",
                    height:"51px",
                  }
                }}
                onChange={e => {
                  errors.storeCity = null;
                  setFormData({ ...formData, storeCity: e.target.value });
                }}
                MenuProps={{
                  PaperProps: {
                    style: {
                      maxHeight: 48 * 8 + 8
                    }
                  }
                }}
              />
              {errors.storeCity && (
                <Typography color="error">{errors.storeCity}</Typography>
              )}
            </Box>
          </Grid>

          <Grid item xs={12} sm={6} md={6}>
            <Box>
              <InputTextMui
                onChange={e => {
                  errors.partnerAddress = null;
                  setFormData({ ...formData, partnerAddress: e.target.value });
                }}
                value={formData.partnerAddress}
                error={errors.partnerAddress}
                label="Partner Address"
                placeholder="Partner Address"
                sx={{
                  "& .MuiInputBase-input": {
                    paddingLeft: "1.3rem",
                    fontWeight: 400,
                    fontFamily: "Poppins"
                  },
                  "&.MuiOutlinedInput-root": {
                    boxShadow: "none !important"
                  },
                  "&:hover": {
                    boxShadow: "none !important"
                  },
                  "&.Mui-focused": {
                    boxShadow: "none !important"
                  }
                }}
              />
            </Box>
          </Grid>

          <Grid item xs={12} sm={6} md={6}>
            <Box>
              <InputTextMui
                onChange={e => {
                  errors.partnerAddressProof = null;
                  setFormData({
                    ...formData,
                    partnerAddressProof: e.target.value
                  });
                }}
                value={formData.partnerAddressProof}
                error={errors.partnerAddressProof}
                disabled={true}
                label="Partner Address Proof"
                placeholder="Upload"
                sx={{
                  "&.MuiOutlinedInput-root": {
                    boxShadow: "none !important"
                  },
                  "&:hover": {
                    boxShadow: "none !important"
                  },
                  "&.Mui-focused": {
                    boxShadow: "none !important"
                  },
                  "& .MuiInputBase-input.Mui-disabled": {
                    backgroundColor: "#fff !important"
                  }
                }}
                endAdornment={
                  <InputAdornment position="end">
                    <Button
                      component="label"
                      sx={{
                        color: "#E77A50",
                        fontWeight: 600,
                        fontSize: "16px",
                        fontFamily: "poppins"
                      }}
                    >
                      UPLOAD
                      <input
                        type="file"
                        hidden
                        accept=".pdf,image/png,image/jpeg"
                        onChange={e => {
                          if (e.target.files && e.target.files[0]) {
                            const file = e.target.files[0];
                            const allowedTypes = [
                              "application/pdf",
                              "image/png",
                              "image/jpeg"
                            ];
                            const allowedExtensions = [
                              ".pdf",
                              ".png",
                              ".jpg",
                              ".jpeg"
                            ];

                            const fileName = file.name.toLowerCase();
                            const isValidType = allowedTypes.includes(
                              file.type
                            );
                            const isValidExtension = allowedExtensions.some(
                              ext => fileName.endsWith(ext)
                            );

                            if (isValidType && isValidExtension) {
                              setFormData({
                                ...formData,
                                partnerAddressProof: file.name
                              });
                            } else {
                              alert("We accept only PDF, PNG, or JPEG files.");
                              e.target.value = ""; // clear the input
                            }
                          }
                        }}
                      />
                    </Button>
                  </InputAdornment>
                }
              />
            </Box>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <Box width={"100%"}>
              <InputLabel sx={{ marginBottom: "0.5rem", color: "#000" ,fontFamily:"Poppins" }}>
                Partner State
              </InputLabel>
              <CustomSelect
                options={stateList}
                disabled={!formData.phone_prefix}
                value={formData.partnerState}
                sx={{
                  height:"51px",
                  "& .MuiSelect-select": {
                    color: "#000 !important",
                    paddingLeft: "1.3rem",
                    fontFamily: "poppins",
                    fontWeight: "400",
                    fontSize: "16px",
                    height:"51px",
                  },
                  "&.MuiOutlinedInput-root": {
                    boxShadow: "none !important",
                    height:"51px",
                  },
                  "&:hover": {
                    boxShadow: "none !important",
                    height:"51px",
                  },
                  "&.Mui-focused": {
                    boxShadow: "none !important",
                    height:"51px",
                  }
                }}
                onChange={e => {
                  errors.partnerState = null;
                  setFormData({ ...formData, partnerState: e.target.value });
                }}
                MenuProps={{
                  PaperProps: {
                    style: {
                      maxHeight: 48 * 8 + 8
                    }
                  }
                }}
              />
              {errors.partnerState && (
                <Typography color="error">{errors.partnerState}</Typography>
              )}
            </Box>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <Box width={"100%"}>
              <InputLabel sx={{ marginBottom: "0.5rem", color: "#000",fontFamily:"Poppins" }}>
                Partner City
              </InputLabel>
              <CustomSelect
                options={partnerCityList}
                disabled={!formData.partnerState}
                value={formData.partnerCity}
                sx={{
                  height:"51px",
                  "& .MuiSelect-select": {
                    color: "#000 !important",
                    paddingLeft: "1.3rem",
                    fontFamily: "poppins",
                    fontWeight: "400",
                    fontSize: "16px",
                    height:"51px",
                  },
                  "&.MuiOutlinedInput-root": {
                    boxShadow: "none !important",
                    height:"51px",

                     "&.Mui-disabled .MuiOutlinedInput-notchedOutline": {
                    borderColor: "rgba(220, 223, 228, 1) !important", // Same as default border color
                  },
                  },
                  "&:hover": {
                    boxShadow: "none !important",
                    height:"51px"
                  },
                  "&.Mui-focused": {
                    boxShadow: "none !important",
                    height:"51px"
                  }
                }}
                onChange={e => {
                  errors.partnerCity = null;
                  setFormData({ ...formData, partnerCity: e.target.value });
                }}
                MenuProps={{
                  PaperProps: {
                    style: {
                      maxHeight: 48 * 8 + 8
                    }
                  }
                }}
              />
              {errors.partnerCity && (
                <Typography color="error">{errors.partnerCity}</Typography>
              )}
            </Box>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <Box>
              <InputTextMui
                onChange={e => {
                  const value = e.target.value;
                  if (/^[\d+]*$/.test(value)) {
                    errors.partnerPinCode = null;
                    setFormData({
                      ...formData,
                      partnerPinCode: e.target.value
                    });
                  }
                }}
                value={formData.partnerPinCode}
                error={errors.partnerPinCode}
                label="Partner Pin Code"
                placeholder="- -"
                sx={{
                  marginTop:"2px",
                  "& .MuiInputBase-input": {
                    paddingLeft: "1.3rem",
                    fontWeight: 400,
                    fontFamily: "Poppins"
                  },
                  "&.MuiOutlinedInput-root": {
                    boxShadow: "none !important"
                  },
                  "&:hover": {
                    boxShadow: "none !important"
                  },
                  "&.Mui-focused": {
                    boxShadow: "none !important"
                  }
                }}
              />
            </Box>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <Box>
              <InputTextMui
                onChange={e => {
                  const value = e.target.value;
                  if (/^\+?\d*$/.test(value)) {
                    errors.storeTallyCode = null;
                    setFormData({
                      ...formData,
                      storeTallyCode: e.target.value
                    });
                  }
                }}
                value={formData.storeTallyCode}
                error={errors.storeTallyCode}
                label="Store Tally Code"
                isRequired={true}
                placeholder="Store Tally Code"
                sx={{
                  "& .MuiInputBase-input": {
                    paddingLeft: "1.3rem",
                    fontWeight: 400,
                    fontFamily: "Poppins"
                  },
                  "&.MuiOutlinedInput-root": {
                    boxShadow: "none !important"
                  },
                  "&:hover": {
                    boxShadow: "none !important"
                  },
                  "&.Mui-focused": {
                    boxShadow: "none !important"
                  }
                }}
              />
            </Box>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  marginBottom: "0.3rem"
                }}
              >
                <Typography
                  sx={{
                    fontSize: "16px",
                    fontWeight: 400,
                    mr: 0.5,
                    color:"#000",
                    fontFamily:"Poppins"
                  }}
                >
                  Store CRM Code
                </Typography>
                <Typography
                  sx={{
                    fontSize: "12px",
                    fontWeight: 400,
                    color: "#000",
                    fontFamily:"Poppins"
                  }}
                >
                  (Code to mapped as per Tally)
                </Typography>
              </Box>

              <InputTextMui
                onChange={e => {
                  errors.storeCRMCode = null;
                  setFormData({ ...formData, storeCRMCode: e.target.value });
                }}
                value={formData.storeCRMCode}
                error={errors.storeCRMCode}
                placeholder="Store CRM Code"
                disabled={true}
                sx={{
                  backgroundColor: "#E9E9E9",
                  color: "#000",
                  borderColor: "#E9E9E9",
                  "& .MuiInputBase-input": {
                    paddingLeft: "1.3rem",
                    fontWeight: 400,
                    fontFamily: "Poppins"
                  },
                  "&.MuiOutlinedInput-root": {
                    boxShadow: "none !important"
                  },
                  "&:hover": {
                    boxShadow: "none !important"
                  },
                  "&.Mui-focused": {
                    boxShadow: "none !important"
                  }
                }}
              />
            </Box>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <Box>
              <InputTextMui
                onChange={e => {
                  errors.storeCRMName = null;
                  setFormData({ ...formData, storeCRMName: e.target.value });
                }}
                value={formData.storeCRMName}
                error={errors.storeCRMName}
                label="Store CRM Name"
                placeholder="Store CRM Name"
                sx={{
                  "& .MuiInputBase-input": {
                    paddingLeft: "1.3rem",
                    fontWeight: 400,
                    fontFamily: "Poppins"
                  },
                  "&.MuiOutlinedInput-root": {
                    boxShadow: "none !important"
                  },
                  "&:hover": {
                    boxShadow: "none !important"
                  },
                  "&.Mui-focused": {
                    boxShadow: "none !important"
                  }
                }}
              />
            </Box>
          </Grid>
        </Grid>
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            marginTop: "2rem"
          }}
        >
          <ButtonMui
            buttonType={isFormSubmitting ? "secondary" : "primary"}
            sx={{
              width: "100px",
              height: "45px",
              fontWeight: "600",
              fontSize: "14px",
              fontFamily: "poppins"
            }}
            onClick={handleSubmit}
            disabled={isFormSubmitting}
          >
            {isFormSubmitting ? <CustomLoader /> : "Submit"}
          </ButtonMui>
        </Box>
      </Stack>

      <StoreCreationActions
        openDialog={openDialog}
        setOpenDialog={setOpenDialog}
        handleClose={handleClose}
        // refetch={refetch}
      />
    </>
  );
}

export default StoreAdd;
