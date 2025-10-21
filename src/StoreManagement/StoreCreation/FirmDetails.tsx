import CheckSvg from "@assets/images/Check.svg";
import { Box, Typography, Stack, Grid, Button } from "@mui/material";
import InputTextMui from "@saleor/components/InputTextMui";
import CustomFileUploadButton from "@saleor/components/CustomFileUploadButton/CustomFileUploadButton";
import CustomDialogMui from "@saleor/components/CustomDialogMui/CustomDialogMui";
import CustomSelect from "@saleor/components/CustomSelect/CustomSelect";
import { DatePicker } from "@mui/x-date-pickers";
import React, { useState } from "react";
import NonGstDetails from "../components/NonGstFormData";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";

const FirmDetails = () => {
  const [firmDetailsData, setFirmDetailsData] = useState({
    firmName: "",
    firmAddress: "",
    city: "",
    state: "",
    pinCode: "",
    gstType: "Non-GST",
    firmType: "Sole Proprietorship",
    royalty: true,
    nonGst: {
      franchiseeAgreementDate: null,
      storePrelaunchDate: null,
      financeTransactionDate: null,
      crmFeesReceivingDate: null,
      gstNumber: "",
      panNumber: "",
      bankName: "",
      ifsc: "",
      bankAccount: "",
      chequeImage: "", // ✅ added
      agreementDoc: "",
      transactionNo: "",
      crmFees: "",
      royaltyPercentage: ""
    }
  });
  const handleChange = (field: string, value: any) => {
    setFirmDetailsData(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const handleGstTypeChange = (type: string) => {
    setFirmDetailsData(prev => ({
      ...prev,
      gstType: type
    }));
  };

  const handleNestedChange = (section, field, value) => {
    setFirmDetailsData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };
  return (
    <Box gap={2} sx={{ display: "flex", flexDirection: "column" }}>
      <Typography
        variant="h6"
        fontFamily="Poppins"
        fontSize={16}
        fontWeight={500}
      >
        Firm Details
      </Typography>

      <Grid container spacing={2}>
        <Grid item xs={12}>
          <InputTextMui
            name="firmName"
            label="Firm Name"
            placeholder="XYZ"
            fullWidth
            value={firmDetailsData.firmName}
            onChange={e => handleChange("firmName", e.target.value)}
            disabled
            labelProps={{
              color: "#323130",
              mb: "8px"
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <InputTextMui
            name="firmAddress"
            label="Firm Address"
            placeholder="XYZ"
            fullWidth
            labelProps={{
              color: "#323130",
              mb: "8px"
            }}
            value={firmDetailsData.firmAddress}
            onChange={e => handleChange("firmAddress", e.target.value)}
            disabled
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <InputTextMui
            name="city"
            label="City"
            placeholder="--"
            fullWidth
            labelProps={{
              color: "#323130",
              mb: "8px"
            }}
            value={firmDetailsData.city}
            onChange={e => handleChange("city", e.target.value)}
            disabled
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <InputTextMui
            name="state"
            label="State"
            placeholder="--"
            fullWidth
            labelProps={{
              color: "#323130",
              mb: "8px"
            }}
            value={firmDetailsData.state}
            onChange={e => handleChange("state", e.target.value)}
            disabled
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <InputTextMui
            name="pinCode"
            label="Pin Code"
            placeholder="--"
            fullWidth
            labelProps={{
              color: "#323130",
              mb: "8px"
            }}
            value={firmDetailsData.pinCode}
            onChange={e => handleChange("pinCode", e.target.value)}
            disabled
          />
        </Grid>

        <Grid item xs={12}>
          <Typography mb={1} fontFamily="Poppins" color="#323130">
            Firm GST Registration Type
          </Typography>
          <Stack direction="row" spacing={2} width="100%">
            {["GST", "Non-GST", "Composite GST"].map(type => {
              const isSelected = firmDetailsData.gstType === type;
              return (
                <Grid item xs={6} sm={4} key={type}>
                  <Box
                    onClick={() => handleGstTypeChange(type)}
                    sx={{
                      flex: 1,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 400,
                      cursor: "pointer",
                      textAlign: "center",
                      paddingY: 1.5,
                      transition: "all 0.2s ease",
                      height: "55px",
                      borderRadius: "8.58px",
                      fontSize: { xs: "12px", sm: "14px" },
                      ...(isSelected
                        ? {
                            backgroundColor: "rgba(231, 122, 80, 0.1)",
                            border: "1px solid rgba(231, 122, 80, 1)",
                            color: "black"
                          }
                        : {
                            backgroundColor: "#FFFFFF",
                            border: "1px solid #D1D1D1",
                            color: "#18181B",
                            fontWeight: "400"
                          })
                    }}
                  >
                    {type}
                  </Box>
                </Grid>
              );
            })}
          </Stack>
        </Grid>

        {/* {firmDetailsData.gstType === "Non-GST" ? (
          <NonGstDetails
            firmType={firmDetailsData.firmType}
            setFirmType={val => handleChange("firmType", val)}
            royalty={firmDetailsData.royalty}
            setRoyalty={val => handleChange("royalty", val)}
            data={firmDetailsData.nonGst}
            onChange={(field, value) =>
              handleNestedChange("nonGst", field, value)
            }
          />
        ) : (
          <Grid item xs={12}>
            <Typography color="text.secondary">
              {firmDetailsData.gstType === "GST"
                ? "GST selected. Please proceed as per GST rules."
                : "Composite GST selected. Please proceed accordingly."}
            </Typography>
          </Grid>
        )} */}

        <NonGstDetails
          firmType={firmDetailsData.firmType}
          setFirmType={val => handleChange("firmType", val)}
          royalty={firmDetailsData.royalty}
          setRoyalty={val => handleChange("royalty", val)}
          data={firmDetailsData.nonGst}
          onChange={(field, value) =>
            handleNestedChange("nonGst", field, value)
          }
        />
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
                border: "1px solid black",
                color: "black",
                fontWeight: 600
              }}
            >
              Reset
            </ButtonMui>
            <ButtonMui
              buttonType="primary"
              sx={{ width: "80px", fontWeight: 600 }}
            >
              Save
            </ButtonMui>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
};

export default FirmDetails;
