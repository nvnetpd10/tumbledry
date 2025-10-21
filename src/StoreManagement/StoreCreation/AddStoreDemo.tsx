import CheckSvg from "@assets/images/Check.svg";
import {
  Box,
  FormControlLabel,
  Grid,
  Stack,
  styled,
  Switch,
  Typography
} from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import CustomDialogMui from "@saleor/components/CustomDialogMui/CustomDialogMui";
import CustomFileUploadButton from "@saleor/components/CustomFileUploadButton/CustomFileUploadButton";
import CustomSelect from "@saleor/components/CustomSelect/CustomSelect";
import CustomTimePicker from "@saleor/components/CustomTimePicker/CustomTimePicker";
import InputTextMui from "@saleor/components/InputTextMui";
import useFormValidate from "@saleor/hooks/useFormValidate";
import React, { useState } from "react";
import { useHistory } from "react-router";

import { useAddStore } from "../mutations";
import { timezones } from "../utils";


const AntSwitch = styled(Switch)(({ theme }) => ({
  width: 28,
  height: 16,
  padding: 0,
  display: "flex",
  marginRight: 8,
  "&:active": {
    "& .MuiSwitch-thumb": {
      width: 15
    },
    "& .MuiSwitch-switchBase.Mui-checked": {
      transform: "translateX(9px)"
    }
  },
  "& .MuiSwitch-switchBase": {
    padding: 2,
    "&.Mui-checked": {
      transform: "translateX(12px)",
      color: "#fff",
      "& + .MuiSwitch-track": {
        opacity: 1,
        backgroundColor: "#A8C820",
        ...theme.applyStyles("dark", {
          backgroundColor: "#177ddc"
        })
      }
    }
  },
  "& .MuiSwitch-thumb": {
    boxShadow: "0 2px 4px 0 rgb(0 35 11 / 20%)",
    width: 12,
    height: 12,
    borderRadius: 6,
    transition: theme.transitions.create(["width"], {
      duration: 200
    })
  },
  "& .MuiSwitch-track": {
    borderRadius: 16 / 2,
    opacity: 1,
    backgroundColor: "rgba(0,0,0,.25)",
    boxSizing: "border-box",
    ...theme.applyStyles("dark", {
      backgroundColor: "rgba(255,255,255,.35)"
    })
  }
}));
const theme = createTheme({
  components: {
    MuiTypography: {
      styleOverrides: {
        root: {
          color: "black",
          fontWeight: 550,
          border: "1px solid #EBEDF3",
          padding: "1rem"
        }
      }
    }
  }
});
interface FormData {
  partnerFoName: string | null;
  partnerFoMobile: string | null;
  partnerFoEmail: string | null;
  partnerFoSecondaryEmail: string | null;
  customerContact: string | null;
  partnerFoSecondaryMobile: string | null;
  crmStoreName: string | null;
  selectedFile: File | null;
  storeType: string | null;
  paytmMid: string | null;
  tier: string | null;
  storeManagerName: string | null;
  openingTime: string | null;
  closingTime: string | null;
  weekDayOff: string | null;
  landmark: string | null;
  city: string | null;
  state: string | null;
  pinCode: number | null;
  timeZone: string | null;
  plan: string | null;
  billing: string | null;
}
const StoreAdd = () => {
  const [formData, setFormData] = useState<FormData>({
    partnerFoName: null,
    partnerFoMobile: null,
    partnerFoEmail: null,
    partnerFoSecondaryEmail: null,
    customerContact: null,
    partnerFoSecondaryMobile: null,
    selectedFile: null,
    crmStoreName: null,
    storeType: null,
    paytmMid: null,
    tier: null,
    storeManagerName: null,
    openingTime: null,
    closingTime: null,
    weekDayOff: null,
    landmark: null,
    city: null,
    state: null,
    pinCode: null,
    timeZone: null,
    plan: null,
    billing: null
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [stepNumber, setStepNumber] = useState(1);
  const [openingTime, setOpeningTime] = useState(null);
  const [closingTime, setClosingTime] = useState(null);
  const [storeAddedDialog, setStoreAddedDialog] = useState(false);
  const { errors, validate } = useFormValidate(formData, [
    {
      key: "partnerFoName",
      title: "Partner/FO Name"
    },
    {
      key: "partnerFoMobile",
      title: "Partner/FO Mobile No.",
      validation: { type: "phone" }
    },
    {
      key: "partnerFoEmail",
      title: "Partner/FO Email Id",
      validation: { type: "email" }
    },
    { key: "landmark", title: "Landmark" },
    { key: "city", title: "City" },
    { key: "state", title: "State" },
    { key: "pinCode", title: "PIN Code" },
    { key: "timeZone", title: "Time Zone" }
  ]);
  const navigate = useHistory();

  const handleClose = () => {
    setStoreAddedDialog(false);
    navigate.push("/store-management");
  };
  const handleFileChange = file => {
    setSelectedFile(file);
    setFormData(prevData => ({ ...prevData, selectedFile: file }));
  };
  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (stepNumber === 1) {
      const validationErrors = validate();
      if (Object.keys(validationErrors).length === 0) {
        // Proceed with form submission if no errors
        // setCheckoutFormData(formData);
        setStepNumber(2);
      }
    }
    if (stepNumber === 2) {
      console.log("Store Added");
    }
  };

  const [storeCreate, storeCreateOpts] = useAddStore({
    onCompleted: data => {
      console.log("this is data after completing the mutation", data);
    }
  });

  const handleCheckoutAndAddStoreClick = async () => {
    try {
      const response = await storeCreate({
        variables: {
          storeAddress: {
            firstName: "ffs",
            lastName: "sfs",
            countryArea: "Uttar Pradesh",
            city: "Lucknow",
            postalCode: "226004",
            streetAddress1: "test",
            country: "IN"
          },
          clientInput: {
            farzicomClientExtraData: {
              storeName: "storetest",
              url: "https://ashar.in",
              token: "xyz",
              walletSecret: "tumble",
              webhookSecret: "dfsdfs",
              features: "GENERIC_FORM",
              storeOwner: "dsfsf",
              storeType: "FOFO",
              clientCode: "xyz",
              tier: "TIER2",
              status: "TRIAL"
            }
          }
        }
      });
      console.log("This is store add response", response);
    } catch (error) {
      console.log("this is store add error", error);
    }
  };

  return (
    <>
      <Grid
        container
        gap={2}
        sx={{
          alignItems: { md: "center" },
          justifyContent: "center",
          padding: 4,
          border: "1px solid #E9E9E9",
          flexDirection: { md: "row", sm: "column", xs: "column" },
          borderRadius: "20px",
          boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)"
        }}
      >
        <Grid
          item
          sx={{
            backgroundColor: stepNumber === 1 ? "#92b23a" : "#a8cc45",
            color: "#000",
            padding: "1rem",
            borderRadius: "4px",
            fontWeight: 500,
            clipPath: "polygon(0 0, 90% 0, 100% 50%, 90% 100%, 0 100%)"
          }}
          md={3.5}
          xs={12}
        >
          <Typography
            variant="body1"
            sx={{
              fontWeight: "bold",
              marginRight: "8px",
              fontFamily: "Inter"
            }}
          >
            Step 01
          </Typography>
          <Typography variant="body2">Store Details</Typography>
        </Grid>
        <Grid
          item
          sx={{
            backgroundColor: "#a8cc45",
            color: "#000",
            padding: "1rem",
            borderRadius: "4px",
            fontWeight: 500,
            clipPath: "polygon(0 0, 90% 0, 100% 50%, 90% 100%, 0 100%)"
          }}
          md={3.5}
          xs={12}
        >
          <Typography
            variant="body1"
            sx={{
              fontWeight: "bold",
              marginRight: "8px",
              fontFamily: "Inter"
            }}
          >
            Step 02
          </Typography>
          <Typography variant="body2">Add Map</Typography>
        </Grid>
        <Grid
          item
          sx={{
            backgroundColor: stepNumber === 2 ? "#92b23a" : "#a8cc45",
            color: "#000",
            padding: "1rem",
            borderRadius: "4px",
            fontWeight: 500,
            clipPath: "polygon(0 0, 90% 0, 100% 50%, 90% 100%, 0 100%)"
          }}
          md={3.5}
          xs={12}
        >
          <Typography
            variant="body1"
            sx={{
              fontWeight: "bold",
              marginRight: "8px",
              fontFamily: "Inter"
            }}
          >
            Step 03
          </Typography>
          <Typography variant="body2">Checkout</Typography>
        </Grid>
      </Grid>
      {stepNumber === 1 && (
        <>
          {/* Store Contact details */}
          <Stack gap={1}>
            <Typography variant="h5" fontFamily={"Inter"} fontWeight={"bold"}>
              Store Contact Details 11111111111111111
            </Typography>
            <Grid container spacing={2}>
              {/* Row 1 */}
              <Grid item xs={12} sm={3}>
                <InputTextMui
                  onChange={event => {
                    errors.partnerFoName = null;
                    setFormData(prevData => ({
                      ...prevData,
                      partnerFoName: event.target.value
                    }));
                  }}
                  placeholder="Partner/FO Name*"
                  variant="outlined"
                  fullWidth
                />
                {/* Show error message */}
                {errors.partnerFoName && (
                  <Typography color="error">{errors.partnerFoName}</Typography>
                )}
              </Grid>
              <Grid item xs={12} sm={3}>
                <InputTextMui
                  onChange={event => {
                    errors.partnerFoMobile = null;
                    setFormData(prevData => ({
                      ...prevData,
                      partnerFoMobile: event.target.value
                    }));
                  }}
                  type="number"
                  placeholder="Partner/FO Mobile No.*"
                  variant="outlined"
                  fullWidth
                />
                {/* Show error message */}
                {errors.partnerFoMobile && (
                  <Typography color="error">
                    {errors.partnerFoMobile}
                  </Typography>
                )}
              </Grid>
              <Grid item xs={12} sm={3}>
                <InputTextMui
                  onChange={event => {
                    errors.partnerFoEmail = null;
                    setFormData(prevData => ({
                      ...prevData,
                      partnerFoEmail: event.target.value
                    }));
                  }}
                  placeholder="Partner/FO Email Id*"
                  variant="outlined"
                  fullWidth
                />
                {/* Show error message */}
                {errors.partnerFoEmail && (
                  <Typography color="error">{errors.partnerFoEmail}</Typography>
                )}
              </Grid>
              <Grid item xs={12} sm={3}>
                <InputTextMui
                  onChange={event => {
                    errors.partnerFoSecondaryEmail = null;
                    setFormData(prevData => ({
                      ...prevData,
                      partnerFoSecondaryEmail: event.target.value
                    }));
                  }}
                  placeholder="Partner/FO Secondary Email Id"
                  variant="outlined"
                  fullWidth
                />
                {/* Show error message */}
                {errors.partnerFoSecondaryEmail && (
                  <Typography color="error">
                    {errors.partnerFoSecondaryEmail}
                  </Typography>
                )}
              </Grid>
              <Grid item xs={12} sm={3}>
                <InputTextMui
                  onChange={event => {
                    errors.customerContact = null;
                    setFormData(prevData => ({
                      ...prevData,
                      customerContact: event.target.value
                    }));
                  }}
                  placeholder="Customer Contact No."
                  variant="outlined"
                  fullWidth
                />
                {/* Show error message */}
                {errors.customerContact && (
                  <Typography color="error">
                    {errors.customerContact}
                  </Typography>
                )}
              </Grid>
              <Grid item xs={12} sm={3}>
                <InputTextMui
                  onChange={event => {
                    errors.partnerFoSecondaryMobile = null;
                    setFormData(prevData => ({
                      ...prevData,
                      partnerFoSecondaryMobile: event.target.value
                    }));
                  }}
                  placeholder="Partner/FO Secondary Mobile No."
                  variant="outlined"
                  type="number"
                  fullWidth
                />
                {/* Show error message */}
                {errors.partnerFoSecondaryMobile && (
                  <Typography color="error">
                    {errors.partnerFoSecondaryMobile}
                  </Typography>
                )}
              </Grid>
            </Grid>
          </Stack>
          {/* Store Details */}
          <Stack gap={1}>
            <Typography variant="h5" fontFamily={"Inter"} fontWeight={"bold"}>
              Store Details
            </Typography>
            <Grid container spacing={2}>
              {/* Row 1 */}
              <Grid item xs={12} sm={3}>
                <InputTextMui
                  onChange={event => {
                    setFormData(prevData => ({
                      ...prevData,
                      crmStoreName: event.target.value
                    }));
                  }}
                  placeholder="CRM Store Name"
                  variant="outlined"
                  fullWidth
                />
                {/* Show error message */}
                {/* {errors.barcode && (
                        <Typography color="error">{errors.barcode}</Typography>
                      )} */}
              </Grid>
              <Grid item xs={12} sm={3}>
                <CustomSelect
                  onChange={event => {
                    setFormData(prevData => ({
                      ...prevData,
                      storeType: event.target.value
                    }));
                  }}
                  inputLabel={"Store Type"}
                  options={["FOFO", "COCO"]}
                  value={formData.storeType}
                />
                {/* Show error message */}
                {/* {errors.barcode && (
                        <Typography color="error">{errors.barcode}</Typography>
                      )} */}
              </Grid>
              <Grid item xs={12} sm={3}>
                <InputTextMui
                  onChange={event => {
                    setFormData(prevData => ({
                      ...prevData,
                      paytmMid: event.target.value
                    }));
                  }}
                  placeholder="PayTm MID"
                  variant="outlined"
                  fullWidth
                />
                {/* Show error message */}
                {/* {errors.barcode && (
                        <Typography color="error">{errors.barcode}</Typography>
                      )} */}
              </Grid>
              <Grid item xs={12} sm={3}>
                <CustomSelect
                  onChange={event => {
                    setFormData(prevData => ({
                      ...prevData,
                      tier: event.target.value
                    }));
                  }}
                  inputLabel={"Tier"}
                  options={["1", "2", "3"]}
                  value={formData.tier}
                />
                {/* Show error message */}
                {/* {errors.barcode && (
                        <Typography color="error">{errors.barcode}</Typography>
                      )} */}
              </Grid>
              <Grid item xs={12} sm={3}>
                <InputTextMui
                  onChange={event => {
                    setFormData(prevData => ({
                      ...prevData,
                      storeManagerName: event.target.value
                    }));
                    // formData.storeManagerName = event.target.value;
                  }}
                  placeholder="Store Manager Name"
                  variant="outlined"
                  fullWidth
                />
                {/* Show error message */}
                {/* {errors.barcode && (
                        <Typography color="error">{errors.barcode}</Typography>
                      )} */}
              </Grid>
              <Grid item xs={12} sm={3}>
                <CustomTimePicker
                  label={"Opening Time"}
                  onChange={newValue => {
                    const time = new Date(newValue);
                    const options = {
                      hour: "numeric",
                      minute: "2-digit",
                      hour12: true
                    };
                    setOpeningTime(newValue);
                    setFormData(prevData => ({
                      ...prevData,
                      openingTime: time.toLocaleTimeString("en-US", options)
                    }));
                  }}
                  value={openingTime}
                />
                {/* Show error message */}
                {/* {errors.barcode && (
                        <Typography color="error">{errors.barcode}</Typography>
                      )} */}
              </Grid>
              <Grid item xs={12} sm={3}>
                <CustomTimePicker
                  label={"Closing Time"}
                  onChange={newValue => {
                    const time = new Date(newValue);
                    const options = {
                      hour: "numeric",
                      minute: "2-digit",
                      hour12: true
                    };
                    setClosingTime(newValue);
                    setFormData(prevData => ({
                      ...prevData,
                      closingTime: time.toLocaleTimeString("en-US", options)
                    }));
                  }}
                  minTime={openingTime}
                  value={closingTime}
                />
                {/* Show error message */}
                {/* {errors.barcode && (
                        <Typography color="error">{errors.barcode}</Typography>
                      )} */}
              </Grid>
              <Grid item xs={12} sm={3}>
                <CustomSelect
                  inputLabel={"Week Off Day"}
                  onChange={event => {
                    setFormData(prevData => ({
                      ...prevData,
                      weekDayOff: event.target.value
                    }));
                  }}
                  options={[
                    "Sunday",
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday"
                  ]}
                  value={formData.weekDayOff}
                />
              </Grid>
            </Grid>
          </Stack>
          {/* Store Address */}
          <Stack gap={1}>
            <Typography variant="h5" fontFamily={"Inter"} fontWeight={"bold"}>
              Store Address*
            </Typography>
            <Grid container spacing={2}>
              {/* Row 1 */}
              <Grid item xs={12} sm={3}>
                <InputTextMui
                  onChange={event => {
                    errors.landmark = null;
                    setFormData(prevData => ({
                      ...prevData,
                      landmark: event.target.value
                    }));
                  }}
                  placeholder="Landmark/Sector*"
                  variant="outlined"
                  fullWidth
                />
                {/* Show error message */}
                {errors.landmark && (
                  <Typography color="error">{errors.landmark}</Typography>
                )}
              </Grid>
              <Grid item xs={12} sm={3}>
                <CustomSelect
                  onChange={event => {
                    errors.city = null;
                    setFormData(prevData => ({
                      ...prevData,
                      city: event.target.value
                    }));
                  }}
                  options={["Lucknow", "Delhi"]}
                  value={formData.city}
                  inputLabel={"Select City*"}
                />
                {/* Show error message */}
                {errors.city && (
                  <Typography color="error">{errors.city}</Typography>
                )}
              </Grid>
              <Grid item xs={12} sm={3}>
                <CustomSelect
                  onChange={event => {
                    errors.state = null;
                    setFormData(prevData => ({
                      ...prevData,
                      state: event.target.value
                    }));
                  }}
                  inputLabel={"Select State*"}
                  options={["Uttar Pradesh", "Maharashtra"]}
                  value={formData.state}
                />
                {/* Show error message */}
                {errors.state && (
                  <Typography color="error">{errors.state}</Typography>
                )}
              </Grid>
              <Grid item xs={12} sm={3}>
                <InputTextMui
                  onChange={event => {
                    errors.pinCode = null;
                    setFormData(prevData => ({
                      ...prevData,
                      pinCode: event.target.value
                    }));
                  }}
                  type="number"
                  placeholder="Pin Code*"
                  variant="outlined"
                  fullWidth
                />
                {/* Show error message */}
                {errors.pinCode && (
                  <Typography color="error">{errors.pinCode}</Typography>
                )}
              </Grid>
              <Grid item xs={12} sm={3}>
                <CustomSelect
                  onChange={event => {
                    errors.timeZone = null;
                    setFormData(prevData => ({
                      ...prevData,
                      timeZone: event.target.value
                    }));
                  }}
                  inputLabel={"Show Time Zone*"}
                  options={timezones}
                  value={formData.timeZone}
                />
                {/* Show error message */}
                {errors.timeZone && (
                  <Typography color="error">{errors.timeZone}</Typography>
                )}
              </Grid>
            </Grid>
          </Stack>
          {/* Duplicate Details */}
          <Stack gap={1}>
            <Typography variant="h5" fontFamily={"Inter"} fontWeight={"bold"}>
              Duplicate Details
            </Typography>
            <Grid container gap={2}>
              {/* Row 1 */}
              <Grid item xs={12} sm={6}>
                <InputTextMui
                  // onChange={event => {
                  //   setFormData(prevData => ({
                  //     ...prevData,
                  //     barcode: event.target.value
                  //   }));
                  // }}
                  placeholder="Enter store code to copy price list of that store"
                  variant="outlined"
                  fullWidth
                />
                {/* Show error message */}
                {/* {errors.barcode && (
                        <Typography color="error">{errors.barcode}</Typography>
                      )} */}
              </Grid>
              <Grid item xs={12} sm={3}>
                {/* <FileUploadButton /> */}
                <CustomFileUploadButton
                  selectedFile={selectedFile}
                  onChange={handleFileChange}
                  accept={"*"}
                />
                {/* Show error message */}
                {/* {errors.barcode && (
                        <Typography color="error">{errors.barcode}</Typography>
                      )} */}
              </Grid>
            </Grid>
          </Stack>
          <Box mb={2}>
            <Typography variant="body1" style={{ fontWeight: "500" }}>
              T123, Tumble store, Dummy Location
            </Typography>
            <Typography variant="body2">subadmin@tumbledry.in</Typography>
            <Typography variant="body2" style={{ marginBottom: "16px" }}>
              +91-1234567890
            </Typography>

            <Box
              sx={{
                width: "fit-content",
                display: "flex",
                flexDirection: "column",
                alignItems: "start", // Ensures left alignment when label wraps
                padding: 0 // Removes padding
              }}
            >
              <FormControlLabel
                control={
                  <AntSwitch
                    defaultChecked
                    inputProps={{ "aria-label": "ant design" }}
                  />
                }
                sx={{
                  margin: 0,
                  alignItems: "start",
                  mb: 1.5
                }}
                label={
                  <Box
                    component="span"
                    sx={{
                      display: "block",
                      lineHeight: 1
                    }}
                  >
                    Remarks, Colors, Services and Configurations
                  </Box>
                }
              />
              <FormControlLabel
                control={
                  <AntSwitch
                    defaultChecked
                    inputProps={{ "aria-label": "ant design" }}
                  />
                }
                sx={{
                  margin: 0,
                  alignItems: "start"
                }}
                label={
                  <Box
                    component="span"
                    sx={{
                      display: "block",
                      lineHeight: 1
                    }}
                  >
                    Price List
                  </Box>
                }
              />
            </Box>
          </Box>
          <ButtonMui
            buttonType="primary"
            sx={{ width: "15rem" }}
            onClick={handleSubmit}
          >
            Continue
          </ButtonMui>
        </>
      )}
      {stepNumber === 2 && (
        <>
          {/* Duplicate Details */}
          <Stack gap={4}>
            <Stack gap={1}>
              <Typography variant="h5" fontFamily={"Inter"} fontWeight={"bold"}>
                Store Contact Details
              </Typography>
              <ThemeProvider theme={theme}>
                <Box sx={{ display: "flex", flexWrap: "wrap" }} gap={2}>
                  {formData?.partnerFoName && (
                    <Typography>{formData.partnerFoName}</Typography>
                  )}
                  {formData?.partnerFoMobile && (
                    <Typography>{formData.partnerFoMobile}*</Typography>
                  )}
                  {formData?.partnerFoEmail && (
                    <Typography>{formData.partnerFoEmail}*</Typography>
                  )}
                  {formData?.partnerFoSecondaryEmail && (
                    <Typography>{formData.partnerFoSecondaryEmail}*</Typography>
                  )}
                </Box>
                <Box sx={{ display: "flex", flexWrap: "wrap" }} gap={2}>
                  {formData?.openingTime && (
                    <Typography>
                      Opening Time - {formData.openingTime}
                    </Typography>
                  )}
                  {formData?.closingTime && (
                    <Typography>
                      Closing Time - {formData.closingTime}
                    </Typography>
                  )}
                </Box>
                <Box sx={{ display: "flex", flexWrap: "wrap" }} gap={2}>
                  {formData?.crmStoreName && (
                    <Typography>{formData.crmStoreName}</Typography>
                  )}
                  {formData?.storeType && (
                    <Typography>{formData.storeType}</Typography>
                  )}
                </Box>
                {/* <Box sx={{ display: "flex", flexWrap: "wrap" }} gap={2}>
                  <Typography>{checkoutFormData?.paytmMid}</Typography>
                </Box>
                <Box sx={{ display: "flex", flexWrap: "wrap" }} gap={2}>
                  <Typography>Store Address</Typography>
                </Box> */}
              </ThemeProvider>
            </Stack>
            <Stack
              gap={1}
              sx={{
                width: "fit-content"
              }}
            >
              <Typography variant="h5" fontFamily={"Inter"} fontWeight={"bold"}>
                Subscription Details
              </Typography>
              <Stack spacing={2}>
                <Typography
                  sx={{
                    color: "black",
                    fontWeight: 550
                  }}
                >
                  Plan
                </Typography>
                <CustomSelect
                  onChange={event => {
                    setFormData(prevData => ({
                      ...prevData,
                      plan: event.target.value
                    }));
                  }}
                  inputLabel={"Plan"}
                  options={["Yearly"]}
                  value={formData.plan}
                />
                <Typography
                  sx={{
                    color: "black",
                    fontWeight: 550
                  }}
                >
                  Billing details
                </Typography>
                <CustomSelect
                  onChange={event => {
                    setFormData(prevData => ({
                      ...prevData,
                      billing: event.target.value
                    }));
                  }}
                  inputLabel={"Billing Details"}
                  options={["Half Yearly", "Quarterly", "Yearly"]}
                  value={formData.billing}
                />
              </Stack>
            </Stack>
            <ButtonMui
              buttonType="primary"
              sx={{ width: "17rem" }}
              onClick={handleCheckoutAndAddStoreClick}
            >
              Checkout and Add Store
            </ButtonMui>
          </Stack>
        </>
      )}
      {/* Store Added Successfully Dialog */}
      <CustomDialogMui
        open={storeAddedDialog}
        handleClose={handleClose}
        actions={
          <ButtonMui
            buttonType="primary"
            onClick={handleClose}
            sx={{ paddingX: 5, width: "100%", color: "white" }}
          >
            Ok
          </ButtonMui>
        }
      >
        <Box
          marginBottom={2}
          sx={{
            display: "flex",
            alignItems: "center",
            flexDirection: "column",
            width: "100%"
          }}
        >
          <img src={CheckSvg} height={"100px"} width={"100px"} />
          <Typography
            color={"orange"}
            sx={{
              fontWeight: 600,
              fontSize: { md: "2rem", sm: "1rem", xs: "1rem" }
            }}
          >
            Store Successfully Added
          </Typography>
        </Box>
      </CustomDialogMui>
    </>
  );
};

export default StoreAdd;
