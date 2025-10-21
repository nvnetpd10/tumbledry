import { Box, Grid, Stack, Typography } from "@mui/material";
import { PlusCircle } from "@phosphor-icons/react";
import ButtonMui from "@saleor/components/ButtonMui";
import InputTextMui from "@saleor/components/InputTextMui";
import * as React from "react";

import TutorialManagementAddNewTutorial from "./components/TutorialManagementAddNewTutorial";
import TutorialManagementTable from "./components/TutorialManagementTable";
const TutorialManagementContainer = ({
  appSelected,
  appContent,
  setAppContent
}) => {
  const [isAddNewTutorial, setIsAddNewTutorial] = React.useState(false);
  return (
    <Stack spacing={3}>
      <Stack spacing={3}>
        {!isAddNewTutorial && (
          <Grid
            container
            gap={2}
            sx={{
              flexDirection: { xs: "column-reverse", md: "row" },
              justifyContent: "space-between"
            }}
          >
            <Grid item md={7}>
              {/* <Grid container>
                <Grid item md={2} xs={4} sx={{ paddingTop: "0.5px" }}>
                  <Typography
                    sx={{
                      fontSize: "16px",
                      fontWeight: 500,
                      backgroundColor: "#DDDFE1",
                      width: "100%",
                      height: "100%",
                      textAlign: "center",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    }}
                  >
                    Title
                  </Typography>
                </Grid>
                <Grid item md={10} xs={8}>
                  <InputTextMui
                    sx={{
                      "&.MuiOutlinedInput-root": {
                        boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
                        borderRadius: "0px" // Subtle shadow
                      }
                    }}
                    // value={updatedFormData.title}
                    // onChange={handleTitleChange}
                    borderRadius={"0px"}
                    placeholder="Write the title"
                  />
                </Grid>
              </Grid> */}
            </Grid>
            <Grid
              md={3}
              item
              sx={{
                display: "flex",
                flexDirection: "row-reverse"
              }}
            >
              <ButtonMui
                buttonType="primary"
                onClick={() => setIsAddNewTutorial(true)}
                startIcon={<PlusCircle size={25} />}
              >
                Add Tutorial
              </ButtonMui>
            </Grid>
          </Grid>
        )}
        {isAddNewTutorial ? (
          <TutorialManagementAddNewTutorial
            sx={{ width: { md: "50%" } }}
            setIsAddNewTutorial={setIsAddNewTutorial}
            appSelected={appSelected}
          />
        ) : (
          <TutorialManagementTable tableRows={appContent.tutorialManagement} />
        )}
      </Stack>
    </Stack>
  );
};

export default TutorialManagementContainer;
