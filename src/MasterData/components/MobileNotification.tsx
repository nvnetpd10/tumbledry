import React, { useState } from "react";
import { definitionOfVariables, mobileNotificationData } from "../constants";
import { Box, Grid, Typography, Paper, IconButton } from "@mui/material";
import { Chats, CaretDown, CaretUp } from "@phosphor-icons/react";
import AntSwitchMui from "@saleor/components/AntSwitch/AntSwitchMui";

const MobileNotification = () => {

  const [mobileNotificatinos, setMobileNotifications] = useState(mobileNotificationData);

  const handleAntSwitch = (id: number) => {
    setMobileNotifications(items =>
      items?.map(item =>
        item?.id === id ? { ...item, enabled: !item.enabled } : item
      )
    )
  };

  const handleArrowClick = (id: number) => {
    setMobileNotifications(items =>
      items?.map(item =>
        item?.id === id ? { ...item, showContent: !item.showContent } : item
      )
    )
  };

  return (
    <Box>
      <Grid container spacing={2}>

        <Grid item xs={12} lg={6}>
          {mobileNotificatinos?.map(item => (
            <Box>
              <Paper sx={{ p: 0.5, mb: 1 }}>
                <Grid container alignItems={"center"}>
                  <Grid item xs={1.5} lg={1} sx={{ textAlign: "left" }}>
                    <IconButton>
                      <Chats size={32} />
                    </IconButton>
                  </Grid>
                  <Grid item xs={9} lg={10}>
                    <Typography>
                      {item?.headerMessage}
                    </Typography>
                  </Grid>
                  <Grid item xs={1.5} lg={1} sx={{ textAlign: "right" }}>
                    <IconButton>
                      {item?.showContent ? <CaretUp size={32} onClick={() => handleArrowClick(item?.id)} /> : <CaretDown size={32} onClick={() => handleArrowClick(item?.id)} />}
                    </IconButton>
                  </Grid>
                </Grid>
              </Paper>

              {
                item?.showContent ? (
                  <Box sx={{ mb: 1 }}>
                    <Box sx={{ display: "flex", alignItems: "center", mb: 0.5 }}>
                      <AntSwitchMui checked={item?.enabled} onChange={() => handleAntSwitch(item?.id)} /> Enable
                    </Box>

                    <Paper variant="outlined" sx={{ mb: 0.5 }}>
                      <Grid container alignItems={"center"}>
                        <Grid item xs={3} sx={{ marginRight: 1 }}>
                          <Box
                            sx={{
                              backgroundColor: 'grey.300',
                              height: '100%',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              p: 0.5,
                            }}
                          >
                            <Typography
                              variant="body1"
                              sx={{ fontWeight: 'bold', textAlign: 'center' }}
                            >
                              Header
                            </Typography>
                          </Box>
                        </Grid>

                        <Grid item xs={8}>
                          <Typography>Order Edited</Typography>
                        </Grid>
                      </Grid>
                    </Paper>

                    <Paper variant="outlined" sx={{ mb: 0.5 }}>
                      <Grid container>
                        <Grid item xs={3} sx={{ marginRight: 1 }}>
                          <Box
                            sx={{
                              backgroundColor: 'grey.300',
                              height: '100%',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              p: 0.5,
                            }}
                          >
                            <Typography
                              variant="body1"
                              sx={{ fontWeight: 'bold', textAlign: 'center'}}
                            >
                              Message
                            </Typography>
                          </Box>
                        </Grid>

                        <Grid item xs={8}>
                          <Typography>
                            Hi, Your Tumbledry Order [[BookingNumber]] of [[Quantity]] Pcs is edited. Due Amount is Rs. [[Amount]]. Delivery Date is [[DeliveryDate]]. We will inform you in case your order is updated after inspection.
                          </Typography>
                        </Grid>
                      </Grid>
                    </Paper>

                  </Box>
                ) : (
                  <></>
                )
              }
            </Box>
          ))}
        </Grid>

        <Grid item xs={12} lg={6}>
          <Box border={1} sx={{ p: 2, backgroundColor: "black", borderTopRightRadius: 10, borderTopLeftRadius: 10 }}>
            <Typography variant="subtitle1" sx={{ color: "white", fontWeight: "bold", textAlign: "center" }}>Definition of Variable</Typography>
          </Box>
          <Box border={1} sx={{ p: 2 }}>
            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" sx={{ fontWeight: "bold" }}>You may use the following variables within the email/ Mobile/ whatsapp</Typography>
            </Box>
            {
              definitionOfVariables?.map((definition) => (
                <Typography variant="body2" paragraph>
                  {definition?.message}
                </Typography>
              ))
            }
          </Box>
        </Grid>

      </Grid>
    </Box>
  );
};

export default MobileNotification;
