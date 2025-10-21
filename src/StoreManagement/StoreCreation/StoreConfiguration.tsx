import CheckSvg from "@assets/images/Check.svg";
import {
  Box,
  Typography,
  Stack,
  Grid,
  Button,
  FormControlLabel,
  Radio,
  RadioGroup,
  Switch
} from "@mui/material";
import InputTextMui from "@saleor/components/InputTextMui";
import CustomFileUploadButton from "@saleor/components/CustomFileUploadButton/CustomFileUploadButton";
import CustomDialogMui from "@saleor/components/CustomDialogMui/CustomDialogMui";
import CustomSelect from "@saleor/components/CustomSelect/CustomSelect";
import { DatePicker } from "@mui/x-date-pickers";
import React, { useState } from "react";
import NonGstDetails from "../components/NonGstFormData";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import FirmDetails from "./FirmDetails";
import MachineDetails from "./MachineDetails";
import StoreContactDetails from "./StoreContactDetails";
import StoreSlotConfiguration from "./components/StoreSlotConfiguration";
import QrTagConfigurationPage from "./components/QrTagConfiguration/QrTagConfigurations";
import Order from "./components/Order/Order";
import Receipt from "./components/Receipt/Receipt";
import DefaultTax from "./components/DefaultTax/DefaultTax";
const StoreConfiguration = () => {
  const [selectedSection, setSelectedSection] = useState("Store Information");
  const [selectedSubSection, setSelectedSubSection] = useState(
    "Store Contact Details"
  );

  const sections = [
    "Store Information",
    "Store Slot Configuration",
    "Order",
    "Receipt",
    "QR tag",
    "Default Tax Rate"
  ];

  const subSections = [
    "Store Contact Details",
    "Firm Details",
    "Machine Details"
  ];

  return (
    <Box>
      {/* Main Sections */}
      <Box
        display="flex"
        flexWrap="nowrap"
        gap={1}
        mb={3}
        flexDirection={{ xs: "column", sm: "row" }}
      >
        {sections.map(section => {
          const isSelected = selectedSection === section;

          return (
            // <ButtonMui
            //   key={section}
            //   buttonType={isSelected ? "primary" : "secondary"}
            //   variant={isSelected ? "contained" : "outlined"}
            //   onClick={() => setSelectedSection(section)}
            //   sx={{
            //     fontSize: { xs: "13px", sm: "12px" },
            //     height: "52px",
            //     width: { xs: "100%", sm: "12rem" },
            //     borderRadius: "12px",
            //     fontWeight: 600,
            //     ...(isSelected
            //       ? {
            //           backgroundColor: "rgba(231, 122, 80, 0.1)",
            //           border: "1px solid rgba(231, 122, 80, 1)",
            //           color: "rgba(231, 122, 80, 1)"
            //         }
            //       : {
            //           backgroundColor: "#FFFFFF",
            //           border: "2px solid black"
            //         })
            //   }}
            // >
            //   {section}
            // </ButtonMui>
            <Box
              key={section}
              onClick={() => setSelectedSection(section)}
              sx={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "12px",
                fontWeight: 600,
                cursor: "pointer",
                textAlign: "center",
                paddingY: 1.5,
                fontSize: "12px",
                transition: "all 0.2s ease",
                ...(isSelected
                  ? {
                      backgroundColor: "rgba(231, 122, 80, 0.1)",
                      border: "1px solid rgba(231, 122, 80, 1)",
                      color: "rgba(231, 122, 80, 1)"
                    }
                  : {
                      backgroundColor: "#FFFFFF",
                      border: "2px solid black",
                      color: "black"
                    })
              }}
            >
              {section}
            </Box>
          );
        })}
      </Box>

      {/* Sub Sections */}
      {selectedSection === "Store Information" ? (
        <Box
          display="flex"
          flexWrap="wrap"
          gap={2}
          mb={3}
          flexDirection={{ xs: "column", sm: "row" }}
        >
          {subSections.map(subSection => {
            const isSelected = selectedSubSection === subSection;

            return (
              // <ButtonMui
              //   key={subSection}
              //   buttonType={isSelected ? "primary" : "secondary"}
              //   variant={isSelected ? "contained" : "outlined"}
              //   onClick={() => setSelectedSubSection(subSection)}
              //   sx={{
              //     fontSize: { xs: "13px", sm: "12px" },
              //     height: "40px",
              //     width: { xs: "100%", sm: "373px" },
              //     borderRadius: "16px",
              //     fontWeight: 600,
              //     ...(isSelected
              //       ? {}
              //       : {
              //           backgroundColor: "#FFFFFF",
              //           border: "2px solid black"
              //         })
              //   }}
              // >
              //   {subSection}
              // </ButtonMui>
              <Box
                key={subSection}
                onClick={() => setSelectedSubSection(subSection)}
                sx={{
                  flex: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "12px",
                  textAlign: "center",
                  fontWeight: 600,
                  cursor: "pointer",
                  paddingY: 1.5,
                  fontSize: "12px",
                  transition: "all 0.2s ease",
                  ...(isSelected
                    ? {
                        backgroundColor: "rgba(231, 122, 80, 0.1)",
                        border: "1px solid rgba(231, 122, 80, 1)",
                        color: "rgba(231, 122, 80, 1)"
                      }
                    : {
                        backgroundColor: "#FFFFFF",
                        border: "2px solid black",
                        color: "black"
                      })
                }}
              >
                {subSection}
              </Box>
            );
          })}
        </Box>
      ) : (
        <></>
      )}

      {selectedSection === "Store Information" &&
        selectedSubSection === "Firm Details" && <FirmDetails />}
      {selectedSection === "Store Information" &&
        selectedSubSection === "Machine Details" && <MachineDetails />}
      {selectedSection === "Store Information" &&
        selectedSubSection === "Store Contact Details" && (
          <StoreContactDetails />
        )}

      {selectedSection === "Store Slot Configuration" && (
        <StoreSlotConfiguration />
      )}
      {selectedSection === "QR tag" && <QrTagConfigurationPage />}
      {selectedSection === "Receipt" && <Receipt />}
      {selectedSection === "Default Tax Rate" && <DefaultTax />}
      {selectedSection === "Order" && <Order />}
    </Box>
  );
};

export default StoreConfiguration;
