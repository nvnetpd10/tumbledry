// src/components/Receipt.jsx
import React, { useState } from "react";
import {
  Box,
  Grid,
  Switch,
  FormControlLabel,
  Stack,
  Typography,
  RadioGroup,
  Radio
} from "@mui/material";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import InputTextMui from "@saleor/components/InputTextMui";
import CustomSelectNew from "@saleor/components/CustomSelect/CustomSelectNew";
import {
  printerOptions,
  currencyOptions,
  fontOptions,
  sizeOptions,
  styleOptions,
  initialHeaderConfig,
  receiptConfiguration,
  orderNoCustomerInfo,
  garmentInformationStyle,
  footerConfiguration,
  conditions,
  headerFields
} from "./constants";

const Receipt = () => {
  const [form, setForm] = useState({
    receiptPrint: "Laser",
    defaultPrinter: "Pantum-P2500-Series",
    scanToPay: false,
    termAndCondition: true,
    header: initialHeaderConfig,
    currency: "INR",
    placeOfSupply: "INR",
    // boolean feature flags - define defaults so switches are controlled
    dueDatePrinted: true,
    signatureBox: false,
    taxBifurcation: true,
    showInclusiveTax: true,
    printPackage: true,
    printTaxAmount: true,
    noLogo: true,
    noTableBorder: false,
    // small fields
    customerNameMobile: "",
    customerAddress: "",
    placeOfSupplyInfo: "",
    orderNoDate: "",
    packageHeaders: "",
    packageDetail: "",
    termandConditionDetailInfo:
      "CGST: 72.24, SGST: 72.24 = 144.48)\nTerms and Conditions",
    condition1:
      "For any loss or damage of garment the compensation amount shall not be greater than 10 times",
    condition2:
      "For any loss or damage of garment the compensation amount shall not be greater than 10 times",
    condition3:
      "For any loss or damage of garment the compensation amount shall not be greater than 10 times"
  });

  const handleHeaderChange = (field, key, value) => {
    setForm(prev => ({
      ...prev,
      header: {
        ...prev.header,
        [field]: {
          ...prev.header[field],
          [key]: value
        }
      }
    }));
  };

  return (
    <Box gap={2} sx={{ display: "flex", flexDirection: "column" }}>
      <Typography variant="h6" fontFamily="Poppins">
        Printer Configurations
      </Typography>

      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: { xs: "stretch", sm: "flex-start" },
          gap: 4
        }}
      >
        {" "}
        {/* Left side - Receipt Print */}
        <Box sx={{ flex: 1 }}>
          <Typography fontWeight={600} fontSize={15} mb={2}>
            Receipt Print
          </Typography>
          <RadioGroup
            row
            value={form.receiptPrint}
            onChange={e =>
              setForm(f => ({ ...f, receiptPrint: e.target.value }))
            }
          >
            <FormControlLabel
              value="Laser"
              control={
                <Radio
                  sx={{
                    color: "#D9D9D9",
                    "&.Mui-checked": {
                      color: "rgba(231, 122, 80, 1)",
                      "& span > svg:first-of-type": {
                        fill: "#D9D9D9 !important"
                      }
                    }
                  }}
                />
              }
              label='Laser (8.5" * 5.5 Inches)'
            />
            <FormControlLabel
              value="Thermal"
              control={
                <Radio
                  sx={{
                    color: "#D9D9D9",
                    "&.Mui-checked": {
                      color: "rgba(231, 122, 80, 1)",
                      "& span > svg:first-of-type": {
                        fill: "#D9D9D9 !important"
                      }
                    }
                  }}
                />
              }
              label="Thermal (80 mm Roll Paper)"
            />
          </RadioGroup>
        </Box>
        {/* Right side - Default Printer */}
        <Box sx={{ flex: 1 }}>
          <Typography fontWeight={600} fontSize={15} mb={2}>
            Default Printer
          </Typography>
          <CustomSelectNew
            fullWidth
            inputLabel=""
            isRadio
            options={printerOptions}
            value={form.defaultPrinter}
            handleChange={e =>
              setForm(f => ({ ...f, defaultPrinter: e.target.value }))
            }
            sx={{
              borderRadius: "8px",
              boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)"
            }}
          />
        </Box>
      </Box>

      {/* Header configurations + scan to pay switch */}
      <Box>
        <Typography fontWeight={600} fontSize={15} mb={2}>
          Header configurations
        </Typography>
        <FormControlLabel
          control={
            <Switch
              checked={form.scanToPay}
              onChange={e =>
                setForm(f => ({ ...f, scanToPay: e.target.checked }))
              }
              sx={{
                width: 42,
                height: 26,
                padding: 0,
                display: "flex",
                "& .MuiSwitch-switchBase": {
                  padding: "2px 0 0 2px",
                  transitionDuration: "300ms",
                  "&.Mui-checked": {
                    transform: "translateX(16px)",
                    color: "#fff",
                    "& + .MuiSwitch-track": {
                      backgroundColor: "#E87928",
                      opacity: 1
                    }
                  }
                },
                "& .MuiSwitch-thumb": {
                  boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.1)",
                  width: 22,
                  height: 22,
                  borderRadius: 11,
                  backgroundColor: "#fff"
                },
                "& .MuiSwitch-track": {
                  borderRadius: 13,
                  backgroundColor: "#cbd1d8",
                  opacity: 1,
                  boxSizing: "border-box",
                  transition: "background-color 500ms"
                }
              }}
            />
          }
          label="Scan To Pay"
          sx={{
            mb: 2,
            ml: "0.2rem",
            "& .MuiFormControlLabel-label": { marginLeft: "8px" } // space between switch and label
          }}
        />
      </Box>

      <Grid container spacing={2}>
        {headerFields.map(({ key, label }) => (
          <React.Fragment key={key}>
            {/* Text Input */}
            <Grid item xs={12} md={6}>
              <InputTextMui
                label={label}
                value={form.header[key].value}
                onChange={e => handleHeaderChange(key, "value", e.target.value)}
                fullWidth
              />
            </Grid>

            {/* Font Select */}
            <Grid item xs={12} md={2}>
              <CustomSelectNew
                label={"Font"}
                isRadio
                options={fontOptions}
                value={form.header[key].font}
                handleChange={e =>
                  handleHeaderChange(key, "font", e.target.value)
                }
                fullWidth
                disabled={form.header[key].key === "logo"}
                sx={{
                  backgroundColor:
                    form.header[key].key === "logo" ? "#E9E9E9" : "transparent"
                }}
              />
            </Grid>

            {/* Size Select */}
            <Grid item xs={6} md={2}>
              <CustomSelectNew
                options={sizeOptions}
                isRadio
                value={form.header[key].size}
                handleChange={e =>
                  handleHeaderChange(key, "size", e.target.value)
                }
                fullWidth
                label={"Size"}
              />
            </Grid>

            {/* Style Select */}
            <Grid item xs={6} md={2}>
              <CustomSelectNew
                options={styleOptions}
                isRadio
                value={form.header[key].style}
                handleChange={e =>
                  handleHeaderChange(key, "style", e.target.value)
                }
                fullWidth
                label={"Style"}
                disabled={form.header[key].key === "logo"}
                sx={{
                  backgroundColor:
                    form.header[key].key === "logo" ? "#E9E9E9" : "transparent"
                }}
              />
            </Grid>
          </React.Fragment>
        ))}

        {/* Currency */}
        <Grid item xs={12} md={6}>
          <InputTextMui
            label="Currency"
            value={"INR"}
            // handleChange={e =>
            //   setForm(f => ({ ...f, currency: e.target.value }))
            // }
            fullWidth
          />
        </Grid>

        {/* Place of supply */}
        <Grid item xs={12} md={6}>
          <CustomSelectNew
            label="Place of supply"
            isRadio
            options={currencyOptions}
            value={form.placeOfSupply}
            handleChange={e =>
              setForm(f => ({ ...f, placeOfSupply: e.target.value }))
            }
            fullWidth
          />
        </Grid>
      </Grid>
      {/* Receipt Detail Configurations */}
      <Box mt={4}>
        <Typography fontWeight={600} fontSize={15} mb={2}>
          Receipt detail configurations
        </Typography>
        <Grid container spacing={2}>
          {receiptConfiguration.map(opt => (
            <Grid item xs={12} sm={6} key={opt.key}>
              <FormControlLabel
                control={
                  <Switch
                    checked={!!form[opt.key]}
                    onChange={e =>
                      setForm(f => ({ ...f, [opt.key]: e.target.checked }))
                    }
                    sx={{
                      width: 42,
                      height: 26,
                      padding: 0,
                      display: "flex",
                      "& .MuiSwitch-switchBase": {
                        padding: "2px 0 0 2px",
                        transitionDuration: "300ms",
                        "&.Mui-checked": {
                          transform: "translateX(16px)",
                          color: "#fff",
                          "& + .MuiSwitch-track": {
                            backgroundColor: "#E87928",
                            opacity: 1
                          }
                        }
                      },
                      "& .MuiSwitch-thumb": {
                        boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.1)",
                        width: 22,
                        height: 22,
                        borderRadius: 11,
                        backgroundColor: "#fff"
                      },
                      "& .MuiSwitch-track": {
                        borderRadius: 13,
                        backgroundColor: "#cbd1d8",
                        opacity: 1,
                        boxSizing: "border-box",
                        transition: "background-color 500ms"
                      }
                    }}
                  />
                }
                label={opt.label}
                sx={{
                  mb: 2,
                  ml: "0.2rem",
                  "& .MuiFormControlLabel-label": { marginLeft: "8px" }
                }}
              />
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Order No / Customer Information Style */}
      <Box>
        <Typography fontWeight={600} fontSize={15} mb={2}>
          Order no / Customer information style
        </Typography>
        <Grid container spacing={2}>
          {orderNoCustomerInfo.map(field => (
            <React.Fragment key={field.key}>
              {/* Text Input */}
              <Grid item xs={12} md={6}>
                <InputTextMui
                  label={field.label}
                  value={form[field.key]}
                  onChange={e =>
                    setForm(f => ({ ...f, [field.key]: e.target.value }))
                  }
                  fullWidth
                />
              </Grid>

              {/* Font Select */}
              <Grid item xs={12} md={2}>
                <CustomSelectNew
                  options={fontOptions}
                  isRadio
                  value={form[`${field.key}Font`] || fontOptions[0].value}
                  handleChange={e =>
                    setForm(f => ({
                      ...f,
                      [`${field.key}Font`]: e.target.value
                    }))
                  }
                  fullWidth
                  label={"Font"}
                />
              </Grid>

              {/* Size Select */}
              <Grid item xs={6} md={2}>
                <CustomSelectNew
                  options={sizeOptions}
                  isRadio
                  value={form[`${field.key}Size`] || sizeOptions[0].value}
                  handleChange={e =>
                    setForm(f => ({
                      ...f,
                      [`${field.key}Size`]: e.target.value
                    }))
                  }
                  fullWidth
                  label={"Size"}
                />
              </Grid>

              {/* Style Select */}
              <Grid item xs={6} md={2}>
                <CustomSelectNew
                  options={styleOptions}
                  isRadio
                  value={form[`${field.key}Style`] || styleOptions[0].value}
                  handleChange={e =>
                    setForm(f => ({
                      ...f,
                      [`${field.key}Style`]: e.target.value
                    }))
                  }
                  fullWidth
                  label={"Style"}
                />
              </Grid>
            </React.Fragment>
          ))}
        </Grid>
      </Box>
      {/* Garment Information style */}
      <Box>
        <Typography fontWeight={600} fontSize={15} mb={2}>
          Garment Information style
        </Typography>
        <Grid container spacing={2}>
          {garmentInformationStyle.map(field => (
            <React.Fragment key={field.key}>
              {/* Text Input */}
              <Grid item xs={12} md={6}>
                <InputTextMui
                  label={field.label}
                  value={form[field.key]}
                  onChange={e => {
                    const value = e.target.value;
                    const filtered = value.replace(/[^A-Za-z\s\W]/g, "");
                    setForm(f => ({ ...f, [field.key]: filtered }));
                  }}
                  fullWidth
                />
              </Grid>

              {/* Font Select */}
              <Grid item xs={12} md={2}>
                <CustomSelectNew
                  options={fontOptions}
                  isRadio
                  value={form[`${field.key}Font`] || fontOptions[0].value}
                  handleChange={e =>
                    setForm(f => ({
                      ...f,
                      [`${field.key}Font`]: e.target.value
                    }))
                  }
                  fullWidth
                  label={"Font"}
                />
              </Grid>

              {/* Size Select */}
              <Grid item xs={6} md={2}>
                <CustomSelectNew
                  options={sizeOptions}
                  isRadio
                  value={form[`${field.key}Size`] || sizeOptions[0].value}
                  handleChange={e =>
                    setForm(f => ({
                      ...f,
                      [`${field.key}Size`]: e.target.value
                    }))
                  }
                  fullWidth
                  label={"Size"}
                />
              </Grid>

              {/* Style Select */}
              <Grid item xs={6} md={2}>
                <CustomSelectNew
                  options={styleOptions}
                  isRadio
                  value={form[`${field.key}Style`] || styleOptions[0].value}
                  handleChange={e =>
                    setForm(f => ({
                      ...f,
                      [`${field.key}Style`]: e.target.value
                    }))
                  }
                  fullWidth
                  label={"Style"}
                />
              </Grid>
            </React.Fragment>
          ))}
        </Grid>
      </Box>
      {/* Footer configurations */}
      <Box>
        <Typography fontWeight={600} fontSize={15} mb={2}>
          Footer configurations
        </Typography>
        <Grid container spacing={2}>
          {footerConfiguration.map(field => (
            <React.Fragment key={field.key}>
              {/* Text Input */}
              <Grid item xs={12} md={6}>
                <InputTextMui
                  label={field.label}
                  value={form[field.key]}
                  onChange={e =>
                    setForm(f => ({ ...f, [field.key]: e.target.value }))
                  }
                  fullWidth
                  valueType="number-positive-no-decimal"
                />
              </Grid>

              {/* Font Select */}
              <Grid item xs={12} md={2}>
                <CustomSelectNew
                  options={fontOptions}
                  isRadio
                  value={form[`${field.key}Font`] || fontOptions[0].value}
                  handleChange={e =>
                    setForm(f => ({
                      ...f,
                      [`${field.key}Font`]: e.target.value
                    }))
                  }
                  fullWidth
                  label={"Font"}
                />
              </Grid>

              {/* Size Select */}
              <Grid item xs={6} md={2}>
                <CustomSelectNew
                  options={sizeOptions}
                  isRadio
                  value={form[`${field.key}Size`] || sizeOptions[0].value}
                  handleChange={e =>
                    setForm(f => ({
                      ...f,
                      [`${field.key}Size`]: e.target.value
                    }))
                  }
                  fullWidth
                  label={"Size"}
                />
              </Grid>

              {/* Style Select */}
              <Grid item xs={6} md={2}>
                <CustomSelectNew
                  options={styleOptions}
                  isRadio
                  value={form[`${field.key}Style`] || styleOptions[0].value}
                  handleChange={e =>
                    setForm(f => ({
                      ...f,
                      [`${field.key}Style`]: e.target.value
                    }))
                  }
                  fullWidth
                  label={"Style"}
                />
              </Grid>
            </React.Fragment>
          ))}
        </Grid>
      </Box>
      <Box display="flex" gap={1}>
        {" "}
        <Typography>Term and Condition</Typography>
        <FormControlLabel
          control={
            <Switch
              checked={form.termAndCondition}
              onChange={e =>
                setForm(f => ({ ...f, termAndCondition: e.target.checked }))
              }
              sx={{
                width: 42,
                height: 26,
                padding: 0,
                display: "flex",
                "& .MuiSwitch-switchBase": {
                  padding: "2px 0 0 2px",
                  transitionDuration: "300ms",
                  "&.Mui-checked": {
                    transform: "translateX(16px)",
                    color: "#fff",
                    "& + .MuiSwitch-track": {
                      backgroundColor: "#E87928",
                      opacity: 1
                    }
                  }
                },
                "& .MuiSwitch-thumb": {
                  boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.1)",
                  width: 22,
                  height: 22,
                  borderRadius: 11,
                  backgroundColor: "#fff"
                },
                "& .MuiSwitch-track": {
                  borderRadius: 13,
                  backgroundColor: "#cbd1d8",
                  opacity: 1,
                  boxSizing: "border-box",
                  transition: "background-color 500ms"
                }
              }}
            />
          }
          label=""
          sx={{
            mb: 2,
            ml: "0.2rem",
            "& .MuiFormControlLabel-label": { marginLeft: "8px" } // space between switch and label
          }}
        />
      </Box>
      {/* Term and Condition Detail Info */}
      <Box>
        <Grid container spacing={2}>
          <React.Fragment>
            {/* Text Input */}
            <Grid item xs={12} md={6}>
              <InputTextMui
                label={"Term and Condition Detail Info"}
                value={form["termandConditionDetailInfo"]}
                onChange={e =>
                  setForm(f => ({
                    ...f,
                    termandConditionDetailInfo: e.target.value
                  }))
                }
                fullWidth
              />
            </Grid>

            {/* Font Select */}
            <Grid item xs={12} md={2}>
              <CustomSelectNew
                options={fontOptions}
                isRadio
                value={
                  form[`${"termandConditionDetailInfo"}Font`] ||
                  fontOptions[0].value
                }
                handleChange={e =>
                  setForm(f => ({
                    ...f,
                    [`${"termandConditionDetailInfo"}Font`]: e.target.value
                  }))
                }
                fullWidth
                label={"Font"}
              />
            </Grid>

            {/* Size Select */}
            <Grid item xs={6} md={2}>
              <CustomSelectNew
                options={sizeOptions}
                isRadio
                value={
                  form[`${"termandConditionDetailInfo"}Size`] ||
                  sizeOptions[0].value
                }
                handleChange={e =>
                  setForm(f => ({
                    ...f,
                    [`${"termandConditionDetailInfo"}Size`]: e.target.value
                  }))
                }
                fullWidth
                label={"Size"}
              />
            </Grid>

            {/* Style Select */}
            <Grid item xs={6} md={2}>
              <CustomSelectNew
                options={styleOptions}
                isRadio
                value={
                  form[`${"termandConditionDetailInfo"}Style`] ||
                  styleOptions[0].value
                }
                handleChange={e =>
                  setForm(f => ({
                    ...f,
                    [`${"termandConditionDetailInfo"}Style`]: e.target.value
                  }))
                }
                fullWidth
                label={"Style"}
              />
            </Grid>
          </React.Fragment>
        </Grid>
      </Box>
      <Box>
        <Grid container spacing={2}>
          {conditions.map(({ key, label }) => (
            <Grid item xs={12} md={12} key={key}>
              <InputTextMui
                label={label}
                value={form[key] || ""}
                onChange={e =>
                  setForm(f => ({
                    ...f,
                    [key]: e.target.value
                  }))
                }
                fullWidth
              />
            </Grid>
          ))}
        </Grid>
      </Box>
      <Grid item xs={12}>
        <Stack direction="row" justifyContent="flex-end" spacing={2}>
          <ButtonMui
            buttonType="secondary"
            sx={{
              minWidth: "3rem",
              borderRadius: "12px",
              height: "52px",
              width: "80px",
              background: "#fff",
              border: "2px solid black",
              color: "black"
            }}
          >
            Reset
          </ButtonMui>
          <ButtonMui buttonType="primary" sx={{ width: "80px" }}>
            Save
          </ButtonMui>
        </Stack>
      </Grid>
    </Box>
  );
};

export default Receipt;
