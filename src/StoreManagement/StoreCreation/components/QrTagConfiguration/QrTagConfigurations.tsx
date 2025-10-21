import React, { useState } from "react";
import { CarProfile } from "@phosphor-icons/react";
import {
  Stack,
  FormControl,
  FormControlLabel,
  FormLabel,
  RadioGroup,
  Radio,
  Grid,
  Typography,
  styled,
  Switch,
  Card,
  CardContent,
  Box,
  Divider,
  useTheme,
  Paper,
  InputAdornment,
  Button,
  Avatar
} from "@mui/material";
import { Input, makeStyles } from "@material-ui/core";
import SearchBarMui from "@saleor/components/SearchBarMui/SearchBarMui";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import CustomSelect from "@saleor/components/CustomSelect/CustomSelect";
import {
  fontOptions,
  qrTagConfigurationInitialValue,
  styleOptions
} from "./constants";
import { findConfigItemById } from "@saleor/MasterData/utils";
import LaundryLogo from "@saleor/_assets/svgIcons/LaundryLogo";
import InputTextMui from "@saleor/components/InputTextMui";
import useUser from "@saleor/hooks/useUser.ts";
import { isUserAdmin } from "@saleor/misc";
import { CaretDown } from "@phosphor-icons/react";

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
  logoURL?: File;
  sizeLB?: object;
}

const useStyles = makeStyles(
  theme => ({
    searchBar: {
      maxWidth: 500,
      marginBottom: 10,
      marginLeft: 0,
      "& input": {
        height: "0.8rem",
        [theme.breakpoints.down("sm")]: {
          fontSize: "0.9rem !important"
        }
      },
      border: "2px solid rgba(220, 223, 228, 1)",
      color: "#000"
    },
    searchHeaders: {
      alignItems: "center",
      [theme.breakpoints.down("sm")]: {
        flexDirection: "column !important",
        marginBottom: "0.5rem"
      }
    },
    filterButton: {
      backgroundColor: "#FFF !important",
      border: "1px solid rgba(67, 74, 96, 0.5) !important",
      color: "rgba(67, 74, 96, 1) !important",
      [theme.breakpoints.down("sm")]: {
        marginLeft: "0px !important"
      }
    },
    selectedText: {
      color: theme.palette.primary.main,
      fontWeight: "Bold"
    }
  }),
  { name: "QrTagConfigurations" }
);

const AntSwitch = styled(Switch)(({ theme }) => ({
  width: 42,
  height: 24,
  padding: 0,
  display: "flex",
  "& .MuiSwitch-switchBase": {
    padding: "2px 0 0 2px",
    transitionDuration: "300ms",
    "&.Mui-checked": {
      transform: "translateX(17px)",
      color: "#fff",
      "& + .MuiSwitch-track": {
        backgroundColor: "#E87928",
        opacity: 1
      }
    },
    "&.Mui-disabled": {
      "& + .MuiSwitch-track": {
        backgroundColor: "#DFAC98",
        opacity: 1
      },
      "& .MuiSwitch-thumb": {
        backgroundColor: "#fff"
      }
    }
  },
  "& .MuiSwitch-thumb": {
    boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.1)",
    width: 20,
    height: 20,
    borderRadius: 11,
    backgroundColor: "#fff"
  },
  "& .MuiSwitch-track": {
    borderRadius: 13,
    backgroundColor: "#cbd1d8",
    opacity: 1,
    boxSizing: "border-box",
    transition: "background-color 500ms"
  }
}));

const QrTagConfigurationPage = () => {
  const { user: currentUser, store, updateStore } = useUser();
  const isAdmin = isUserAdmin(currentUser) || false;
  const theme = useTheme();
  const classes = useStyles();
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [qrVisibility, setQrVisibility] = useState<boolean>(true);
  const [configItems, setConfigItems] = useState<ConfigItem[]>(
    qrTagConfigurationInitialValue
  );

  const handleToggle = (id: string) => {
    setConfigItems(items =>
      items.map(item =>
        item.id === id ? { ...item, enabled: !item.enabled } : item
      )
    );
  };

  const handleFontDropDown = (e: any, id: string) => {
    setConfigItems(items =>
      items.map(item =>
        item.id === id ? { ...item, font: e.target.value } : item
      )
    );
  };

  const handleSizeDropDown = (e: any, id: string) => {
    setConfigItems(items =>
      items.map(item =>
        item.id === id ? { ...item, size: e.target.value } : item
      )
    );
  };

  const handleStyleDropDown = (e: any, id: string) => {
    setConfigItems(items =>
      items.map(item =>
        item.id === id ? { ...item, style: e.target.value } : item
      )
    );
  };

  const handleFileUpload = (e, id) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setConfigItems(items =>
        items.map(item =>
          item.id === id
            ? {
                ...item,
                logoURL: {
                  file,
                  preview: URL.createObjectURL(file)
                }
              }
            : item
        )
      );
    }
  };

  const expressServiceLogoConfig = findConfigItemById(configItems, "express");
  const storeNumberConfig = findConfigItemById(configItems, "storeNo");
  const customerConfig = findConfigItemById(configItems, "customerName");
  const orderNumberConfig = findConfigItemById(configItems, "orderNo");
  const dropOffNumberConfig = findConfigItemById(configItems, "dropoffNo");
  const dueDateConfig = findConfigItemById(configItems, "dueDate");
  const orderDateConfig = findConfigItemById(configItems, "orderDate");
  const serviceNameConfig = findConfigItemById(configItems, "serviceName");
  const packagingTypeConfig = findConfigItemById(configItems, "packaging");
  const garmentNameConfig = findConfigItemById(configItems, "garment");
  const brandConfig = findConfigItemById(configItems, "brand");
  const colorConfig = findConfigItemById(configItems, "color");
  const defectConfig = findConfigItemById(configItems, "defect");
  const qrConfig = findConfigItemById(configItems, "qrVisibility");
  const storeNameConfig = findConfigItemById(configItems, "storeName");
  const garmentCountConfig = findConfigItemById(configItems, "garmentCount");

  const tumbledryLogoConfig = findConfigItemById(configItems, "tumbledry");

  const handleResetClick = () => {
    setConfigItems(qrTagConfigurationInitialValue);
  };

  // Arrow line with measurement
  //   const MeasurementLine = ({ orientation, label }) => {
  //     const isVertical = orientation === "vertical";

  //     return (
  //       <Box
  //         sx={{
  //           position: "absolute",
  //           display: "flex",
  //           alignItems: "center",
  //           justifyContent: "center",
  //           ...(isVertical
  //             ? {
  //                 height: "100%",
  //                 flexDirection: "column",
  //                 right: "-55px",
  //                 top: 0
  //               }
  //             : { width: "100%", flexDirection: "row", bottom: "-40px", left: 0 })
  //         }}
  //       >
  //         {/* Start arrow */}
  //         <Box
  //           sx={{
  //             width: 0,
  //             height: 0,
  //             borderStyle: "solid",
  //             ...(isVertical
  //               ? {
  //                   borderWidth: "6px 5px 0 5px",
  //                   borderColor: "#000 transparent transparent transparent"
  //                 }
  //               : {
  //                   borderWidth: "5px 6px 5px 0",
  //                   borderColor: "transparent #000 transparent transparent"
  //                 })
  //           }}
  //         />

  //         {/* Left/Top half line */}
  //         <Box
  //           sx={{
  //             backgroundColor: "#000",
  //             ...(isVertical
  //               ? { width: "2px", flex: 1 }
  //               : { height: "2px", flex: 1 })
  //           }}
  //         />

  //         {/* Label that hides the line behind it */}
  //         <Typography
  //           sx={{
  //             fontWeight: 700,
  //             fontSize: "1rem",
  //             px: 0.5, // space to create the gap
  //             backgroundColor: "#f9f9f9", // same as outer background
  //             ...(isVertical && { transform: "rotate(-90deg)" })
  //           }}
  //         >
  //           {label}
  //         </Typography>

  //         {/* Right/Bottom half line */}
  //         <Box
  //           sx={{
  //             backgroundColor: "#000",
  //             ...(isVertical
  //               ? { width: "2px", flex: 1 }
  //               : { height: "2px", flex: 1 })
  //           }}
  //         />

  //         {/* End arrow */}
  //         <Box
  //           sx={{
  //             width: 0,
  //             height: 0,
  //             borderStyle: "solid",
  //             ...(isVertical
  //               ? {
  //                   borderWidth: "0 5px 6px 5px",
  //                   borderColor: "transparent transparent #000 transparent"
  //                 }
  //               : {
  //                   borderWidth: "5px 0 5px 6px",
  //                   borderColor: "transparent transparent transparent #000"
  //                 })
  //           }}
  //         />
  //       </Box>
  //     );
  //   };

  const MeasurementLine = ({
    orientation = "horizontal",
    label,
    containerBg = "#f9f9f9"
  }) => {
    const isVertical = orientation === "vertical";

    const capThickness = 2; // thickness of the cap line
    const capLength = 10; // length of the cap line

    return (
      <Box
        sx={{
          position: "absolute",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
          ...(isVertical
            ? {
                right: "-50px",
                top: 0,
                height: "100%",
                flexDirection: "column"
              }
            : { left: 0, bottom: "-30px", width: "100%", flexDirection: "row" })
        }}
      >
        {/* Start Cap (perpendicular) */}
        <Box
          sx={{
            zIndex: 3,
            backgroundColor: "#000",
            ...(isVertical
              ? { width: `${capLength}px`, height: `${capThickness}px` } // horizontal cap for vertical line
              : { width: `${capThickness}px`, height: `${capLength}px` }) // vertical cap for horizontal line
          }}
        />

        {/* First half of main line */}
        <Box
          sx={{
            zIndex: 1,
            backgroundColor: "#000",
            ...(isVertical
              ? { width: "2px", flex: 1 }
              : { height: "2px", flex: 1 })
          }}
        />

        {/* Label that hides the line */}
        <Box
          sx={{
            zIndex: 4,
            backgroundColor: containerBg,
            px: 0.6,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            ...(isVertical ? { transform: "rotate(-90deg)" } : {})
          }}
        >
          <Typography
            sx={{ fontWeight: 700, fontSize: "1rem", whiteSpace: "nowrap" }}
          >
            {label}
          </Typography>
        </Box>

        {/* Second half of main line */}
        <Box
          sx={{
            zIndex: 1,
            backgroundColor: "#000",
            ...(isVertical
              ? { width: "2px", flex: 1 }
              : { height: "2px", flex: 1 })
          }}
        />

        {/* End Cap (perpendicular) */}
        <Box
          sx={{
            zIndex: 3,
            backgroundColor: "#000",
            ...(isVertical
              ? { width: `${capLength}px`, height: `${capThickness}px` } // horizontal cap
              : { width: `${capThickness}px`, height: `${capLength}px` }) // vertical cap
          }}
        />
      </Box>
    );
  };

  return (
    <>
      <Box>
        <Grid
          container
          spacing={2}
          flexDirection={{ md: "row", xs: "column-reverse" }}
        >
          {/* Configuration Section */}
          <Grid item xs={12} md={9} spacing={1}>
            <Typography
              sx={{ fontFamily: "Poppins", marginBottom: "2rem" }}
              fontWeight={500}
              fontSize={"16px"}
              color={"#000"}
            >
              QR Configuration
            </Typography>

            {configItems?.map(item => (
              <React.Fragment key={item.id}>
                <Grid
                  container
                  sx={{
                    alignItems: "center",
                    marginBottom: 2,
                    flexWrap: "wrap"
                  }}
                  spacing={2}
                >
                  {/* Left Section */}
                  {item.id === "express" ? (
                    <>
                      <Grid item xs={12} sm={6} md={6}>
                        <Box
                          sx={{
                            "& .MuiInputLabel-root > div": {
                              gap: "0  !important"
                            }
                          }}
                        >
                          <InputTextMui
                            label="Express Service Logo"
                            labelProps={{
                              fontFamily: "Poppins",
                              color: "#000 !important"
                            }}
                            disabled={true}
                            value={item.logoURL?.file?.name || ""}
                            placeholder="Upload logo"
                            tooltip={{
                              title: "Only JPG, PNG, or SVG allowed",
                              placement: "right"
                            }}
                            fullWidth
                            sx={{
                              fontWeight: "400 !important",
                              "& .MuiInputBase-input::placeholder": {
                                color: "#000",
                                opacity: 1,
                                fontFamily: "Poppins",
                                fontWeight: "400 !important"
                              },
                              "& .MuiInputBase-input.Mui-disabled": {
                                backgroundColor: "#fff !important",
                                WebkitTextFillColor: "#000 !important"
                              },
                              ...(!isAdmin && {
                                "& .MuiInputBase-input.Mui-disabled": {
                                  backgroundColor: "#E9E9E9 !important",
                                  WebkitTextFillColor: "#000 !important"
                                },
                                backgroundColor: "#E9E9E9",
                                color: "#000",
                                borderColor: "#E9E9E9"
                              })
                            }}
                            endAdornment={
                              <InputAdornment position="end">
                                <Button
                                  component="label"
                                  sx={{
                                    color: "#E77A50",
                                    fontWeight: 600,
                                    fontSize: "16px",
                                    fontFamily: "poppins",
                                    "&.Mui-disabled": {
                                      color: "#E77A50"
                                    }
                                  }}
                                  disabled={!isAdmin}
                                >
                                  UPLOAD
                                  <input
                                    type="file"
                                    accept=".jpg,.jpeg,.png,.svg"
                                    hidden
                                    onChange={e => {
                                      const file = e.target.files?.[0];
                                      if (file) {
                                        const allowedTypes = [
                                          "image/jpeg",
                                          "image/png",
                                          "image/svg+xml"
                                        ];
                                        if (!allowedTypes.includes(file.type)) {
                                          alert(
                                            "Only JPG, PNG, and SVG formats are allowed."
                                          );
                                          e.target.value = "";
                                          return;
                                        }

                                        handleFileUpload(e, item.id);
                                      }
                                    }}
                                  />
                                </Button>
                              </InputAdornment>
                            }
                          />
                        </Box>
                      </Grid>
                      <Grid item xs={12} lg={5}>
                        <Box>
                          <Typography
                            fontSize={"16px"}
                            fontWeight={400}
                            sx={{ mb: "0.4rem" }}
                            fontFamily={"Poppins"}
                          >
                            Size
                          </Typography>

                          <Box sx={{ display: "flex", gap: 2 }}>
                            <InputTextMui
                              disabled={true}
                              value={
                                item.sizeLB
                                  ? item.sizeLB["width"].replace("px", "")
                                  : ""
                              }
                              sx={{
                                 "& .MuiInputBase-input": {
                                  fontSize: "16px !important",
                                  fontWeight: "400 !important",
                                  fontFamily: "Poppins",
                                  color: "#000"
                                },
                                "& .MuiInputBase-input.Mui-disabled": {
                                  backgroundColor: "#fff !important",
                                  WebkitTextFillColor: "#000 !important"
                                },
                                ...(!isAdmin && {
                                  "& .MuiInputBase-input.Mui-disabled": {
                                    backgroundColor: "#E9E9E9 !important",
                                    WebkitTextFillColor: "#000 !important",
                                    color: "#000 !important"
                                  },
                                  backgroundColor: "#E9E9E9",
                                  color: "#000",
                                  borderColor: "#E9E9E9"
                                })
                              }}
                              endAdornment={
                                <InputAdornment position="end">
                                  <Typography
                                    fontWeight={600}
                                    color={"#000"}
                                    fontFamily={"poppins"}
                                    fontSize={"16px"}
                                  >
                                    Width
                                  </Typography>
                                </InputAdornment>
                              }
                            />
                            <InputTextMui
                              disabled={true}
                              value={
                                item.sizeLB
                                  ? item.sizeLB["length"].replace("px", "")
                                  : ""
                              }
                              sx={{
                                "& .MuiInputBase-input": {
                                  fontSize: "16px !important",
                                  fontWeight: "400 !important",
                                  fontFamily: "Poppins",
                                  color: "#000"
                                },
                                "& .MuiInputBase-input.Mui-disabled": {
                                  backgroundColor: "#fff !important",
                                  WebkitTextFillColor: "#000 !important"
                                },
                                ...(!isAdmin && {
                                  "& .MuiInputBase-input.Mui-disabled": {
                                    WebkitTextFillColor: "#000 !important",
                                    backgroundColor: "#E9E9E9 !important"
                                  },
                                  backgroundColor: "#E9E9E9",
                                  color: "#000",
                                  borderColor: "#E9E9E9"
                                })
                              }}
                              endAdornment={
                                <InputAdornment position="end">
                                  <Typography
                                    fontWeight={600}
                                    color={"#000"}
                                    fontFamily={"poppins"}
                                    fontSize={"16px"}
                                  >
                                    Length
                                  </Typography>
                                </InputAdornment>
                              }
                            />
                          </Box>
                        </Box>
                      </Grid>
                    </>
                  ) : (
                    <Grid item xs={12} lg={4.2}>
                      <Grid
                        container
                        justifyContent="space-between"
                        alignItems="center"
                        flexWrap={"nowrap"}
                      >
                        <Typography
                          fontSize={"16px"}
                          sx={{ fontFamily: "Poppins", color: "#000" }}
                          fontWeight={500}
                        >
                          {item.label}
                        </Typography>
                        <FormControlLabel
                          control={
                            <AntSwitch
                              disabled={item.id !== "qrVisibility" && !isAdmin}
                              checked={item.enabled}
                              onChange={() => handleToggle(item.id)}
                            />
                          }
                          label={
                            item.label ===
                            "With QR Code" ? null : item.enabled ? (
                              <Typography
                                sx={{ mr: 1 }}
                                fontWeight={500}
                                fontSize={"12px"}
                                color={"#000"}
                                fontFamily={"Poppins"}
                              >
                                Enabled
                              </Typography>
                            ) : (
                              <Typography
                                sx={{ mr: 1 }}
                                fontWeight={500}
                                fontSize={"12px"}
                                color={"#000"}
                                fontFamily={"Poppins"}
                              >
                                Disabled
                              </Typography>
                            )
                          }
                          labelPlacement="start"
                          sx={{
                            mr: item.label === "With QR Code" ? "80px" : "0px"
                          }}
                        />
                      </Grid>
                    </Grid>
                  )}

                  {/* Right Section */}
                  <Grid item xs={12} lg={7.8}>
                    <Grid
                      container
                      spacing={2}
                      direction={{ xs: "column", md: "row" }}
                      justifyContent="flex-start"
                      flexWrap={"wrap"}
                      sx={{
                        paddingLeft: "8px !important",
                        "& > .MuiGrid-item": {
                          paddingLeft: "8px !important"
                        }
                      }}
                    >
                      {item?.fontType ? (
                        <Grid item xs={3} md="auto">
                          <Stack spacing={1}>
                            <FormLabel
                              sx={{
                                fontSize: "16px",
                                fontWeight: 400,
                                color: "#000",
                                fontFamily: "Poppins"
                              }}
                            >
                              Font
                            </FormLabel>
                            <CustomSelect
                              type="text"
                              fullWidth={true}
                              options={fontOptions}
                              disabled={!item.enabled || !isAdmin}
                              value={item.font}
                              onChange={e => handleFontDropDown(e, item.id)}
                              dropdownIcon={CaretDown}
                              sx={{
                                width: "165px",
                                "& .MuiSelect-select": {
                                  color: " #000 !important"
                                },
                                "&.MuiOutlinedInput-root": {
                                  boxShadow: "none !important"
                                },
                                "& .MuiSelect-select.Mui-disabled": {
                                  WebkitTextFillColor: "#000 !important",
                                  color: "#000 !important",
                                  opacity: 1
                                },
                                "&:hover": { boxShadow: "none !important" },
                                "&.Mui-focused": {
                                  boxShadow: "none !important"
                                },

                                ...(!isAdmin && {
                                  backgroundColor: "#E9E9E9",
                                  color: "#000",
                                  borderColor: "#E9E9E9"
                                })
                              }}
                              renderValue={selected => (
                                <Box
                                  sx={{
                                    whiteSpace: "nowrap",
                                    overflow: "hidden",
                                    width: "5rem",
                                    textOverflow: "ellipsis",
                                    fontFamily: selected
                                  }}
                                >
                                  {selected || "Select an option"}
                                </Box>
                              )}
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
                                fontSize: "16px",
                                fontWeight: "400 !important",
                                color: "#000",
                                fontFamily: "Poppins"
                              }}
                            >
                              Size
                            </FormLabel>
                            <CustomSelect
                              type="text"
                              fullWidth={true}
                              disabled={!item.enabled || !isAdmin}
                              options={item?.fontSizes}
                              value={item.size}
                              onChange={e => handleSizeDropDown(e, item.id)}
                              dropdownIcon={CaretDown}
                              sx={{
                                width: "165px",
                                fontWeight: "400 !important",
                                fontFamily: "poppins !important",
                                "& .MuiSelect-select": {
                                  color: " #000 !important",
                                  fontWeight: "400 !important"
                                },
                                "&.MuiOutlinedInput-root": {
                                  boxShadow: "none !important",
                                  fontWeight: "400 !important"
                                },
                                "& .MuiSelect-select.Mui-disabled": {
                                  WebkitTextFillColor: "#000 !important",
                                  color: "#000 !important",
                                  opacity: 1
                                },
                                "&:hover": { boxShadow: "none !important" },
                                "&.Mui-focused": {
                                  boxShadow: "none !important"
                                },
                                ...(!isAdmin && {
                                  backgroundColor: "#E9E9E9",
                                  color: "#000",
                                  borderColor: "#E9E9E9"
                                })
                              }}
                              renderValue={selected => (
                                <Box
                                  sx={{
                                    whiteSpace: "nowrap",
                                    overflow: "hidden",
                                    width: "5rem",
                                    textOverflow: "ellipsis"
                                  }}
                                >
                                  {selected.replace("px", "") ||
                                    "Select an option"}
                                </Box>
                              )}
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
                                fontSize: "16px",
                                fontWeight: 400,
                                color: "#000",
                                fontFamily: "Poppins"
                              }}
                            >
                              Style
                            </FormLabel>
                            <CustomSelect
                              type="text"
                              fullWidth={true}
                              options={styleOptions}
                              value={item.style}
                              disabled={!item.enabled || !isAdmin}
                              onChange={e => handleStyleDropDown(e, item.id)}
                              dropdownIcon={CaretDown}
                              sx={{
                                width: "165px",
                                fontFamily: "poppins !important",
                                "& .MuiSelect-select": {
                                  color: " #000 !important"
                                },
                                "&.MuiOutlinedInput-root": {
                                  boxShadow: "none !important"
                                },
                                "& .MuiSelect-select.Mui-disabled": {
                                  WebkitTextFillColor: "#000 !important",
                                  color: "#000 !important",
                                  opacity: 1
                                },
                                "&:hover": { boxShadow: "none !important" },
                                "&.Mui-focused": {
                                  boxShadow: "none !important"
                                },
                                ...(!isAdmin && {
                                  backgroundColor: "#E9E9E9",
                                  color: "#000",
                                  borderColor: "#E9E9E9"
                                })
                              }}
                              renderValue={selected => (
                                <Box
                                  sx={{
                                    whiteSpace: "nowrap",
                                    overflow: "hidden",
                                    width: "5rem",
                                    textOverflow: "ellipsis",
                                    fontWeight:
                                      selected === "Extra Bold"
                                        ? 900
                                        : selected === "Bold"
                                        ? "Bold"
                                        : "regular"
                                  }}
                                >
                                  {selected || "Select an option"}
                                </Box>
                              )}
                            />
                          </Stack>
                        </Grid>
                      ) : (
                        <></>
                      )}
                    </Grid>
                  </Grid>
                </Grid>
              </React.Fragment>
            ))}
          </Grid>

          {/* Preview Section */}
          <Grid
            item
            xs={12}
            md={3}
            sx={{
              paddingLeft: "0px",
            }}
          >
            <Card
              elevation={0}
              sx={{
                // boxShadow: "none"
                 boxShadow: "0px 2px 6px rgba(0,0,0,0.1)",
                borderRadius: "8px",
                border: "1px solid #E7E7E7",
              }}
              // sx={{
              //   // borderLeft: `1px solid ${theme.palette.divider}`,
              //   // minHeight: "100%",
              //   borderTop: "none",
              //   borderBottom: "none",
              //   boxShadow: theme.shadows[2],
              //   textAlign: "center",
              //   position: "relative",
              //   "@media (min-width: 1024px)": {
              //     position: "sticky",
              //     top: "5rem",
              //     height: "fit-content",
              //     zIndex: 10
              //   }
              // }}
            >
              <CardContent
                sx={{
                  padding: "0px !important",
                  "&:last-child": {
                    paddingBottom: 0
                  }
                }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    pt: 5,
                    pb: 8,
                    borderRadius: 2,
                    backgroundColor: "#f5f5f5",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    minHeight: "28rem",
                  }}
                >
                  {/* Title */}
                  <Typography
                    fontFamily={"poppins"}
                    sx={{
                      fontWeight: 700,
                      fontSize: "11.04px",
                      mb: 2,
                      color: "#000"
                    }}
                  >
                    QR Tag Preview
                  </Typography>

                  <Box
                    sx={{
                      position: "relative",
                      display: "inline-block",
                      backgroundColor: "#fff"
                    }}
                  >
                    {expressServiceLogoConfig?.enabled && (
                      <>
                        <Box sx={{ position: "absolute", left: 6 }}>
                          <CarProfile
                            size={
                              parseFloat(expressServiceLogoConfig?.size) * 2
                            }
                          />
                        </Box>
                      </>
                    )}
                    {/* Tag Box */}
                    <Box
                      sx={{
                        width: "12rem",
                        //   height: "15rem",
                        border: "2px solid black",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        py: 0.5,
                        px: 0.5,
                        gap: "2px"
                      }}
                    >
                      {storeNumberConfig?.enabled ||
                      storeNameConfig?.enabled ? (
                        <Typography
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center"
                          }}
                        >
                          {storeNameConfig?.enabled && (
                            <Typography
                              component="span"
                              sx={{
                                fontFamily: storeNameConfig?.font,
                                fontSize: `${storeNameConfig?.size}px`,
                                fontStyle:
                                  storeNameConfig?.style === "italic"
                                    ? "italic"
                                    : "normal",
                                fontWeight:
                                  storeNameConfig?.style === "Extra Bold"
                                    ? 900
                                    : storeNameConfig?.style === "Bold"
                                    ? 700
                                    : "normal"
                              }}
                            >
                              NFC
                            </Typography>
                          )}
                          {storeNumberConfig?.enabled &&
                            storeNameConfig?.enabled && (
                              <Box
                                sx={{
                                  borderLeft: "1px solid #ccc",
                                  height: "1em",
                                  mx: 1
                                }}
                              />
                            )}
                          {storeNumberConfig?.enabled && (
                            <Typography
                              sx={{
                                component: "span",
                                fontFamily: storeNumberConfig?.font,
                                fontSize: `${storeNumberConfig?.size}px`,
                                fontStyle:
                                  storeNumberConfig?.style === "italic"
                                    ? "italic"
                                    : "normal",
                                fontWeight:
                                  storeNumberConfig?.style === "Extra Bold"
                                    ? 900
                                    : storeNumberConfig?.style === "Bold"
                                    ? 700
                                    : "normal"
                              }}
                            >
                              T118
                            </Typography>
                          )}
                        </Typography>
                      ) : null}

                      {/* {orderNumberConfig?.enabled ? (
                      <Typography
                        sx={{
                          fontFamily: orderNumberConfig?.font,
                          fontSize: orderNumberConfig?.size,
                          fontStyle:
                            orderNumberConfig?.style === "italic"
                              ? "italic"
                              : "",
                          fontWeight:
                            orderNumberConfig?.style === "Extra Bold"
                              ? 900
                              : orderNumberConfig?.style === "Bold"
                              ? 700
                              : "normal"
                        }}
                      >
                        T12454 - 6 / 10
                      </Typography>
                    ) : (
                      <></>
                    )} */}
                      <Box sx={{ display: "flex", flexDirection: "row" }}>
                        {expressServiceLogoConfig.logoURL?.preview && (
                          <Box sx={{ display: "flex", alignItems: "center" }}>
                            <Avatar
                              src={expressServiceLogoConfig.logoURL.preview}
                              alt="express"
                              sx={{
                                width: expressServiceLogoConfig?.sizeLB?.width,
                                height:
                                  expressServiceLogoConfig?.sizeLB?.height,
                                mr: 1,
                                "& .MuiAvatar-img": {
                                  objectFit: "contain"
                                }
                              }}
                              variant="square"
                            />
                          </Box>
                        )}

                        {orderNumberConfig?.enabled ||
                        garmentCountConfig?.enabled ? (
                          <Typography
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center"
                            }}
                          >
                            {orderNumberConfig?.enabled && (
                              <Typography
                                component="span"
                                sx={{
                                  fontFamily: orderNumberConfig?.font,
                                  fontSize: `${orderNumberConfig?.size}px`,
                                  fontStyle:
                                    orderNumberConfig?.style === "italic"
                                      ? "italic"
                                      : "normal",
                                  fontWeight:
                                    orderNumberConfig?.style === "Extra Bold"
                                      ? 900
                                      : orderNumberConfig?.style === "Bold"
                                      ? 700
                                      : "normal"
                                }}
                              >
                                T12454
                              </Typography>
                            )}

                            {orderNumberConfig?.enabled &&
                              garmentCountConfig?.enabled && (
                                <Typography
                                  component={"span"}
                                  sx={{
                                    fontFamily: garmentCountConfig?.font,
                                    fontSize: `${garmentCountConfig?.size}px`,
                                    fontStyle:
                                      garmentCountConfig?.style === "italic"
                                        ? "italic"
                                        : "normal",
                                    fontWeight:
                                      garmentCountConfig?.style === "Extra Bold"
                                        ? 900
                                        : garmentCountConfig?.style === "Bold"
                                        ? 700
                                        : "normal"
                                  }}
                                >
                                  {" "}
                                  -{" "}
                                </Typography>
                              )}

                            {garmentCountConfig?.enabled && (
                              <Typography
                                component="span"
                                sx={{
                                  fontFamily: garmentCountConfig?.font,
                                  fontSize: `${garmentCountConfig?.size}px`,
                                  fontStyle:
                                    garmentCountConfig?.style === "italic"
                                      ? "italic"
                                      : "normal",
                                  fontWeight:
                                    garmentCountConfig?.style === "Extra Bold"
                                      ? 900
                                      : garmentCountConfig?.style === "Bold"
                                      ? 700
                                      : "normal"
                                }}
                              >
                                6/10
                              </Typography>
                            )}
                          </Typography>
                        ) : null}
                      </Box>

                      {customerConfig?.enabled && (
                        <>
                          <Typography
                            sx={{
                              fontFamily: customerConfig?.font,
                              fontSize: `${customerConfig?.size}px`,
                              // fontStyle:
                              //   customerConfig?.style === "italic"
                              //     ? "italic"
                              //     : "",
                              fontWeight:
                                customerConfig?.style === "Extra Bold"
                                  ? 900
                                  : customerConfig?.style === "Bold"
                                  ? 700
                                  : "normal"
                            }}
                          >
                            Rahul Mehra
                          </Typography>
                        </>
                      )}

                      {/* <QRCode value="https://example.com" size={60} /> */}
                      {qrConfig.enabled ? (
                        <Box
                          component="img"
                          sx={{
                            height: 100,
                            width: 100,
                            maxHeight: { xs: 233, md: 167 },
                            maxWidth: { xs: 250, md: 180 }
                          }}
                          alt="qr code"
                          src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg"
                        />
                      ) : (
                        <></>
                      )}
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          gap: 0.5
                        }}
                      >
                        {orderDateConfig?.enabled ? (
                          <Typography
                            sx={{
                              fontFamily: orderDateConfig?.font,
                              fontSize: `${orderDateConfig?.size}px`,
                              fontStyle:
                                orderDateConfig?.style === "italic"
                                  ? "italic"
                                  : "",
                              fontWeight:
                                orderDateConfig?.style === "Extra Bold"
                                  ? 900
                                  : orderDateConfig?.style === "Bold"
                                  ? 700
                                  : "normal"
                            }}
                          >
                            06 Jun 24
                          </Typography>
                        ) : (
                          <></>
                        )}

                        {orderDateConfig?.enabled && dueDateConfig?.enabled ? (
                          <Typography> / </Typography>
                        ) : (
                          <></>
                        )}

                        {dueDateConfig?.enabled ? (
                          <Typography
                            sx={{
                              fontFamily: dueDateConfig?.font,
                              fontSize: `${dueDateConfig?.size}px`,
                              fontStyle:
                                dueDateConfig?.style === "italic"
                                  ? "italic"
                                  : "",
                              fontWeight:
                                dueDateConfig?.style === "Extra Bold"
                                  ? 900
                                  : dueDateConfig?.style === "Bold"
                                  ? 700
                                  : "normal"
                            }}
                          >
                            10 Jun 24
                          </Typography>
                        ) : (
                          <></>
                        )}
                      </Box>

                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          gap: 0.5
                        }}
                      >
                        {[
                          serviceNameConfig?.enabled && {
                            text: "DC",
                            ...serviceNameConfig
                          },
                          packagingTypeConfig?.enabled && {
                            text: "Fold",
                            ...packagingTypeConfig
                          },
                          garmentNameConfig?.enabled && {
                            text: "Shirt",
                            ...garmentNameConfig
                          }
                        ]
                          .filter(Boolean) // Remove falsy values
                          .map(
                            (item, index, arr) =>
                              item && (
                                <React.Fragment key={index}>
                                  <Typography
                                    sx={{
                                      fontFamily: item.font,
                                      fontSize: `${item.size}px`,
                                      fontStyle:
                                        item.style === "italic" ? "italic" : "",
                                      fontWeight:
                                        item?.style === "Extra Bold"
                                          ? 900
                                          : item?.style === "Bold"
                                          ? 700
                                          : "normal"
                                    }}
                                  >
                                    {item.text}
                                  </Typography>
                                  {index < arr.length - 1 && (
                                    <Typography> / </Typography>
                                  )}
                                </React.Fragment>
                              )
                          )}
                      </Box>

                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          gap: 0.5
                        }}
                      >
                        {brandConfig?.enabled ? (
                          <Typography
                            sx={{
                              fontFamily: brandConfig?.font,
                              fontSize: `${brandConfig?.size}px`,
                              fontStyle:
                                brandConfig?.style === "italic" ? "italic" : "",
                              fontWeight:
                                brandConfig?.style === "Extra Bold"
                                  ? 900
                                  : brandConfig?.style === "Bold"
                                  ? 700
                                  : "normal"
                            }}
                          >
                            Lacoste
                          </Typography>
                        ) : (
                          <></>
                        )}

                        {brandConfig?.enabled && colorConfig?.enabled ? (
                          <Typography> / </Typography>
                        ) : (
                          <></>
                        )}

                        {colorConfig?.enabled ? (
                          <Typography
                            sx={{
                              fontFamily: colorConfig?.font,
                              fontSize: `${colorConfig?.size}px`,
                              fontStyle:
                                colorConfig?.style === "italic" ? "italic" : "",
                              fontWeight:
                                colorConfig?.style === "Extra Bold"
                                  ? 900
                                  : colorConfig?.style === "Bold"
                                  ? 700
                                  : "normal"
                            }}
                          >
                            Black
                          </Typography>
                        ) : (
                          <></>
                        )}
                      </Box>

                      {defectConfig?.enabled ? (
                        <Typography
                          sx={{
                            fontFamily: defectConfig?.font,
                            fontSize: `${defectConfig?.size}px`,
                            fontStyle:
                              defectConfig?.style === "italic" ? "italic" : "",
                            fontWeight:
                              defectConfig?.style === "Extra Bold"
                                ? 900
                                : defectConfig?.style === "Bold"
                                ? 700
                                : "normal"
                          }}
                        >
                          Coffee Stain
                        </Typography>
                      ) : (
                        <></>
                      )}
                    </Box>
                    <MeasurementLine
                      orientation="vertical"
                      label={qrConfig?.enabled ? "2.5 inch" : "1.8 inch"}
                    />
                    <MeasurementLine
                      orientation="horizontal"
                      label="1.5 inch"
                    />
                  </Box>
                </Paper>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
        <Box
          sx={{
            display: "flex",
            gap: 2,
            mt: 4,
            justifyContent: "flex-end"
          }}
        >
          {isAdmin ? (
            <ButtonMui
              buttonType="tertiary"
              onClick={handleResetClick}
              sx={{ fontFamily: "Poppins" }}
            >
              Reset
            </ButtonMui>
          ) : null}

          <ButtonMui buttonType="primary" sx={{ fontFamily: "Poppins" }}>
            Save
          </ButtonMui>
        </Box>
      </Box>
    </>
  );
};

export default QrTagConfigurationPage;
