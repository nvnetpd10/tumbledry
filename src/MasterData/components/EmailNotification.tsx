import React, { useState } from "react";
import { Box, Grid, Typography, Paper, IconButton } from "@mui/material";
import { definitionOfVariables, emailNotificationData } from "../constants";
import { At, CaretDown, CaretUp } from "@phosphor-icons/react";
import AntSwitchMui from "@saleor/components/AntSwitch/AntSwitchMui";

const EmailNotification = () => {

  const [emailNotification, setEmailNotification] = useState(emailNotificationData);

  const handleArrowClick = (id: number) => {
    setEmailNotification(items =>
      items?.map(item =>
        item?.id === id ? { ...item, showMailContent: !item?.showMailContent } : item
      )
    )
  };

  const handleAntSwitch = (id: number) => {
    setEmailNotification(items =>
      items?.map(item =>
        item?.id === id ? { ...item, enabled: !item.enabled } : item
      )
    )
  };

  return (
    <Box>
      <Grid container spacing={2}>
        <Grid item xs={12} lg={6}>
          {
            emailNotification?.map(item => (
              <Box>
                <Paper sx={{ p: 0.5, mb: 1 }}>
                  <Grid container alignItems={"center"}>
                    <Grid item xs={1.5} lg={1} sx={{ textAlign: "left" }}>
                      <IconButton>
                        <At size={32} />
                      </IconButton>
                    </Grid>
                    <Grid item xs={9} lg={10}>
                      <Typography>
                        {item?.headerMessage}
                      </Typography>
                    </Grid>
                    <Grid item xs={1.5} lg={1} sx={{ textAlign: "right" }}>
                      <IconButton>
                        {item?.showMailContent ? <CaretUp size={32} onClick={() => handleArrowClick(item?.id)} /> : <CaretDown size={32} onClick={() => handleArrowClick(item?.id)} />}
                      </IconButton>
                    </Grid>
                  </Grid>
                </Paper>

                {
                  item?.showMailContent ? (
                    <Box sx={{ mb: 1 }}>

                      <Box sx={{ p: 1 }}>
                        <AntSwitchMui checked={item?.enabled} onClick={() => handleAntSwitch(item?.id)} />
                      </Box>

                      <Paper variant="outlined" sx={{ mb: 0.5 }}>
                        <Grid container alignItems={"center"}>
                          <Grid item xs={3}>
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
                                CC
                              </Typography>
                            </Box>
                          </Grid>
                          <Grid item xs={8}>
                            <Typography></Typography>
                          </Grid>
                        </Grid>
                      </Paper>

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
                                p: 2,
                              }}
                            >
                              <Typography
                                variant="body1"
                                sx={{ fontWeight: 'bold', textAlign: 'center' }}
                              >
                                Subject
                              </Typography>
                            </Box>
                          </Grid>
                          <Grid item xs={8}>
                            <Typography>{item?.subject}</Typography>
                          </Grid>
                        </Grid>
                      </Paper>

                      <Paper variant="outlined" sx={{ p: 2, mb: 0.5 }}>
                        <Typography variant="body1" paragraph>
                          Hi,  Your Tumbledry Order [[BookingNumber]] has been created/edited.  Your order details are given below: [[BookingSlipDetails]] We will inform you in case your order is updated after inspection. Thanks,Team Tumbledry Enjoy  Guaranteed Cloth Protection against any type damage. Get up to 10 times  of order value as refund. Applicable only for the orders paid through  App.To download app click: https://onelink.to/e8cde6Available On Play Store & App Store. Schedule Pick up, Track Order & Make Payment with just a click. T&C Please do not reply to this mail as it is a computer generated mail. For feedback/concern, write us on hello@tumbledry.in
                        </Typography>
                      </Paper>
                    </Box>
                  ) : (
                    <></>
                  )
                }
              </Box>
            ))
          }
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
  )
};

export default EmailNotification;
