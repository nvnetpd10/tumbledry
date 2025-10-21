import { Box, Grid, Stack, Typography } from "@mui/material";
import { PlusCircle } from "@phosphor-icons/react";
import ButtonMui from "@saleor/components/ButtonMui";
import InputTextMui from "@saleor/components/InputTextMui";
import * as React from "react";

import PromotionalMessageConfigurationAddNewMessage from "./components/PromotionalMessageConfigurationAddNewMessage";
import PromotionalMessageConfigurationTable from "./components/PromotionalMessageConfigurationTable";
const PromotionalMessageConfigurationContainer = ({
  appSelected,
  appContent,
  setAppContent
}) => {
  const [isAddNewMessage, setIsAddNewMessage] = React.useState(false);
  return (
    <Stack spacing={3}>
      <Stack spacing={3}>
        {!isAddNewMessage && (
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
                onClick={() => setIsAddNewMessage(true)}
                startIcon={<PlusCircle size={25} />}
              >
                Add Promotional Message
              </ButtonMui>
            </Grid>
          </Grid>
        )}
        {isAddNewMessage ? (
          <PromotionalMessageConfigurationAddNewMessage
            sx={{ width: { md: "50%" } }}
            setIsAddNewMessage={setIsAddNewMessage}
            appSelected={appSelected}
          />
        ) : (
          <PromotionalMessageConfigurationTable
            tableRows={appContent.promotionalMessageConfiguration}
          />
        )}
      </Stack>
    </Stack>
  );
};

export default PromotionalMessageConfigurationContainer;
