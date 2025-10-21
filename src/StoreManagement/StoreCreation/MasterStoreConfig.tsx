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
import StoreConfiguration from "./components/StoreConfiguration";
import QrTagConfigurationPage from "./components/QrTagConfiguration/QrTagConfigurations";
import Order from "./components/Order/Order";
import Receipt from "./components/Receipt/Receipt";
import DefaultTax from "./components/DefaultTax/DefaultTax";
const MasterStoreConfig = () => {
  const [selectedSection, setSelectedSection] = useState("Store Configuration");
  

  const sections = [
    "Store Configuration",
    "Order",
    "Receipt",
    "QR tag",
    "Default Tax Rate",
    "Customer at Risk",
    "Challan"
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
                fontSize: "12px",
                cursor: "pointer",
                textAlign: "center",
                color: 'rgba(0, 0, 0, 1)',
                paddingY: 1.5,
                transition: "all 0.2s ease",
                ...(isSelected
                  ? {
                      backgroundColor: "rgba(231, 122, 80, 0.1)",
                      border: "1px solid rgba(231, 122, 80, 1)",
                      color: "rgba(231, 122, 80, 1)"
                    }
                  : {
                      backgroundColor: "#FFFFFF",
                      border: "2px solid black"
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

      {selectedSection === "Store Configuration" && (
        <StoreConfiguration />
      )}
      {selectedSection === "QR tag" && <QrTagConfigurationPage />}
      {selectedSection === "Receipt" && <Receipt />}
      {selectedSection === "Default Tax Rate" && <DefaultTax />}
      {selectedSection === "Order" && <Order />}
    </Box>
  );
};

export default MasterStoreConfig;
