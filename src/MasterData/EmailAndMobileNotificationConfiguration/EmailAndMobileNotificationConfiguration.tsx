import { Box, Stack, Tab, Tabs, Typography, useTheme } from "@mui/material";
import SelectStore from "@saleor/components/SelectStore";
import useUser from "@saleor/hooks/useUser.ts";
import { isUserAdmin } from "@saleor/misc";
import React, { FC, useState } from "react";

import EmailNotification from "../components/EmailNotification";
import MobileNotification from "../components/MobileNotification";
import WhatsAppNotification from "../components/WhatsAppNotification";

const notificationConfigurationOptions = [
  {
    name: "Email Notification",
    query: "emailNotification"
  },
  {
    name: "Mobile Notification",
    query: "mobileNotification"
  },
  {
    name: "WhatsApp Notification",
    query: "whatAppNotification"
  }
];

const EmailAndMobileNotificationConfiguration: FC = () => {
  const theme = useTheme();
  const { user } = useUser();
  const isAdmin = isUserAdmin(user) || false;
  const [selectedStore, setSelectedStore] = useState<string>("");

  const [
    notificationConfigurationType,
    setNotificationConfigurationType
  ] = useState<string>(notificationConfigurationOptions[0]?.query);

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setNotificationConfigurationType(newValue);
  };

  const renderScreen = (name: string) => {
    switch (name) {
      case "whatAppNotification":
        return <WhatsAppNotification />;
      case "mobileNotification":
        return <MobileNotification />;
      default:
        return <EmailNotification />;
    }
  };

  return (
    <Stack spacing={3}>
      <Typography
        variant="h2"
        sx={{ fontSize: "32px", fontWeight: 700, marginBottom: 1 }}
      >
        Email and Mobile Notification Configuration
      </Typography>
      {/* {isAdmin ? (
        <SelectStore
          selectedStore={selectedStore}
          setSelectedStore={setSelectedStore}
        />
      ) : (
        <></>
      )} */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "start",
          borderRadius: 1
        }}
      >
        <Tabs
          value={notificationConfigurationType}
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
              columnGap: "0.5rem",
              [theme.breakpoints.down("md")]: {
                overflowX: "auto"
              }
            }
          }}
        >
          {notificationConfigurationOptions?.map((item, index) => (
            <Tab key={item?.name} label={item?.name} value={item?.query} />
          ))}
        </Tabs>
      </Box>
      {renderScreen(notificationConfigurationType)}
    </Stack>
  );
};

export default EmailAndMobileNotificationConfiguration;
