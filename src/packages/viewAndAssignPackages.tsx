import { Box, Typography } from "@mui/material";
import React, { useState } from "react";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import { section } from "./data";
import { ViewAndAssignPackage } from "./components/ViewAndAssignPackage/ViewAndAssignPackage";
import Upsell from "./components/UpsellProspects/upsell";
import PackageInsight from "./components/PackageInsight/packageInsight";
import { PackagesHome } from "./packagesHome";
import { globalFonts } from "@saleor/theme.ts";

const ViewPackages = () => {
  const [selectedSection, setSelectedSection] = useState(
    section.VIEW_AND_ASSIGN_PACKAGES
  );
  const sections = [
    "View & Assign Packages",
    "Home",
    "Packages Insight & Sales",
    "Upsell Prospects"
  ];

  let content;
  switch (selectedSection) {
    case section.HOME:
      content = <PackagesHome />;
      break;
    case section.PACKAGES_INSIGHT:
      content = <PackageInsight />;
      break;
    case section.VIEW_AND_ASSIGN_PACKAGES:
      content = <ViewAndAssignPackage />;
      break;
    case section.UPSELL_PROSPECTS:
      content = <Upsell />;
      break;
    default:
      content = null;
  }

  return (
    <Box gap={2} sx={{ display: "flex", flexDirection: "column" }}>
      <Typography variant="h6" fontFamily="Poppins" fontWeight={600} fontSize={"20px"} color={"#000"} sx={{fontFamily:"poppins"}}>
        Package
      </Typography>

      <Box
        display="flex"
        flexWrap="nowrap"
        gap={1}
        mb={1}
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
                paddingY: 1.5,
                fontSize:"12px",
                fontFamily:"poppins",
                transition: "all 0.2s ease",
                ...(isSelected
                  ? {
                      backgroundColor: "rgba(231, 122, 80, 0.1)",
                      border: "1px solid rgba(231, 122, 80, 1)",
                      color: "rgba(231, 122, 80, 1)"
                    }
                  : {
                      backgroundColor: "#FFFFFF",
                      border: "1px solid rgba(176, 176, 176, 1)",
                      color: "#000000 !important",
                      "&:hover": {
                        backgroundColor: "#f5f5f5"
                      }
                    })
              }}
            >
              {section}
            </Box>
          );
        })}
      </Box>
      <Box>{content}</Box>
    </Box>
  );
};

export default ViewPackages;
