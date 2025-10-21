import { useTheme } from "@material-ui/core";
import {
  Box,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormLabel,
  Grid,
  Radio,
  RadioGroup,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography
} from "@mui/material";
import AntSwitchMui from "@saleor/components/AntSwitch/AntSwitchMui";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import CustomSelect from "@saleor/components/CustomSelect/CustomSelect";
import DialogMui from "@saleor/components/DialogMui/DialogMui";
import InputTextMui from "@saleor/components/InputTextMui/InputTextMui";
import SelectStore from "@saleor/components/SelectStore/SelectStore";
import React, { useState } from "react";

import {
  defaultPrinter,
  fontOptions,
  headerConfigurationValue,
  headerSloganConfigurationValue,
  orderConfigurationValue,
  receiptDetailConfiguration,
  styleOptions
} from "../constants";

interface ConfigItem {
  fontSizes: string[];
  id: string;
  label: string;
  enabled: boolean;
  font: string;
  size: string;
  style: string;
  fontType: boolean;
  fontStyle: boolean;
  fontSize: boolean;
}

const BillConfiguration = () => {
  const theme = useTheme();
  const [printerConfOrder, setPrinterConfOrder] = useState("");
  const [printerConfDelivery, setPrinterConfDelivery] = useState("");
  const [orderPrinter, setOrderPrinter] = useState(defaultPrinter[0]);
  const [currency, setCurrency] = useState("");
  const [openDialog, setDialog] = useState(false);
  const [deliveryPrinter, setDeliveryPrinter] = useState(defaultPrinter[0]);
  const [headerConfigItems, setHeaderConfigItems] = useState(
    headerConfigurationValue
  );
  const [headerSloganConfigItems, setHeaderSloganConfigItems] = useState(
    headerSloganConfigurationValue
  );
  const [selectedStore, setSelectedStore] = useState<string>("");

  const [orderNoConfigItems, setOrderNoConfigItems] = useState(
    orderConfigurationValue
  );

  const handleChangeConfOrder = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setPrinterConfOrder((event.target as HTMLInputElement).value);
  };

  const handleChangeConfDelivery = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setPrinterConfDelivery((event.target as HTMLInputElement).value);
  };

  const handleFontDropDown = (
    e: any,
    id: string,
    setConfigItems: (data?: any) => void
  ) => {
    setConfigItems(items =>
      items.map(item =>
        item.id === id ? { ...item, font: e.target.value } : item
      )
    );
  };

  const handleSizeDropDown = (
    e: any,
    id: string,
    setConfigItems: (data?: any) => void
  ) => {
    setConfigItems(items =>
      items.map(item =>
        item.id === id ? { ...item, size: e.target.value } : item
      )
    );
  };

  const handleStyleDropDown = (
    e: any,
    id: string,
    setConfigItems: (data?: any) => void
  ) => {
    setConfigItems(items =>
      items.map(item =>
        item.id === id ? { ...item, style: e.target.value } : item
      )
    );
  };

  return (
    <>
      <DialogMui
        openDialog={openDialog}
        onClose={() => {
          setDialog(false);
        }}
      >
        <Box sx={{ padding: "0.5rem 1rem 1.5rem 1rem" }}>
          <Typography
            variant="h2"
            sx={{
              color: "#FCBC0C",
              fontSize: "22px",
              fontWeight: 700,
              width: "90%",
              textAlign: "center"
            }}
          >
            Bill/Receipt default configurations have been updated successfully!
          </Typography>
          <Stack
            direction={"row"}
            spacing={2}
            justifyContent={"center"}
            alignItems={"center"}
            sx={{ margin: "4rem auto auto auto", maxWidth: "80%" }}
          >
            <ButtonMui
              onClick={() => {
                setDialog(false);
              }}
              fullWidth
              buttonType={"primary"}
              sx={{ color: "#fff", maxWidth: "200px" }}
            >
              Ok
            </ButtonMui>
          </Stack>
        </Box>
      </DialogMui>
      <Box>
        <Typography
          variant="h2"
          sx={{ fontSize: "32px", fontWeight: 700, marginBottom: 1 }}
        >
          Bill/Receipt Configurations
        </Typography>
        <Box marginTop={3}>
          {/* <SelectStore
            selectedStore={selectedStore}
            setSelectedStore={setSelectedStore}
          /> */}
        </Box>
        <Box
          sx={{
            padding: "1rem",
            boxShadow: "rgb(136, 136, 136) 1px 1px 4px",
            borderRadius: "8px"
          }}
          marginTop={3}
        >
          <Box>
            <Typography
              variant="h4"
              sx={{ fontSize: "1rem", fontWeight: 700, marginTop: 1 }}
            >
              Printer Configurations - Order
            </Typography>
            <Box marginTop={"1rem"}>
              <Stack
                direction={"row"}
                justifyContent={"start"}
                alignItems={"center"}
                spacing={2}
                flexWrap={"wrap"}
              >
                <FormControl>
                  <Typography
                    variant="body1"
                    sx={{ fontSize: "1rem", fontWeight: 500 }}
                  >
                    Receipt Print
                  </Typography>
                  <RadioGroup
                    aria-labelledby="demo-controlled-radio-buttons-group"
                    name="controlled-radio-buttons-group"
                    value={printerConfOrder}
                    onChange={handleChangeConfOrder}
                  >
                    <Stack
                      direction="row"
                      justifyContent={"start"}
                      alignItems={"center"}
                      flexWrap={"wrap"}
                    >
                      <FormControlLabel
                        sx={{ fontSize: "1rem" }}
                        value="laser"
                        control={
                          <Radio
                            sx={{
                              color: theme.palette.primary.main,
                              "&.Mui-checked": {
                                color: theme.palette.primary.main
                              }
                            }}
                            size="small"
                          />
                        }
                        label="Laser (8.5 * 5.5 Inches)"
                      />
                      <FormControlLabel
                        sx={{ fontSize: "1rem" }}
                        value="thermal"
                        control={
                          <Radio
                            sx={{
                              color: theme.palette.primary.main,
                              "&.Mui-checked": {
                                color: theme.palette.primary.main
                              }
                            }}
                            size="small"
                          />
                        }
                        label="Thermal (80 mm Roll Paper)"
                      />
                    </Stack>
                  </RadioGroup>
                </FormControl>
                <Box
                  sx={{
                    width: { xs: "100%", sm: "100%", md: "30%" },
                    marginLeft: {
                      xs: "0 !important",
                      sm: "0 !important",
                      md: "16px"
                    }
                  }}
                >
                  <Typography
                    variant="body1"
                    sx={{ fontSize: "1rem", fontWeight: 500 }}
                  >
                    Default Printer
                  </Typography>
                  <CustomSelect
                    options={defaultPrinter}
                    value={orderPrinter}
                    onChange={(event: any) => {
                      setOrderPrinter(event.target.value);
                    }}
                  />
                </Box>
              </Stack>
            </Box>
          </Box>
          <Box marginTop={"1.5rem"}>
            <Typography
              variant="h4"
              sx={{ fontSize: "1rem", fontWeight: 700, marginTop: 1 }}
            >
              Printer Configurations - Delivery
            </Typography>
            <Box marginTop={"1rem"}>
              <Stack
                direction={"row"}
                justifyContent={"start"}
                alignItems={"center"}
                spacing={2}
                flexWrap={"wrap"}
              >
                <FormControl>
                  <Typography
                    variant="body1"
                    sx={{ fontSize: "1rem", fontWeight: 500 }}
                  >
                    Receipt Print
                  </Typography>
                  <RadioGroup
                    aria-labelledby="demo-controlled-radio-buttons-groupp"
                    name="controlled-radio-buttons-groupp"
                    value={printerConfDelivery}
                    onChange={handleChangeConfDelivery}
                  >
                    <Stack
                      direction="row"
                      justifyContent={"start"}
                      alignItems={"center"}
                      flexWrap={"wrap"}
                    >
                      <FormControlLabel
                        sx={{ fontSize: "1rem" }}
                        value="de-laser"
                        control={
                          <Radio
                            sx={{
                              color: theme.palette.primary.main,
                              "&.Mui-checked": {
                                color: theme.palette.primary.main
                              }
                            }}
                            size="small"
                          />
                        }
                        label="Laser (8.5 * 5.5 Inches)"
                      />
                      <FormControlLabel
                        sx={{ fontSize: "1rem" }}
                        value="de-thermal"
                        control={
                          <Radio
                            sx={{
                              color: theme.palette.primary.main,
                              "&.Mui-checked": {
                                color: theme.palette.primary.main
                              }
                            }}
                            size="small"
                          />
                        }
                        label="Thermal (80 mm Roll Paper)"
                      />
                    </Stack>
                  </RadioGroup>
                </FormControl>
                <Box
                  sx={{
                    width: { xs: "100%", sm: "100%", md: "30%" },
                    marginLeft: {
                      xs: "0 !important",
                      sm: "0 !important",
                      md: "16px"
                    }
                  }}
                >
                  <Typography
                    variant="body1"
                    sx={{ fontSize: "1rem", fontWeight: 500 }}
                  >
                    Default Printer
                  </Typography>
                  <CustomSelect
                    options={defaultPrinter}
                    value={deliveryPrinter}
                    onChange={(event: any) => {
                      setDeliveryPrinter(event.target.value);
                    }}
                  />
                </Box>
              </Stack>
            </Box>
          </Box>
          <Box marginTop={2}>
            <Typography
              variant="h4"
              sx={{
                fontSize: "1rem",
                fontWeight: 700,
                marginTop: 1,
                marginBottom: 2
              }}
            >
              Header Configurations
            </Typography>
            <Grid item xs={12} md={7}>
              {headerConfigItems?.map(item => (
                <Grid
                  key={item?.id}
                  container
                  spacing={1}
                  sx={{ alignItems: "center", marginBottom: 2 }}
                >
                  <Grid item xs={12} md={5}>
                    <Grid
                      container
                      justifyContent="space-between"
                      alignItems="center"
                      sx={{
                        "& >div": {
                          width: { xs: "100%", md: "auto" }
                        }
                      }}
                    >
                      <InputTextMui
                        placeholder={item?.label}
                        label={item?.label}
                      />
                    </Grid>
                  </Grid>
                  <Grid item xs={12} md={7}>
                    <Grid
                      container
                      spacing={2}
                      direction={{ xs: "column", md: "row" }}
                      justifyContent="flex-start"
                    >
                      {item?.fontType ? (
                        <Grid item xs={3} md="auto">
                          <Stack spacing={1}>
                            <FormLabel
                              sx={{
                                fontSize: "14px",
                                fontWeight: 500,
                                color: "#333"
                              }}
                            >
                              Font
                            </FormLabel>
                            <CustomSelect
                              type="text"
                              fullWidth={true}
                              options={fontOptions}
                              value={item.font}
                              sx={{
                                "& > div": {
                                  minWidth: "9rem"
                                }
                              }}
                              onChange={e =>
                                handleFontDropDown(
                                  e,
                                  item.id,
                                  setHeaderConfigItems
                                )
                              }
                            />
                          </Stack>
                        </Grid>
                      ) : (
                        <></>
                      )}
                      {item.fontSize ? (
                        <Grid item xs={3} md="auto">
                          <Stack spacing={1}>
                            <FormLabel
                              sx={{
                                fontSize: "14px",
                                fontWeight: 500,
                                color: "#333"
                              }}
                            >
                              Size
                            </FormLabel>
                            <CustomSelect
                              type="text"
                              fullWidth={true}
                              options={item?.fontSizes}
                              value={item.size}
                              onChange={e =>
                                handleSizeDropDown(
                                  e,
                                  item.id,
                                  setHeaderConfigItems
                                )
                              }
                            />
                          </Stack>
                        </Grid>
                      ) : (
                        <></>
                      )}
                      {item?.fontStyle ? (
                        <Grid item xs={3} md="auto">
                          <Stack spacing={1}>
                            <FormLabel
                              sx={{
                                fontSize: "14px",
                                fontWeight: 500,
                                color: "#333"
                              }}
                            >
                              Style
                            </FormLabel>
                            <CustomSelect
                              type="text"
                              fullWidth={true}
                              options={styleOptions}
                              value={item.style}
                              onChange={e =>
                                handleStyleDropDown(
                                  e,
                                  item.id,
                                  setHeaderConfigItems
                                )
                              }
                            />
                          </Stack>
                        </Grid>
                      ) : (
                        <></>
                      )}
                    </Grid>
                  </Grid>
                </Grid>
              ))}
            </Grid>
            <Stack
              direction={"row"}
              justifyContent={"start"}
              alignItems={"center"}
              flexWrap={"wrap"}
              spacing={{ xs: 0, md: 4 }}
            >
              <InputTextMui
                type="text"
                label={"Currency"}
                value={currency}
                placeholder={"INR"}
                onChange={e => {
                  const value = e.target.value;
                  if (/^[a-zA-Z]*$/.test(value)) {
                    setCurrency(value);
                  }
                }}
              />
              <Stack
                direction={"row"}
                justifyContent={"center"}
                alignItems={"center"}
                spacing={5}
                sx={{ marginTop: "1.5rem !important" }}
              >
                <Typography variant="body1">Do not print Logo</Typography>
                <AntSwitchMui />
              </Stack>
            </Stack>
          </Box>
          <Box marginTop={"2rem"}>
            <Typography
              variant="h4"
              sx={{ fontSize: "1rem", fontWeight: 700, marginTop: 1 }}
            >
              Header Slogan
            </Typography>
            <Stack
              direction={"row"}
              justifyContent={"start"}
              alignItems={"center"}
              spacing={5}
              sx={{ marginTop: "1.5rem !important" }}
              marginBottom={2}
            >
              <Typography variant="body1">
                Do not print Header slogan
              </Typography>
              <AntSwitchMui />
            </Stack>
            <Grid item xs={12} md={7}>
              {headerSloganConfigItems?.map(item => (
                <Grid
                  key={item?.id}
                  container
                  spacing={1}
                  sx={{ alignItems: "center", marginBottom: 2 }}
                >
                  <Grid item xs={12} md={5}>
                    <Grid
                      container
                      justifyContent="space-between"
                      alignItems="center"
                      sx={{
                        "& >div": {
                          width: { xs: "100%", md: "auto" }
                        }
                      }}
                    >
                      <InputTextMui
                        placeholder={item?.label}
                        label={item?.label}
                      />
                    </Grid>
                  </Grid>
                  <Grid item xs={12} md={7}>
                    <Grid
                      container
                      spacing={2}
                      direction={{ xs: "column", md: "row" }}
                      justifyContent="flex-start"
                    >
                      {item?.fontType ? (
                        <Grid item xs={3} md="auto">
                          <Stack spacing={1}>
                            <FormLabel
                              sx={{
                                fontSize: "14px",
                                fontWeight: 500,
                                color: "#333"
                              }}
                            >
                              Font
                            </FormLabel>
                            <CustomSelect
                              type="text"
                              fullWidth={true}
                              options={fontOptions}
                              value={item.font}
                              sx={{
                                "& > div": {
                                  minWidth: "9rem"
                                }
                              }}
                              onChange={e =>
                                handleFontDropDown(
                                  e,
                                  item.id,
                                  setHeaderSloganConfigItems
                                )
                              }
                            />
                          </Stack>
                        </Grid>
                      ) : (
                        <></>
                      )}
                      {item.fontSize ? (
                        <Grid item xs={3} md="auto">
                          <Stack spacing={1}>
                            <FormLabel
                              sx={{
                                fontSize: "14px",
                                fontWeight: 500,
                                color: "#333"
                              }}
                            >
                              Size
                            </FormLabel>
                            <CustomSelect
                              type="text"
                              fullWidth={true}
                              options={item?.fontSizes}
                              value={item.size}
                              onChange={e =>
                                handleSizeDropDown(
                                  e,
                                  item.id,
                                  setHeaderSloganConfigItems
                                )
                              }
                            />
                          </Stack>
                        </Grid>
                      ) : (
                        <></>
                      )}
                      {item?.fontStyle ? (
                        <Grid item xs={3} md="auto">
                          <Stack spacing={1}>
                            <FormLabel
                              sx={{
                                fontSize: "14px",
                                fontWeight: 500,
                                color: "#333"
                              }}
                            >
                              Style
                            </FormLabel>
                            <CustomSelect
                              type="text"
                              fullWidth={true}
                              options={styleOptions}
                              value={item.style}
                              onChange={e =>
                                handleStyleDropDown(
                                  e,
                                  item.id,
                                  setHeaderSloganConfigItems
                                )
                              }
                            />
                          </Stack>
                        </Grid>
                      ) : (
                        <></>
                      )}
                    </Grid>
                  </Grid>
                </Grid>
              ))}
            </Grid>
          </Box>
          <Box marginTop={"2rem"}>
            <Typography
              variant="h4"
              sx={{ fontSize: "1rem", fontWeight: 700, marginTop: 1 }}
            >
              Order No / Customer Information Style
            </Typography>
            <Grid
              item
              xs={12}
              md={7}
              sx={{ marginTop: { xs: "0.5rem", md: 0 } }}
            >
              {orderNoConfigItems?.map(item => (
                <Grid
                  key={item?.id}
                  container
                  sx={{ alignItems: "center", marginBottom: 2 }}
                  spacing={1}
                >
                  <Grid item xs={12} md={5}>
                    <Grid
                      container
                      justifyContent="space-between"
                      alignItems="center"
                    >
                      <Typography variant="body1">{item.label}</Typography>
                    </Grid>
                  </Grid>
                  <Grid item xs={12} md={7}>
                    <Grid
                      container
                      spacing={2}
                      direction={{ xs: "column", md: "row" }}
                      justifyContent="flex-start"
                    >
                      {item?.fontType ? (
                        <Grid item xs={3} md="auto">
                          <Stack spacing={1}>
                            <FormLabel
                              sx={{
                                fontSize: "14px",
                                fontWeight: 500,
                                color: "#333"
                              }}
                            >
                              Font
                            </FormLabel>
                            <CustomSelect
                              type="text"
                              fullWidth={true}
                              options={fontOptions}
                              value={item.font}
                              sx={{
                                "& > div": {
                                  minWidth: "9rem"
                                }
                              }}
                              onChange={e =>
                                handleFontDropDown(
                                  e,
                                  item.id,
                                  setOrderNoConfigItems
                                )
                              }
                            />
                          </Stack>
                        </Grid>
                      ) : (
                        <></>
                      )}
                      {item.fontSize ? (
                        <Grid item xs={3} md="auto">
                          <Stack spacing={1}>
                            <FormLabel
                              sx={{
                                fontSize: "14px",
                                fontWeight: 500,
                                color: "#333"
                              }}
                            >
                              Size
                            </FormLabel>
                            <CustomSelect
                              type="text"
                              fullWidth={true}
                              options={item?.fontSizes}
                              value={item.size}
                              onChange={e =>
                                handleSizeDropDown(
                                  e,
                                  item.id,
                                  setOrderNoConfigItems
                                )
                              }
                            />
                          </Stack>
                        </Grid>
                      ) : (
                        <></>
                      )}
                      {item?.fontStyle ? (
                        <Grid item xs={3} md="auto">
                          <Stack spacing={1}>
                            <FormLabel
                              sx={{
                                fontSize: "14px",
                                fontWeight: 500,
                                color: "#333"
                              }}
                            >
                              Style
                            </FormLabel>
                            <CustomSelect
                              type="text"
                              fullWidth={true}
                              options={styleOptions}
                              value={item.style}
                              onChange={e =>
                                handleStyleDropDown(
                                  e,
                                  item.id,
                                  setOrderNoConfigItems
                                )
                              }
                            />
                          </Stack>
                        </Grid>
                      ) : (
                        <></>
                      )}
                    </Grid>
                  </Grid>
                </Grid>
              ))}
            </Grid>
          </Box>
          <Box
            marginTop={"1rem"}
            sx={{ border: `1px solid ${theme.palette.grey}` }}
          >
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell
                    sx={{
                      paddingLeft: "16px",
                      paddingRight: 0,
                      paddingTop: "11px",
                      paddingBottom: "11px",
                      color: "#667085",
                      minWidth: "100%",
                      textAlign: "start",
                      fontFamily: "inter",
                      fontSize: "15.5px",
                      lineHeight: "16px",
                      background: "rgb(246, 247, 249)",
                      border: "1.5px solid rgba(220, 223, 228, 1)"
                    }}
                  >
                    <Typography
                      variant="h4"
                      sx={{ fontSize: "1rem", fontWeight: 700 }}
                    >
                      Receipt Detail Configurations
                    </Typography>
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell
                    sx={{
                      paddingLeft: "16px",
                      paddingRight: 0,
                      paddingTop: "11px",
                      paddingBottom: "11px",
                      minWidth: "100%",
                      textAlign: "start",
                      fontFamily: "inter",
                      lineHeight: "16px",
                      border: "1.5px solid rgba(220, 223, 228, 1)"
                    }}
                  >
                    <Grid container item xs={12} md={12}>
                      {receiptDetailConfiguration?.map((item: any) => (
                        <Grid item xs={12} md={6}>
                          <Stack
                            direction="row"
                            justifyContent={"start"}
                            alignItems={"center"}
                            sx={{ padding: "0.5rem 0" }}
                          >
                            <AntSwitchMui disabled={item?.disabled} />
                            <Typography
                              variant="body1"
                              sx={{ fontSize: "0.8rem", fontWeight: 700 }}
                            >
                              {item?.label}
                            </Typography>
                          </Stack>
                        </Grid>
                      ))}
                    </Grid>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Box>
          <Box
            marginTop={"1rem"}
            sx={{ border: `1px solid ${theme.palette.grey}` }}
          >
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell
                    sx={{
                      paddingLeft: "16px",
                      paddingRight: 0,
                      paddingTop: "11px",
                      paddingBottom: "11px",
                      color: "#667085",
                      minWidth: "100%",
                      textAlign: "start",
                      fontFamily: "inter",
                      fontSize: "15.5px",
                      lineHeight: "16px",
                      background: "rgb(246, 247, 249)",
                      border: "1.5px solid rgba(220, 223, 228, 1)"
                    }}
                  >
                    <Typography
                      variant="h4"
                      sx={{ fontSize: "1rem", fontWeight: 700 }}
                    >
                      Terms and Conditions
                    </Typography>
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell
                    sx={{
                      paddingLeft: "16px",
                      paddingRight: 0,
                      paddingTop: "11px",
                      paddingBottom: "11px",
                      minWidth: "100%",
                      textAlign: "start",
                      fontFamily: "inter",
                      lineHeight: "16px",
                      border: "1.5px solid rgba(220, 223, 228, 1)"
                    }}
                  >
                    <Stack
                      direction={"row"}
                      justifyContent={"start"}
                      alignItems={"center"}
                      marginBottom={1}
                    >
                      <AntSwitchMui />
                      <Typography
                        variant="h4"
                        sx={{ fontSize: "0.8rem", fontWeight: 700 }}
                      >
                        Terms & Condition
                      </Typography>
                    </Stack>
                    <InputTextMui
                      type="text"
                      placeholder={"Condition #1"}
                      fullWidth
                      sx={{ margin: "0.5rem 0" }}
                    />
                    <InputTextMui
                      type="text"
                      placeholder={"Condition #2"}
                      fullWidth
                      sx={{ margin: "0.5rem 0" }}
                    />
                    <InputTextMui
                      type="text"
                      placeholder={"Condition #3"}
                      fullWidth
                      sx={{ margin: "0.5rem 0" }}
                    />
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Box>
          <Stack
            direction={"row"}
            justifyContent={"center"}
            alignItems={"center"}
            marginTop={2}
          >
            <ButtonMui
              sx={{ width: "80%", color: "#FFF", fontWeight: 700 }}
              buttonType="primary"
              onClick={() => {
                setDialog(true);
              }}
            >
              Update Default Configurations{" "}
            </ButtonMui>
          </Stack>
        </Box>
      </Box>
    </>
  );
};

export default BillConfiguration;
