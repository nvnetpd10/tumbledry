import { useTheme } from "@material-ui/core/styles";
import { Box, Grid, Stack, Tab, Tabs, Typography } from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { tabsClasses } from "@mui/material/Tabs";
import CustomSelect from "@saleor/components/CustomSelect/CustomSelect";
import * as React from "react";

import BeforeAfterGalleryContainer from "./components/BeforeAfterImageGallery/BeforeAfterImageGalleryContainer";
import DocumentSection from "./components/DocumentSection";
import MobileAppContentRouteLabel from "./components/MobileAppContentRouteLabel";
import PromotionalMessageConfigurationContainer from "./components/PromotionalMessageConfiguration/PromotionalMessageConfigurationContainer";
import TutorialManagementContainer from "./components/TutorialManagement/TutorialManagementContainer";
import mobileAppContent from "./mobileAppContent.json";
import { sectionNames } from "@saleor/intl";
import { WindowTitle } from "@saleor/components/WindowTitle";
import { useIntl } from "react-intl";



interface Menu {
  title: string;
  content: string;
}

interface AppContent {
  app: string;
  menus: Menu[];
  tutorialManagement?: [];
  beforeAfterImages?: [];
}
const theme = createTheme({
  palette: {
    primary: {
      main: "#A8C820" // Set the custom color as the primary theme color
    }
  }
});
const TabPanel = ({ children, value, index, ...other }) => (
  <Box
    role="tabpanel"
    hidden={value !== index}
    id={`tabpanel-${index}`}
    aria-labelledby={`tab-${index}`}
    {...other}
  >
    {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
  </Box>
);

const a11yProps = index => ({
  id: `tab-${index}`,
  "aria-controls": `tabpanel-${index}`
});
const MobileAppContentContainer: React.FC = () => {
  const [value, setValue] = React.useState(0);
  const [appSelected, setAppSelected] = React.useState<string>("Runner App");
  const [appContent, setAppContent] = React.useState<AppContent | null>(null);
  const intl = useIntl();

  const theme = useTheme();
  React.useEffect(() => {
    const selectedApp = mobileAppContent.apps.find(
      (app: AppContent) => app.app === appSelected
    );
    if (selectedApp) {
      setAppContent({ ...selectedApp });
      setValue(0);
    }
  }, [appSelected]);
  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(Number(newValue));
  };
  return (
    <>
    <WindowTitle title={intl.formatMessage(sectionNames.mobileApp)} />
    <Stack spacing={3} mb={10}>
      <MobileAppContentRouteLabel />
      <Grid container sx={{ width: { md: "50%" } }}>
        <Grid item md={3} xs={4} sx={{ paddingTop: "0.5px" }}>
          <Typography
            sx={{
              fontSize: "16px",
              fontWeight: 500,
              backgroundColor: "#A8C820",
              width: "100%",
              height: "100%",
              textAlign: "center",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            Mobile app
          </Typography>
        </Grid>
        <Grid item md={9} xs={8}>
          <CustomSelect
            sx={{
              "&.MuiOutlinedInput-root": {
                boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
                borderRadius: "0px" // Subtle shadow
              },
              backgroundColor: "white"
            }}
            borderRadius={"0px"}
            options={mobileAppContent.apps.map((app: AppContent) => app.app)}
            value={appSelected}
            onChange={(e: React.ChangeEvent<{ value: unknown }>) =>
              setAppSelected(e.target.value as string)
            }
          />
        </Grid>
      </Grid>
      <ThemeProvider theme={theme}>
        <Box sx={{ width: "100%" }}>
          <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
            <Tabs
              value={value}
              onChange={handleChange}
              variant="scrollable"
              scrollButtons
              aria-label="scrollable auto tabs example"
              indicatorColor="primary"
              textColor="primary"
              allowScrollButtonsMobile
              sx={{
                [`& .${tabsClasses.scrollButtons}`]: {
                  display: { xs: "flex", md: "none" }, // Show buttons on mobile, hide on desktop
                  "&.Mui-disabled": { opacity: 0.3 }
                }
              }}
            >
              <Tab label="Content" {...a11yProps(0)} />
              <Tab
                label="Promotional Message Configuration"
                {...a11yProps(1)}
              />

              {appContent?.tutorialManagement && (
                <Tab label="Tutorials Management" {...a11yProps(2)} />
              )}
              {appContent?.beforeAfterImages && (
                <Tab label="Before-After Pics" {...a11yProps(3)} />
              )}
            </Tabs>
          </Box>
          <TabPanel value={value} index={0}>
            <DocumentSection
              appSelected={appSelected}
              appContent={appContent}
              setAppContent={setAppContent}
            />
          </TabPanel>
          <TabPanel value={value} index={1}>
            <PromotionalMessageConfigurationContainer
              appSelected={appSelected}
              appContent={appContent}
              setAppContent={setAppContent}
            />
          </TabPanel>
          {appContent?.tutorialManagement && (
            <TabPanel value={value} index={2}>
              <TutorialManagementContainer
                appSelected={appSelected}
                appContent={appContent}
                setAppContent={setAppContent}
              />
            </TabPanel>
          )}

          {appContent?.beforeAfterImages && (
            <TabPanel value={value} index={3}>
              <BeforeAfterGalleryContainer
                appSelected={appSelected}
                appContent={appContent}
                setAppContent={setAppContent}
              />
            </TabPanel>
          )}
        </Box>
      </ThemeProvider>
    </Stack>
    </>
  );
};

export default MobileAppContentContainer;
