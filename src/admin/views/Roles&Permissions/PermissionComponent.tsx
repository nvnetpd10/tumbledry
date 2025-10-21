import { Box, Stack, Tab, Tabs, Typography, useTheme } from "@mui/material";
import React from "react";
import FilterSelectButton from "@saleor/components/FilterSelectButton/FilterSelectButton";
import PermissionsTable from "./PermissionTable";
import useRouter from "use-react-router";
import { parse } from "qs";

const PermissionComponent = () => {
  const theme = useTheme();
  const { location } = useRouter();
  const qs = parse(location.search.substr(1));
  const [value, setValue] = React.useState(0);
  const filterValue = qs?.filter;

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };
  return (
    <Box>
      <Typography
        variant="h2"
        sx={{ fontSize: "32px", fontWeight: 700, marginBottom: 1 }}
      >
        Set Permissions
      </Typography>
      <Stack
        direction={"row"}
        justifyContent={"start"}
        alignItems={"center"}
        spacing={4}
        sx={{
          marginBottom: "1rem",
          marginTop: "1rem",
          width: "fit-content",
          [theme.breakpoints.down("md")]: {
            flexDirection: "column",
            alignItems: "start"
          }
        }}
      >
        <FilterSelectButton
          filterKey={"role_type"}
          label={"Role Type"}
          defaultValue={filterValue}
          menuItems={[
            "All",
            "Sub Admin A",
            "Sub Admin B",
            "Franchise Owner",
            "RSM",
            "TSM",
            "Store Manager",
            "Finance Dept"
          ]}
          setFilterObject={() => {}}
          handleApply={() => {}}
        />
        <Typography
          variant="body1"
          sx={{
            fontSize: "1rem",
            margin:"1rem 0",
            [theme.breakpoints.down("md")]: {
              marginLeft: "0 !important",
              marginTop: "0.5rem !important"
            }
          }}
        >
          System Access : Admin portal , Store Portal
        </Typography>
      </Stack>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "start",
          borderRadius: 1
        }}
      >
        <Tabs
          value={value}
          onChange={handleChange}
          sx={{
            "& .MuiTabs-indicator": {
              display: "none" // Hides the default indicator
            },
            "& .MuiTab-root": {
              textTransform: "none", // Prevents text capitalization
              border: "1px solid #ddd",
              borderRadius: "4px",
              minWidth: "150px",
              fontWeight: 600,
              fontSize: "0.9rem"
            },
            "& .Mui-selected": {
              backgroundColor: "#A8C820", // Selected tab background
              color: "#fff !important"
            },
            "& .MuiTabs-flexContainer": {
              [theme.breakpoints.down("md")]: {
                overflowX: "auto"
              }
            }
          }}
        >
          <Tab label="Admin Portal Permissions" />
          <Tab label="Store Portal Permissions" />
        </Tabs>
      </Box>
      <PermissionsTable />
    </Box>
  );
};

export default PermissionComponent;
