import React, { useState } from "react";
import {
  Grid,
  Stack,
  Typography,
  Button,
  InputAdornment,
  Box
} from "@mui/material";
import InputTextMui from "@saleor/components/InputTextMui";
import CustomFileUploadButton from "@saleor/components/CustomFileUploadButton/CustomFileUploadButton";
import { UploadSimple } from "@phosphor-icons/react/dist/icons/UploadSimple";
import CustomDatePicker from "@saleor/components/CustomDatePicker/CustomDatePicker";
import moment from "moment";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import { CalendarBlank } from "@phosphor-icons/react";

const NonGst = ({
  firmType,
  setFirmType,
  royalty,
  setRoyalty,
  data,
  onChange
}: {
  firmType: string;
  setFirmType: (type: string) => void;
  royalty: boolean;
  setRoyalty: (val: boolean) => void;
  data: any;
  onChange: (field: string, value: any) => void;
}) => {
  const handleChequeImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onChange("chequeImage", file.name); // ✅ update parent state
    }
  };

  const handleAgreementDocUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onChange("agreementDoc", file.name); // ✅ update parent state
    }
  };

  return (
    <>
      <Grid item xs={12} md={6}>
        <InputTextMui
          name="gstNumber"
          label="GST Number"
          placeholder="--"
          fullWidth
          value={data.gstNumber}
          onChange={e => onChange("gstNumber", e.target.value)}
          labelProps={{
            color: "#323130",
            mb: "8px"
          }}
          sx={{
            color: "#000"
          }}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <InputTextMui
          name="panNumber"
          label="Firm PAN Number"
          placeholder="XYZ(FOFO)"
          fullWidth
          value={data.panNumber}
          onChange={e => onChange("panNumber", e.target.value)}
          labelProps={{
            color: "#323130",
            mb: "8px"
          }}
          sx={{
            color: "#000"
          }}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <InputTextMui
          name="bankName"
          label="Bank Name"
          value={data.bankName}
          onChange={e => onChange("bankName", e.target.value)}
          placeholder="--"
          fullWidth
          labelProps={{
            color: "#323130",
            mb: "8px"
          }}
          sx={{
            color: "#000"
          }}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <InputTextMui
          name="ifsc"
          label="Bank Branch IFSC Code"
          placeholder="XYZ(FOFO)"
          fullWidth
          value={data.ifsc}
          onChange={e => onChange("ifsc", e.target.value)}
          labelProps={{
            color: "#323130",
            mb: "8px"
          }}
          sx={{
            color: "#000"
          }}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <InputTextMui
          name="bankAccount"
          label="Bank Account Number"
          placeholder="--"
          fullWidth
          value={data.bankAccount}
          onChange={e => onChange("bankAccount", e.target.value)}
          labelProps={{
            color: "#323130",
            mb: "8px"
          }}
          sx={{
            color: "#000"
          }}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <Typography mb={1} fontFamily="Poppins" color="#323130">
          Upload Cancelled Cheque Image
        </Typography>
        <Box
          sx={{
            position: "relative",
            borderRadius: "8px",
            width: "100%",
            height: "52px",
            border: "1px solid #D1D1D1",
            display: "flex",
            alignItems: "center",
            overflow: "hidden"
          }}
        >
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
            {data.chequeImage || ""}
          </Typography>
          <Button
            component="label"
            sx={{
              position: "absolute",
              right: 8,
              top: "50%",
              transform: "translateY(-50%)",
              color: "#E77A50",
              textTransform: "none",
              height: "36px",
              borderRadius: "8px",
              fontSize: "16px",
              minWidth: "85px",
              px: 2,
              fontWeight: 600,
              boxShadow: "none",
              fontFamily: "Poppins"
            }}
          >
            UPLOAD
            <input
              hidden
              accept="image/*"
              type="file"
              name="chequeImage"
              onChange={handleChequeImageUpload}
            />
          </Button>
        </Box>
      </Grid>

      <Grid item xs={12} md={6}>
        <Typography mb={1} fontFamily="Poppins" color="#323130">
          Franchisee Agreement Date
        </Typography>
        <CustomDatePicker
          value={data.franchiseeAgreementDate}
          onChange={val => onChange("franchiseeAgreementDate", val)}
          componentsProps={{
            actionBar: {
              actions: []
            }
          }}
          inputProps={{
            readOnly: true
          }}
          InputLabelProps={{
            shrink: true
          }}
          inputFormat="DD-MM-YYYY"
          clearable
          iconProps={{ icon: <CalendarBlank size={24} color="#000000" /> }}
          maxDate={moment().format("YYYY-MM-DD")}
          textFieldProps={{
            sx: {
              borderRadius: "12px"
            }
          }}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <Typography mb={1} fontFamily="Poppins" color="#323130">
          Franchisee Agreement Document
        </Typography>
        <Box
          sx={{
            position: "relative",
            borderRadius: "8px",
            width: "100%",
            height: "52px",
            border: "1px solid #D1D1D1",
            display: "flex",
            alignItems: "center",
            overflow: "hidden"
          }}
        >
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
            {data.agreementDoc || ""}
          </Typography>
          <Button
            component="label"
            sx={{
              position: "absolute",
              right: 8,
              top: "50%",
              transform: "translateY(-50%)",
              color: "#E77A50",
              textTransform: "none",
              height: "36px",
              borderRadius: "8px",
              fontSize: "16px",
              minWidth: "85px",
              px: 2,
              fontWeight: 600,
              boxShadow: "none",
              fontFamily: "Poppins"
            }}
          >
            UPLOAD
            <input
              hidden
              accept=".pdf,.doc,.docx"
              type="file"
              name="agreementDoc"
              onChange={handleAgreementDocUpload}
            />
          </Button>
        </Box>
      </Grid>

      <Grid item xs={12} md={6}>
        <Typography mb={1} fontFamily="Poppins" color="#323130">
          Store Pre-launch Date
        </Typography>
        <CustomDatePicker
          value={data.storePrelaunchDate}
          onChange={val => onChange("storePrelaunchDate", val)}
          componentsProps={{
            actionBar: {
              actions: []
            }
          }}
          inputProps={{
            readOnly: true
          }}
          InputLabelProps={{
            shrink: true
          }}
          inputFormat="DD-MM-YYYY"
          clearable
          iconProps={{ icon: <CalendarBlank size={24} color="#000000" /> }}
          maxDate={moment().format("YYYY-MM-DD")}
          textFieldProps={{
            sx: {
              borderRadius: "12px"
            }
          }}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <Typography mb={1} fontFamily="Poppins" color="#323130">
          Store Territory
        </Typography>
        <Box
          sx={{
            position: "relative",
            background: "#E9E9E9",
            borderRadius: "12px",
            width: "100%",
            height: "54px",
            border: "1px solid #D1D1D1",
            display: "flex",
            alignItems: "center",
            overflow: "hidden"
          }}
        >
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
            Auto filled same link which is sent to partner
          </Typography>
          <Button
            component="label"
            sx={{
              position: "absolute",
              right: 8,
              top: "50%",
              transform: "translateY(-50%)",
              color: "#E77A50",
              textTransform: "none",
              height: "36px",
              borderRadius: "8px",
              fontSize: "16px",
              minWidth: "85px",
              fontFamily: "Poppins",
              px: 2,
              fontWeight: 600,
              boxShadow: "none"
            }}
          >
            VIEW
          </Button>
        </Box>
      </Grid>

      <Grid item xs={12}>
        <Typography
          sx={{ marginBottom: "-17px" }}
          fontFamily="Poppins"
          color="#323130"
        >
          Type of Firm
        </Typography>
        <Grid container spacing={2} mt={1}>
          {["Sole Proprietorship", "Partnership", "Private Ltd", "LLP"].map(
            type => {
              const isSelected = firmType === type;
              return (
                <Grid item xs={6} sm={3} key={type}>
                  <Box
                    onClick={() => setFirmType(type)}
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
                      fontSize: { xs: "12px", sm: "14px" },
                      height: "55px",
                      borderRadius: "8.58px",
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
            }
          )}
        </Grid>
      </Grid>

      <Grid item xs={12} md={6}>
        <InputTextMui
          name="finance"
          label="Finance to do 1 Rs. Transaction in partner account"
          placeholder="--"
          fullWidth
          value={data.finance}
          onChange={e => onChange("finance", e.target.value)}
          labelProps={{
            color: "#323130",
            mb: "8px"
          }}
          sx={{
            color: "#000"
          }}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <InputTextMui
          name="transactionNo"
          label="Transaction No."
          placeholder="--"
          fullWidth
          value={data.transactionNo}
          onChange={e => onChange("transactionNo", e.target.value)}
          labelProps={{
            color: "#323130",
            mb: "8px"
          }}
          sx={{
            color: "#000"
          }}
        />
      </Grid>

      <Grid item xs={12} md={6}>
        <Typography mb={1} fontFamily="Poppins" color="#323130">
          CRM Fees receiving date (to come from tally)
        </Typography>
        <CustomDatePicker
          value={data.crmFeesReceivingDate}
          onChange={val => onChange("crmFeesReceivingDate", val)}
          componentsProps={{
            actionBar: {
              actions: []
            }
          }}
          inputProps={{
            readOnly: true
          }}
          InputLabelProps={{
            shrink: true
          }}
          inputFormat="DD-MM-YYYY"
          clearable
          iconProps={{ icon: <CalendarBlank size={24} color="#000000" /> }}
          maxDate={moment().format("YYYY-MM-DD")}
          textFieldProps={{
            sx: {
              borderRadius: "12px"
            }
          }}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <InputTextMui
          name="crmFees"
          label="CRM Fees"
          value={data.crmFees}
          backendValue={data.crmFees}
          onChange={e => onChange("crmFees", e.target.value)}
          placeholder="Auto filled (to come from tally)"
          fullWidth
          labelProps={{
            color: "#323130",
            mb: "8px"
          }}
          sx={{
            color: "#000"
          }}
        />
      </Grid>

      <Grid item xs={12} md={6}>
        <Typography mb={1} fontFamily="Poppins" color="#323130">
          Royalty to be taken
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={6}>
            <Box
              onClick={() => setRoyalty(true)}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "12px",
                height: "52px",
                fontWeight: 400,
                cursor: "pointer",
                textAlign: "center",
                paddingY: 1.5,
                transition: "all 0.2s ease",
                fontSize: { xs: "12px", sm: "14px" },
                ...(royalty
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
              Yes
            </Box>
          </Grid>
          <Grid item xs={6}>
            <Box
              onClick={() => setRoyalty(false)}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "12px",
                fontWeight: 400,
                cursor: "pointer",
                textAlign: "center",
                height: "52px",
                paddingY: 1.5,
                transition: "all 0.2s ease",
                fontSize: { xs: "12px", sm: "14px" },
                ...(!royalty
                  ? {
                      backgroundColor: "rgba(231, 122, 80, 0.1)",
                      border: "1px solid rgba(231, 122, 80, 1)",
                      color: "black"
                    }
                  : {
                      backgroundColor: "#FFFFFF",
                      border: "1px solid #D1D1D1",
                      color: "black"
                    })
              }}
            >
              No
            </Box>
          </Grid>
        </Grid>
      </Grid>

      <Grid item xs={12} md={6}>
        <InputTextMui
          name="royaltyPercentage"
          label="Royalty Percentage"
          value={data.royaltyPercentage}
          onChange={e => onChange("royaltyPercentage", e.target.value)}
          placeholder="Enter"
          fullWidth
          labelProps={{
            color: "#323130",
            mb: "8px"
          }}
          sx={{
            color: "#000",
            "& .MuiInputBase-input::placeholder": {
              fontFamily: "Poppins", // your font family
              fontSize: "16px",
              color: "rgba(102, 102, 102, 0.4) !important",
              fontWeight: 400
            }
          }}
          endAdornment={
            <InputAdornment position="end">
              <Typography color={"black"} fontFamily="Poppins">
                %
              </Typography>
            </InputAdornment>
          }
        />
      </Grid>
    </>
  );
};

export default NonGst;
