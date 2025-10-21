import React, { useState } from "react";
import {
  Box,
  Grid,
  Typography,
  Button,
  IconButton,
  Tooltip,
  Switch,
  FormControlLabel,
  InputAdornment,
  Stack,
  Chip
} from "@mui/material";
import InputTextMui from "@saleor/components/InputTextMui";
import CustomSelectNew from "@saleor/components/CustomSelect/CustomSelectNew";
import { makeStyles, useTheme } from "@material-ui/core";
import { X, XCircle } from "@phosphor-icons/react";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import { isUserAdmin } from "@saleor/misc";
import useUser from "@saleor/hooks/useUser.ts";
import { Info } from "@phosphor-icons/react";
import PackageModal from "./PackageModal";
interface Service {
  key: string;
  value: string;
  unit: string;
}

interface FormData {
  prefix: string;
  orderNumber: string;
  noteType: string;
  image: File | null;
  services: Service[];
  carpetDateOffset: string;
  discountMinLimit: string;
  discountMaxLimit: string;
  zeroPriceConfirmation: boolean;
  autoPrintInvoice: boolean;
  autoPrintTags: boolean;
  bigGarmentIcon: boolean;
  mobileMandatory: boolean;
  orderPreviewAfterSubmit: boolean;
  otpBasedPackageOrder: boolean;
  showZeroPriceGarments: boolean;
  dueDatePopup: boolean;
  editRemarkMandatory: boolean;
  showServiceWorkload: boolean;
  defaultPackages: Record<string, boolean>;
}
const switchStyle = {
  width: 42,
  height: 26,
  padding: 0,
  display: "flex",
  "& .MuiSwitch-switchBase": {
    padding: "2px 0 0 2px",
    transitionDuration: "300ms",
    "&.Mui-checked": {
      transform: "translateX(16px)",
      color: "#fff",
      "& + .MuiSwitch-track": {
        backgroundColor: "#E87928",
        opacity: 1
      }
    },
    "&.Mui-checked.Mui-disabled + .MuiSwitch-track": {
      backgroundColor: "#DFAC98 !important"
    }
  },
  "& .MuiSwitch-thumb": {
    boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.1)",
    width: 22,
    height: 22,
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
};

const useStyle = makeStyles(
  () => ({
    tooltipStyling: {
      backgroundColor: "#FFBFA6 !important",
      color: "black !important",
      fontSize: "14px !important",
      width: "auto !important",
      maxWidth: "none !important",
      fontFamily: "poppins",
      height: "40px !important",
      display: "flex",
      alignItems: "center",
      whiteSpace: "nowrap",
      "& .MuiTooltip-arrow": {
        color: "#FFBFA6 !important"
      }
    }
  }),
  {
    name: "DashboardContent"
  }
);

const Order = () => {
  const { user } = useUser();
  const classes = useStyle({});
  const [openDialog, setOpenDialog] = React.useState({
    enable: false,
    dialog: "confirmation",
    submit: () => {},
    closeDialog: () => {},
    paperProps: { borderRadius: "20px", width: "30rem", height: "27rem" },
    // message: null,
    props: {}
  });
  const handleClose = () => {
    setOpenDialog({
      ...openDialog,
      enable: false,
      dialog: "",
      submit: () => {},
      closeDialog: () => {},
      props: {}
      // message: null
    });
  };
  const isAdmin = isUserAdmin(user);

  const labelStyle = {
    mb: 2,
    ml: "0.2rem",
    "& .MuiFormControlLabel-label": {
      fontFamily: "Poppins",
      marginLeft: "8px",
      color: "#000 !important", // force black text
      opacity: 1,
      fontWeight: 400
    }
  };
  const defaultServiceValues = {
    deliveryOffset: "3",
    urgent: "Express Service",
    rate: "50",
    dayOffset: "0"
  };

  const prefixOptions = [
    { key: "T", value: "T" },
    { key: "A", value: "A" }
  ];
  const laundrySubServices = [
    "Wash & Fold",
    "Wash & Steam Iron",
    "Woolen & Steam Iron",
    "Woolen Wash & Fold",
    "Premium Laundry"
  ];
  const defaultPackages = [
    "Defualt Package 2000",
    "Defualt Package 5000",
    "Defualt Package 10000"
  ];
  const [formData, setFormData] = useState<FormData>({
    prefix: "T",
    orderNumber: "20470",
    noteType: "Invoice Based",
    image: null,
    services: [
      {
        key: "Cleaning",
        value: "Cleaning",
        unit: "Per Pcs",
        ...defaultServiceValues
      },
      {
        key: "All Laundry",
        value: "All Laundry",
        subServices: laundrySubServices.map(name => ({
          key: name,
          value: name,
          unit: "Per Kg",
          ...defaultServiceValues
        }))
      },
      {
        key: "Steam Iron",
        value: "Steam Iron",
        unit: "Per Pcs",
        ...defaultServiceValues
      },
      {
        key: "Shoes",
        value: "Shoes",
        unit: "Per Pcs",
        ...defaultServiceValues
      },
      {
        key: "Carpet",
        value: "Carpet",
        unit: "Per Panel",
        ...defaultServiceValues
      },
      {
        key: "Curtains",
        value: "Curtains",
        unit: "Per Sqft",
        ...defaultServiceValues
      }
    ],
    carpetDateOffset: "20",
    discountMinLimit: "20",
    discountMaxLimit: "100",
    dueDatePopup: true,
    editRemarkMandatory: true,
    showServiceWorkload: true,
    zeroPriceConfirmation: true,
    autoPrintInvoice: true,
    autoPrintTags: true,
    bigGarmentIcon: true,
    mobileMandatory: true,
    orderPreviewAfterSubmit: true,
    otpBasedPackageOrder: true,
    showZeroPriceGarments: true,
    defaultPackages: defaultPackages.reduce(
      (acc, pkg) => ({ ...acc, [pkg]: true }),
      {}
    )
  });

  const invoicePreview = `${formData.prefix}25-${formData.orderNumber}`;
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFormData(prev => ({ ...prev, image: file }));
  };

  const handleRemoveImage = () => {
    setFormData(prev => ({ ...prev, image: null }));
  };

  const services = [
    { key: "Cleaning", value: "Cleaning" },
    { key: "All Laundry", value: "All Laundry" },
    { key: "Steam Iron", value: "Steam Iron" },
    { key: "Shoes", value: "Shoes" },
    { key: "Carpet", value: "Carpet" },
    { key: "Curtains", value: "Curtains" }
  ];
  const handleChange = (event: React.ChangeEvent<{ value: unknown }>) => {
    const selectedValues = event.target.value as string[];

    setFormData(prev => {
      const existingServices = prev.services;

      // Keep only services that are still selected
      const keptServices = existingServices.filter(s =>
        selectedValues.includes(s.value)
      );

      // Add new services that are selected but not in keptServices
      const newServices = selectedValues
        .filter(val => !keptServices.some(s => s.value === val))
        .map(val => {
          if (val === "All Laundry") {
            return {
              key: "All Laundry",
              value: "All Laundry",
              subServices: laundrySubServices.map(name => ({
                key: name,
                value: name,
                unit: "Per Kg",
                ...defaultServiceValues
              }))
            };
          }
          // Always set the correct unit for each service
          let unit = "Per Pcs";
          if (val === "Carpet") unit = "Per Panel";
          if (val === "Curtains") unit = "Per Sqft";
          return {
            key: val,
            value: val,
            unit,
            ...defaultServiceValues
          };
        });

      return {
        ...prev,
        services: [...keptServices, ...newServices]
      };
    });
  };

  const handleSubServiceChange = (
    parentValue: string,
    subValue: string,
    field: string,
    newValue: string
  ) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.map(service =>
        service.value === parentValue
          ? {
              ...service,
              subServices: service.subServices?.map(sub =>
                sub.value === subValue ? { ...sub, [field]: newValue } : sub
              )
            }
          : service
      )
    }));
  };

  const receiptConfiguration = [
    {
      key: "dueDatePopup",
      label:
        "Enable due date confirmation pop up at the time of order submission."
    },
    {
      key: "editRemarkMandatory",
      label: "Remark/reason is mandatory every time an order is edited."
    },
    {
      key: "showServiceWorkload",
      label: "Show workload for each service for the selected due date."
    }
  ];

  const otherConfiguration = [
    {
      key: "zeroPriceConfirmation",
      label:
        "Enable pop up confirmation if price chosen as ZERO for any garment."
    },
    {
      key: "autoPrintInvoice",
      label:
        "System should print invoice ticket automatically as the order is generated."
    },
    {
      key: "autoPrintTags",
      label:
        "System should print garment tags automatically as the order is generated."
    },
    {
      key: "bigGarmentIcon",
      label:
        "I want the garment icon big and clear even if the name is curtailed."
    },
    {
      key: "mobileMandatory",
      label: "Mobile number should be mandatory for every customer."
    },
    {
      key: "orderPreviewAfterSubmit",
      label: "I want to see the preview of the order just after submission."
    },
    {
      key: "otpBasedPackageOrder",
      label: "I want to enable OTP-based order creation for packages."
    },
    {
      key: "showZeroPriceGarments",
      label:
        "Display garments with a zero price on the dry cleaning booking screen."
    }
  ];
  const managerOtherConfiguration = [
    {
      key: "zeroPriceConfirmation",
      label: "Enable Due date Pop up at order submission"
    },
    {
      key: "autoPrintInvoice",
      label: "Show workload for each service"
    },
    {
      key: "autoPrintTags",
      label: "Pop Up on price chossen as 0 for any garment"
    },
    {
      key: "bigGarmentIcon",
      label: "Print invoice automatically on order generation"
    },
    {
      key: "mobileMandatory",
      label: "Print Tag automatically on order generation"
    }
  ];
  return (
    <>
      <Box gap={2} sx={{ display: "flex", flexDirection: "column" }}>
        <Typography
          variant="h6"
          fontFamily="Poppins"
          fontSize={16}
          color={"black"}
          mb={2}
        >
          New Order Screen Configurations
        </Typography>
        <Grid container spacing={2}>
          {/* Start Order From */}
          <Grid item xs={12} md={6}>
            <Typography
              fontFamily="Poppins"
              sx={{ fontSize: 16, mb: "4.8px", color: "black" }}
            >
              Start Order From
            </Typography>
            <Box sx={{ display: "flex", gap: 1.5 }}>
              <Box sx={{ width: "20%" }}>
                <CustomSelectNew
                  value={formData.prefix}
                  isRadio
                  handleChange={e =>
                    setFormData(prev => ({ ...prev, prefix: e.target.value }))
                  }
                  options={prefixOptions}
                  sx={{ "& .MuiSelect-select": { color: "#000" } }}
                />
              </Box>
              <Box sx={{ width: "80%" }}>
                <InputTextMui
                  value={formData.orderNumber}
                  onChange={e =>
                    setFormData(prev => ({
                      ...prev,
                      orderNumber: e.target.value
                    }))
                  }
                  valueType="number-positive-no-decimal"
                  fullWidth
                />
              </Box>
            </Box>
          </Grid>

          {/* Invoice Number Preview */}
          <Grid item xs={12} md={3}>
            <InputTextMui
              label="Invoice Number Preview"
              value={invoicePreview}
              fullWidth
              disabled
              sx={{
                background: "rgba(233, 233, 233, 1)",
                "& .MuiInputBase-input.Mui-disabled": {
                  WebkitTextFillColor: "#000"
                }
              }}
            />
          </Grid>

          {/* Workshop Note Type */}
          <Grid item xs={12} md={3}>
            <CustomSelectNew
              label="Workshop Note Type"
              value={formData.noteType}
              isRadio
              handleChange={e =>
                setFormData(prev => ({ ...prev, noteType: e.target.value }))
              }
              options={[
                { key: "Invoice Based", value: "Invoice Based" },
                { key: "Job Based", value: "Job Based" }
              ]}
              fullWidth
              sx={{ "& .MuiSelect-select": { color: "#000" } }}
            />
          </Grid>
        </Grid>
        {/* Service Config Section */}
        <Grid spacing={2}>
          <Typography
            variant="subtitle1"
            fontWeight={500}
            fontFamily="Poppins"
            mb={2}
            mt={1}
            color={"black"}
          >
            Service Configuration
          </Typography>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
            <Typography
              color={"black"}
              sx={{
                fontFamily: "Poppins",
                fontSize: "16px",
                fontWeight: 400,
                mt: "6px"
              }}
            >
              Bulk Price List
            </Typography>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: formData.image ? "space-between" : "flex-end",
                borderRadius: "12px",
                border: "1px solid #D1D1D1",
                height: "52px",
                py: "2px",
                px: 1,
                gap: 1,
                width: "100%"
              }}
            >
              {formData.image ? (
                <>
                  <Typography
                    sx={{
                      fontSize: 14,
                      color: "#333",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                      maxWidth: "70%"
                    }}
                  >
                    {formData.image.name}
                  </Typography>
                  <IconButton
                    size="small"
                    onClick={handleRemoveImage}
                    sx={{
                      color: "#E77A50",
                      textTransform: "none",
                      height: "36px",
                      borderRadius: "8px",
                      fontSize: "16px",
                      fontWeight: 600,
                      minWidth: "85px",
                      px: 2,
                      boxShadow: "none",
                      textDecoration: "underline",
                      fontFamily: "Poppins"
                    }}
                  >
                    View Sample File
                  </IconButton>
                </>
              ) : (
                <Button
                  component="label"
                  sx={{
                    color: "#E77A50",
                    textTransform: "none",
                    height: "36px",
                    borderRadius: "8px",
                    fontSize: "16px",
                    fontWeight: 600,
                    minWidth: "85px",
                    px: 2,
                    boxShadow: "none",
                    textDecoration: "underline",
                    fontFamily: "Poppins"
                  }}
                >
                  UPLOAD
                  <input
                    hidden
                    accept="image/*"
                    type="file"
                    onChange={handleImageUpload}
                  />
                </Button>
              )}
            </Box>
          </Box>
        </Grid>

        <Grid spacing={2}>
          {/* Services Select */}
          <CustomSelectNew
            label="Services"
            options={services}
            value={formData.services.map(service => ({
              key: service.key,
              value: service.value
            }))}
            searchable
            infiniteScroll
            isCheckbox
            multiSelect
            handleChange={handleChange}
            fullWidth
            renderValue={selected => (
              <Box
                sx={{ display: "flex", flexWrap: "wrap", gap: 2.5 }}
                onClick={e => e.stopPropagation()}
              >
                {selected.map(val => {
                  const match = services.find(s => s.value === val);
                  return (
                    <Chip
                      key={val}
                      label={match?.key || val}
                      sx={{
                        borderRadius: "12px",
                        background: "#fff",
                        border: "1px solid rgba(209, 209, 209, 1)",
                        fontSize: "14px",
                        fontWeight: 400,
                        pointerEvents: "auto",
                        color: "#000",
                        "& .MuiChip-label": {
                          fontFamily: "Poppins",
                          paddingRight: "25px" // extra space between text and icon
                        },
                        "& .MuiChip-deleteIcon": {
                          color: "#212636",
                          WebkitTapHighlightColor: "transparent",
                          marginLeft: "auto", // forces icon to end
                          "&:hover": {
                            backgroundColor: "transparent"
                          }
                        }
                      }}
                      deleteIcon={
                        <XCircle
                          size={20}
                          onMouseDown={e => {
                            e.preventDefault();
                            e.stopPropagation();
                          }}
                        />
                      }
                      onDelete={e => {
                        e.preventDefault();
                        e.stopPropagation();

                        const currentSelectedValues = formData.services.map(
                          s => s.value
                        );

                        const newSelectedValues = currentSelectedValues.filter(
                          value => value !== val
                        );

                        const changeEvent = {
                          target: {
                            value: newSelectedValues
                          }
                        } as React.ChangeEvent<{ value: unknown }>;

                        handleChange(changeEvent);
                      }}
                    />
                  );
                })}
              </Box>
            )}
          />
        </Grid>
        {/* Service Config Table */}
        <Grid container spacing={2}>
          {formData.services.map(service => (
            <React.Fragment key={service.value}>
              {service.value === "All Laundry" ? (
                <>
                  {service.subServices?.map(sub => (
                    <React.Fragment key={sub.value}>
                      {/* Delivery Offset */}
                      <Grid item xs={12} md={4}>
                        <InputTextMui
                          label={`Delivery Date Offset for ${sub.key}`}
                          value={sub.deliveryOffset}
                          onChange={e =>
                            handleSubServiceChange(
                              service.value,
                              sub.value,
                              "deliveryOffset",
                              e.target.value
                            )
                          }
                          valueType="number-positive-no-decimal"
                          fullWidth
                        />
                      </Grid>

                      {/* Unit */}
                      <Grid item xs={12} md={3}>
                        <InputTextMui
                          label={`Unit for ${sub.key}`}
                          value={sub.unit}
                          onChange={e =>
                            handleSubServiceChange(
                              service.value,
                              sub.value,
                              "unit",
                              e.target.value
                            )
                          }
                          fullWidth
                          disabled
                          sx={{
                            "& .MuiInputBase-input.Mui-disabled": {
                              WebkitTextFillColor: "#000"
                            }
                          }}
                        />
                      </Grid>

                      {/* Urgent */}
                      <Grid item xs={12} md={2.5}>
                        <CustomSelectNew
                          isRadio
                          label="Urgent #1"
                          value={sub.urgent}
                          handleChange={e =>
                            handleSubServiceChange(
                              service.value,
                              sub.value,
                              "urgent",
                              e.target.value
                            )
                          }
                          options={[
                            {
                              key: "Express Service",
                              value: "Express Service"
                            },
                            { key: "Super Fast", value: "Super Fast" }
                          ]}
                          fullWidth
                          sx={{ "& .MuiSelect-select": { color: "#000" } }}
                        />
                      </Grid>

                      {/* Rate */}
                      <Grid item xs={12} md={1.25}>
                        <InputTextMui
                          label="Rate"
                          value={sub.rate}
                          onChange={e =>
                            handleSubServiceChange(
                              service.value,
                              sub.value,
                              "rate",
                              e.target.value
                            )
                          }
                          valueType="number-positive-no-decimal"
                          fullWidth
                          endAdornment={
                            <InputAdornment position="end">
                              <Typography fontWeight={600} color="black">
                                %
                              </Typography>
                            </InputAdornment>
                          }
                        />
                      </Grid>

                      {/* Day Offset */}
                      <Grid item xs={12} md={1.25}>
                        <InputTextMui
                          label="Day Offset"
                          value={sub.dayOffset}
                          onChange={e =>
                            handleSubServiceChange(
                              service.value,
                              sub.value,
                              "dayOffset",
                              e.target.value
                            )
                          }
                          valueType="number-positive-no-decimal"
                          fullWidth
                        />
                      </Grid>
                    </React.Fragment>
                  ))}
                </>
              ) : (
                // All other services
                <>
                  <Grid item xs={12} md={4}>
                    <InputTextMui
                      label={`Delivery Date Offset for ${service.key}`}
                      value={service.deliveryOffset}
                      onChange={e =>
                        setFormData(prev => ({
                          ...prev,
                          services: prev.services.map(s =>
                            s.value === service.value
                              ? { ...s, deliveryOffset: e.target.value }
                              : s
                          )
                        }))
                      }
                      valueType="number-positive-no-decimal"
                      fullWidth
                    />
                  </Grid>

                  <Grid item xs={12} md={3}>
                    <InputTextMui
                      // label={`Price for ${service.key}`}
                      // value={service.price}
                      // onChange={e =>
                      //   setFormData(prev => ({
                      //     ...prev,
                      //     services: prev.services.map(s =>
                      //       s.value === service.value
                      //         ? { ...s, price: e.target.value }
                      //         : s
                      //     )
                      //   }))
                      // }
                      // valueType="number-positive-no-decimal"
                      // fullWidth
                      label={`Unit for ${service.key}`}
                      value={service.unit}
                      onChange={e =>
                        setFormData(prev => ({
                          ...prev,
                          services: prev.services.map(s =>
                            s.value === service.value
                              ? { ...s, unit: e.target.value }
                              : s
                          )
                        }))
                      }
                      fullWidth
                      disabled
                      sx={{
                        "& .MuiInputBase-input.Mui-disabled": {
                          WebkitTextFillColor: "#000"
                        }
                      }}
                    />
                  </Grid>

                  <Grid item xs={12} md={2.5}>
                    <CustomSelectNew
                      isRadio
                      label="Urgent #1"
                      value={service.urgent}
                      handleChange={e =>
                        setFormData(prev => ({
                          ...prev,
                          services: prev.services.map(s =>
                            s.value === service.value
                              ? { ...s, urgent: e.target.value }
                              : s
                          )
                        }))
                      }
                      options={[
                        { key: "Express Service", value: "Express Service" },
                        { key: "Super Fast", value: "Super Fast" }
                      ]}
                      fullWidth
                      sx={{ "& .MuiSelect-select": { color: "#000" } }}
                    />
                  </Grid>

                  <Grid item xs={12} md={1.25}>
                    <InputTextMui
                      label="Rate"
                      value={service.rate}
                      onChange={e =>
                        setFormData(prev => ({
                          ...prev,
                          services: prev.services.map(s =>
                            s.value === service.value
                              ? { ...s, rate: e.target.value }
                              : s
                          )
                        }))
                      }
                      fullWidth
                      valueType="number-positive-no-decimal"
                      endAdornment={
                        <InputAdornment position="end">
                          <Typography fontWeight={600} color="black">
                            %
                          </Typography>
                        </InputAdornment>
                      }
                    />
                  </Grid>

                  <Grid item xs={12} md={1.25}>
                    <InputTextMui
                      label="Day Offset"
                      value={service.dayOffset}
                      onChange={e =>
                        setFormData(prev => ({
                          ...prev,
                          services: prev.services.map(s =>
                            s.value === service.value
                              ? { ...s, dayOffset: e.target.value }
                              : s
                          )
                        }))
                      }
                      fullWidth
                      valueType="number-positive-no-decimal"
                    />
                  </Grid>
                </>
              )}
            </React.Fragment>
          ))}
        </Grid>
        {/* Discount Configuration */}
        <Grid mt={2} spacing={2}>
          <Typography
            variant="subtitle1"
            fontWeight={500}
            fontFamily="Poppins"
            mb={4}
            color={"black"}
          >
            Discount configuration
          </Typography>
          <Box>
            <InputTextMui
              label="Discount for first customer"
              value={formData.carpetDateOffset}
              disabled
              onChange={e =>
                setFormData(prev => ({
                  ...prev,
                  carpetDateOffset: e.target.value
                }))
              }
              valueType="number-positive-no-decimal"
              tooltip={{
                title: "Cannot be less than 20%",
                placement: "right"
              }}
              endAdornment={
                <InputAdornment position="end">
                  <Typography
                    fontFamily={"Poppins"}
                    fontWeight={600}
                    color="black"
                  >
                    %
                  </Typography>
                </InputAdornment>
              }
              sx={{
                bgcolor: "#E9E9E9"
              }}
            />
          </Box>
          <Grid container spacing={2} mt={2}>
            <Grid item xs={12} md={6}>
              <InputTextMui
                label="Discount Min Limit (in %)"
                disabled
                value={formData.discountMinLimit}
                onChange={e =>
                  setFormData(prev => ({
                    ...prev,
                    discountMinLimit: e.target.value
                  }))
                }
                valueType="number-positive-no-decimal"
                endAdornment={
                  <InputAdornment position="end">
                    <Typography
                      fontFamily={"Poppins"}
                      fontWeight={600}
                      color="black"
                    >
                      %
                    </Typography>
                  </InputAdornment>
                }
                sx={{
                  bgcolor: "#E9E9E9"
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <InputTextMui
                label="Discount Max Limit (Flat)"
                disabled
                value={formData.discountMaxLimit}
                onChange={e =>
                  setFormData(prev => ({
                    ...prev,
                    discountMaxLimit: e.target.value
                  }))
                }
                valueType="number-positive-no-decimal"
                endAdornment={
                  <InputAdornment position="end">
                    <Typography
                      fontFamily={"Poppins"}
                      fontWeight={600}
                      color="black"
                    >
                      ₹
                    </Typography>
                  </InputAdornment>
                }
                sx={{
                  bgcolor: "#E9E9E9"
                }}
              />
            </Grid>
          </Grid>
          <Box mt={4}>
            <Stack direction="row" spacing={2}>
              <Typography
                variant="subtitle1"
                fontWeight={500}
                fontFamily="Poppins"
                mb={2}
                mt={2}
                color={"black"}
              >
                Default/Popular Packages
              </Typography>
              <Tooltip
                title="The Lorem Ipsum we know today is derived from parts of the first book"
                arrow
                placement="right"
                classes={{ tooltip: classes.tooltipStyling }}
                componentsProps={{
                  tooltip: {
                    sx: { fontFamily: "Poppins, sans-serif" }
                  }
                }}
              >
                <IconButton size="small" sx={{ mb: "0.3rem" }}>
                  <Info size={18} color="#343330" />
                </IconButton>
              </Tooltip>
            </Stack>
            <Stack direction="row" spacing={2} width="100%" mt={2}>
              {defaultPackages.map((label, idx) => (
                <ButtonMui
                  key={idx}
                  buttonType="primary"
                  sx={{
                    flex: 1, // makes all buttons equal width
                    borderRadius: "8px",
                    fontSize: { xs: "9px", sm: "16px" },
                    py: 1,
                    height: "52px",
                    textTransform: "none",
                    fontWeight: 400,
                    border: "1px solid #E77A50",
                    background: "rgba(231, 122, 80, 0.12)",
                    color: "black",
                    "&:hover": {
                      border: "1px solid #E77A50",
                      background: "rgba(231, 122, 80, 0.12)"
                    }
                  }}
                  onClick={() => {
                    setOpenDialog({
                      ...openDialog,
                      enabled: true,
                      dialog: "confirmation",
                      submit: () => {
                        handleClose();
                      },
                      closeDialog: handleClose,
                      props: {}
                    });
                  }}
                >
                  {label}
                </ButtonMui>
              ))}
            </Stack>
          </Box>
        </Grid>

        {/* Other configurations */}
        <Grid direction="column" mt={2} spacing={2}>
          <Typography
            variant="subtitle1"
            fontWeight={500}
            fontFamily="Poppins"
            mb={2}
            color={"black"}
          >
            Other configurations
          </Typography>
          {(isAdmin ? otherConfiguration : managerOtherConfiguration).map(
            (opt, idx, arr) => {
              const isManager = !isAdmin;
              const isDisabled = isManager && idx >= arr.length - 2; // last 2 toggles disabled

              return (
                <Grid item key={opt.key}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={!!formData[opt.key]}
                        onChange={e =>
                          setFormData(f => ({
                            ...f,
                            [opt.key]: e.target.checked
                          }))
                        }
                        sx={switchStyle}
                        disabled={isDisabled}
                      />
                    }
                    label={opt.label}
                    sx={labelStyle}
                  />
                </Grid>
              );
            }
          )}
        </Grid>
        {/* Save Reset */}
        <Grid item xs={12}>
          <Stack direction="row" justifyContent="flex-end" spacing={2}>
            <ButtonMui buttonType="primary" sx={{ width: "80px" }}>
              Save
            </ButtonMui>
          </Stack>
        </Grid>
      </Box>
      <PackageModal
        openDialog={openDialog}
        setOpenDialog={setOpenDialog}
        handleClose={handleClose}
      />
    </>
  );
};

export default Order;

// {/* Order Confirmation Popup */}
// <Grid spacing={2}>
//   <Typography
//     variant="subtitle1"
//     fontWeight={500}
//     fontFamily="Poppins"
//     mb={2}
//     color={"black"}
//   >
//     Order confirmation popup
//   </Typography>

//   {/* Left Column */}
//   <Grid item xs={12} sm={isAdmin ? 6 : 12}>
//     {receiptConfiguration
//       .filter(opt => opt.key !== "editRemarkMandatory")
//       .map(opt => (
//         <FormControlLabel
//           key={opt.key}
//           control={
//             <Switch
//               checked={!!formData[opt.key]}
//               onChange={e =>
//                 setFormData(f => ({ ...f, [opt.key]: e.target.checked }))
//               }
//               sx={switchStyle}
//             />
//           }
//           label={opt.label}
//           sx={labelStyle}
//         />
//       ))}
//   </Grid>
//   {isAdmin ? (
//     // Right Column → Remark only
//     <Grid item xs={12} sm={6}>
//       {receiptConfiguration
//         .filter(opt => opt.key === "editRemarkMandatory")
//         .map(opt => (
//           <FormControlLabel
//             key={opt.key}
//             control={
//               <Switch
//                 checked={!!formData[opt.key]}
//                 onChange={e =>
//                   setFormData(f => ({
//                     ...f,
//                     [opt.key]: e.target.checked
//                   }))
//                 }
//                 sx={switchStyle}
//               />
//             }
//             label={opt.label}
//             sx={labelStyle}
//           />
//         ))}
//     </Grid>
//   ) : null}
// </Grid>
