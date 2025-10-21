import React, { FC, useState } from "react";
import { Box, Grid, Typography, Paper, IconButton } from "@mui/material";
import AntSwitchMui from "@saleor/components/AntSwitch/AntSwitchMui";
import { WhatsappLogo, CaretDown } from "@phosphor-icons/react";

const WhatsappNotification: FC = () => {

  const [enableAll, setEnableAll] = useState<boolean>(true);
  const [enable, setEnable] = useState<boolean>(true);

  const handleEnableAll = () => {
    setEnableAll((prev) => !prev);
  };

  const handleEnable = () => {
    setEnable((prev) => !prev);
  };

  return (
    <div>
      <Box>
        <Box sx={{ mb: 2 }}>
          <Box>
            <Box sx={{ display: "flex", alignItems: "center", mb: 0.5 }}>
              <AntSwitchMui checked={enableAll} onChange={handleEnableAll} /> Enable All
            </Box>
            {enableAll ? (
              <Paper
                variant="outlined"
                sx={{
                  p: 2,
                  mb: 2,
                  maxWidth: 900,
                }}
              >
                <Grid container alignItems="center">
                  <Grid item xs={1.5} md={1} sx={{
                    textAlign: "left",
                  }}>
                    <WhatsappLogo size={32} />
                  </Grid>
                  <Grid item xs={8.5} md={10} sx={{
                    textAlign: "left",
                  }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                      New - Dry Clean Order Creation
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      This Notification is sent when a per pc order is created.
                    </Typography>
                  </Grid>
                  <Grid
                    item
                    xs={2}
                    md={1}
                    sx={{
                      textAlign: "right",
                    }}
                  >
                    <IconButton>
                      <CaretDown size={32} />
                    </IconButton>
                  </Grid>
                </Grid>
              </Paper>
            ) : <></>}
          </Box>
          <Box>
            <Box sx={{ display: "flex", alignItems: "center", mb: 0.5 }}>
              <AntSwitchMui checked={enable} onChange={handleEnable} /> Enable
            </Box>
            {enable ? (
              <Paper
                variant="outlined"
                sx={{
                  p: 2,
                  maxWidth: 900,
                }}
              >
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={4} md={3}>
                    <Box
                      sx={{
                        backgroundColor: 'grey.300',
                        height: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        p: 2,
                      }}
                    >
                      <Typography
                        variant="h6"
                        sx={{ fontWeight: 'bold', textAlign: 'center' }}
                      >
                        Message
                      </Typography>
                    </Box>
                  </Grid>

                  <Grid item xs={12} sm={8} md={9}>
                    <Typography variant="body1" paragraph>
                      Hi,
                    </Typography>
                    <Typography variant="body1" paragraph>
                      Your Tumbledry Order [[BookingNumber]] of [[Quantity]] Pcs is edited.
                    </Typography>
                    <Typography variant="body1" paragraph>
                      Due Amount is Rs. [[Amount]].
                    </Typography>
                    <Typography variant="body1" paragraph>
                      Delivery Date is [[DeliveryDate]].
                    </Typography>
                    <Typography variant="body1">
                      We will inform you in case your order is updated after inspection.
                    </Typography>
                  </Grid>
                </Grid>
              </Paper>
            ) : <></>}
          </Box>
        </Box >
      </Box>
    </div>
  );
};

export default WhatsappNotification;