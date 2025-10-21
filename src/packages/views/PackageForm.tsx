import React, { useState, useMemo } from "react";
import {
  Stack,
  Box,
  Grid,
  Typography,
  Paper,
  Button,
  FormControlLabel,
  Checkbox,
  IconButton,
  Chip
} from "@mui/material";
import { Plus, Globe, X, XCircle } from "@phosphor-icons/react";
import InputTextMui from "@saleor/components/InputTextMui/InputTextMui";
import CustomSelectNew from "@saleor/components/CustomSelect/CustomSelectNew";
import useUser from "@saleor/hooks/useUser";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import { useServiceUnits } from "../queries";
import { usePackageCreate } from "../mutations";
import { useTheme } from "@material-ui/core";
import {
  packageValidityOptions,
  packageTypeOptions,
  packageInitialState,
  voucherTypeOptions
} from "../constants";
import CreatePackageConfirmationModal from "../components/CreatePackageConfirmationModal";
import SelectStoreModal from "../components/SelectStoreModal";
import useNotifier from "@saleor/hooks/useNotifier";
import SelectGarmentModal from "../components/SelectGarmentModal";
import {
  ServiceTypeFilterEnum,
  ServiceOrderField,
  OrderDirection
} from "@saleor/types/globalTypes";
import useFormValidate from "@saleor/hooks/useFormValidate";
import { useHistory } from "react-router";

const PackageForm = () => {
  const history = useHistory();
  const notify = useNotifier();
  const theme = useTheme();
  const {
    store: { id: storeId }
  } = useUser();

  const [packageFormData, setPackageFormData] = useState(packageInitialState);
  const [sharedNoOfMonths, setSharedNoOfMonths] = useState<number>(0);
  const [sharedVoucherPerMonth, setSharedVoucherPerMonth] = useState<number>(0);
  const [editServiceId, setEditServiceId] = useState<string>("");
  const [unpaid, setUnpaid] = useState<boolean>(false);
  const [addVoucherFields, setAddVoucherFields] = useState<boolean>(false);
  const [selectedVoucherIndex, setSelectedVoucherIndex] = useState<number>(0);
  const [garmentModalVisibility, setGarmentModalVisibility] = useState<boolean>(
    false
  );
  const [
    createPackageConfirmationModalVisibility,
    setCreatePackageConfirmationModalVisibility
  ] = useState<boolean>(false);
  const [selectStoreModalVisibility, setSelectStoreModalVisibility] = useState<
    boolean
  >(false);
  const [customPackageValidity, setCustomPackageValidity] = useState("");

  const { errors, validate } = useFormValidate(packageFormData, [
    {
      key: "name",
      title: "Package Name"
    },
    {
      key: "amount",
      title: "Package Amount"
    }
  ]);

  const { data: serviceList, loading: serviceUnitsLoading } = useServiceUnits({
    displayLoader: true,
    variables: {
      first: 50,
      ...(storeId ? { clientsIds: [storeId] } : {}),
      filter: {
        serviceType: [ServiceTypeFilterEnum.PRIMARY]
      },
      sortBy: {
        field: ServiceOrderField.ORDER,
        direction: OrderDirection.ASC
      }
    }
  });

  const [createPackage, { loading: createPackageLoading }] = usePackageCreate({
    onCompleted: data => {
      const errors = !!data?.packageCreate?.packageErrors?.length;
      if (errors) {
        notify({
          status: "error",
          text: data?.packageCreate?.packageErrors[0].message
        });
      } else {
        notify({
          status: "success",
          text: "Package created successfully"
        });
        history.push("/packages/view-packages");
      }
    },
    onError: error => {
      console.error("Failed to create package", error);
      notify({
        status: "error",
        text: "Failed to create package"
      });
    }
  });

  const serviceListOptions = useMemo(() => {
    return [
      {
        key: "All Servies",
        value: "All Services"
      },
      ...(serviceList?.serviceUnits?.edges?.map(({ node }) => ({
        key: node?.name,
        value: node?.id,
        children:
          node?.subServices?.edges?.map(({ node: subNode }) => ({
            key: subNode?.name,
            value: subNode?.id,
            isSubService: true // Add this flag
          })) || []
      })) || [])
    ];
  }, [serviceList]);

  const handleAddVoucherClick = () => {
    setAddVoucherFields(prev => !prev);
  };

  const handleVoucherCardClick = (index: number) => {
    setSelectedVoucherIndex(index);
  };

  const variableDiscountCheck: boolean =
    packageFormData?.packageType === "VARIABLE_DISCOUNT";
  const garmentCountCheck: boolean = packageFormData?.packageType === "COUNT";

  const handleSharedVoucherRuleChange = (
    field: "noOfMonths" | "voucherPerMonth",
    value: number
  ) => {
    if (field === "noOfMonths") setSharedNoOfMonths(value);
    if (field === "voucherPerMonth") setSharedVoucherPerMonth(value);

    setPackageFormData(prev => {
      const existingRules = prev.voucherRuleInputs ?? []; // handle if key not present
      const currentNoOfMonths =
        field === "noOfMonths" ? value : sharedNoOfMonths;
      const currentVoucherPerMonth =
        field === "voucherPerMonth" ? value : sharedVoucherPerMonth;

      if (currentNoOfMonths === 0 && currentVoucherPerMonth === 0) {
        const { voucherRuleInputs, ...rest } = prev;
        return rest;
      }

      const updatedRule = {
        name: "",
        slug: "",
        noOfMonths: currentNoOfMonths,
        voucherPerMonth: currentVoucherPerMonth,
        condition: "{}",
        action: "{}"
      };

      let updatedVoucherRules: typeof existingRules;

      if (existingRules.length > 0) {
        // update the first rule only (or all if you need all to match)
        updatedVoucherRules = existingRules.map(rule => ({
          ...rule,
          ...updatedRule
        }));
      } else {
        // add a new rule if it doesn’t exist
        updatedVoucherRules = [updatedRule];
      }

      return {
        ...prev,
        voucherRuleInputs: updatedVoucherRules
      };
    });
  };

  const handleVoucherRuleChange = (
    index: number,
    field: string,
    value: string | number
  ) => {
    setPackageFormData(prev => {
      const updatedVoucherRules = [...prev.voucherRuleInputs];

      if (!updatedVoucherRules[index]) {
        updatedVoucherRules[index] = {
          noOfMonths: sharedNoOfMonths,
          voucherPerMonth: sharedVoucherPerMonth,
          condition: "{}",
          action: "{}"
        };
      }

      let updatedRule = {
        ...updatedVoucherRules[index],
        [field]: value,
        noOfMonths: updatedVoucherRules[index].noOfMonths ?? sharedNoOfMonths,
        voucherPerMonth:
          updatedVoucherRules[index].voucherPerMonth ?? sharedVoucherPerMonth,
        condition: "{}",
        action: "{}"
      };

      if (field === "name" && typeof value === "string") {
        updatedRule.slug = value
          .trim()
          .toLowerCase()
          .replace(/\s+/g, "_");
      }

      updatedVoucherRules[index] = updatedRule;

      return {
        ...prev,
        voucherRuleInputs: updatedVoucherRules
      };
    });
  };

  const updateServiceField = (
    idx: number,
    field: string,
    value: string | number | string[]
  ) => {
    setPackageFormData(prev => {
      const updated = [...(prev.validServiceInputs || [])];

      if (!updated[idx]) {
        updated[idx] = {
          name: undefined,
          service: undefined,
          validGarmentCollections: []
        };
      }

      updated[idx] = { ...updated[idx], [field]: value };
      return { ...prev, validServiceInputs: updated };
    });
  };

  const saveButtonHandler = () => {
    const validationErrors = validate();
    if (Object?.keys(validationErrors)?.length === 0) {
      const cleanedData = {
        ...packageFormData,
        validServiceInputs: packageFormData.validServiceInputs
          .filter(serviceObj => {
            // Remove any service with name "All Service" or "All Services"
            return (
              serviceObj.name !== "All Service" &&
              serviceObj.name !== "All Services" &&
              serviceObj.service !== "All Services"
            );
          })
          .map(serviceObj => {
            return Object.fromEntries(
              Object.entries(serviceObj).filter(([key, value]) => {
                return value !== null && key !== "name";
              })
            );
          }),
        ...(unpaid ? { amount: 0 } : {}),
        description: packageFormData.description || "{}",
        validity:
          packageFormData.validity === "Unlimited"
            ? null
            : packageFormData.validity === "custom"
            ? customPackageValidity
            : packageFormData.validity
      };
      const cleanedObj = Object.entries(cleanedData).reduce(
        (acc, [key, value]) => {
          if (value !== null) acc[key] = value;
          return acc;
        },
        {}
      );
      createPackage({
        variables: {
          input: cleanedObj
        }
      });
    }
  };

  console.info("PackageForm", packageFormData);

  return (
    <form>
      <Stack spacing={2}>
        {/* Package Name, Package Amount, UnPaid */}
        <Box>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Box>
                <Typography
                  style={{
                    color: "black",
                    fontSize: "16px",
                    fontWeight: 400,
                    marginBottom: "5px"
                  }}
                >
                  Package Name{" "}
                  <Box component="span" sx={{ color: "error.main" }}>
                    *
                  </Box>
                </Typography>
                <InputTextMui
                  placeholder="Enter Package Name"
                  variant="outlined"
                  fullWidth
                  value={packageFormData?.name}
                  onChange={(e: any) => {
                    errors.name = "";
                    setPackageFormData(prevData => ({
                      ...prevData,
                      name: e.target.value
                    }));
                  }}
                />
              </Box>
              {errors.name ? (
                <Typography color="error">{errors?.name}</Typography>
              ) : (
                <></>
              )}
            </Grid>
            <Grid item xs={12} sm={6}>
              <Box>
                <Typography
                  style={{
                    color: "black",
                    fontSize: "16px",
                    fontWeight: 400,
                    marginBottom: "5px"
                  }}
                >
                  Package Amount (in Rupees){" "}
                  <Box component="span" sx={{ color: "error.main" }}>
                    *
                  </Box>
                </Typography>
                <InputTextMui
                  placeholder="Enter Amount"
                  variant="outlined"
                  fullWidth
                  disabled={unpaid}
                  value={unpaid ? 0 : packageFormData?.amount}
                  onChange={(e: any) => {
                    errors.amount = "";
                    const newValue = e.target.value.replace(/\D/g, "");
                    setPackageFormData(prevData => ({
                      ...prevData,
                      amount: newValue === "" ? null : Number(newValue)
                    }));
                  }}
                  sx={{
                    backgroundColor: unpaid ? "#f6f6f6" : "inherit"
                  }}
                />
              </Box>
              {errors.amount ? (
                <Typography color="error">{errors?.amount}</Typography>
              ) : (
                <></>
              )}
              <FormControlLabel
                control={
                  <Checkbox
                    sx={{
                      color: theme.palette.primary.main,
                      "&.Mui-checked": {
                        color: theme.palette.primary.main
                      }
                    }}
                    checked={unpaid}
                    onChange={(e: any) => {
                      setUnpaid(prev => !prev);
                    }}
                  />
                }
                label="Unpaid"
              />
            </Grid>
          </Grid>
        </Box>

        {/* Package Type*/}
        <Box>
          <Typography
            style={{
              color: "black",
              fontSize: "16px",
              fontWeight: 400,
              marginBottom: "5px"
            }}
          >
            Package Type{" "}
            <Box component="span" sx={{ color: "error.main" }}>
              *
            </Box>
          </Typography>
          <CustomSelectNew
            isRadio
            fullWidth
            options={packageTypeOptions}
            handleChange={e => {
              setPackageFormData(prev => ({
                ...prev,
                packageType: e.target.value
              }));
            }}
            value={packageFormData.packageType || "FIX_DISCOUNT"}
          />
        </Box>

        {/* Discount %, Amount Credit in Customer Wallet */}
        <Box>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Box>
                <Typography
                  style={{
                    color: "black",
                    fontSize: "16px",
                    fontWeight: 400,
                    marginBottom: "5px"
                  }}
                >
                  Discount percent (in % )
                </Typography>
                <InputTextMui
                  placeholder="Enter Discount Percent"
                  variant="outlined"
                  fullWidth
                  onChange={e => {
                    const newValue = e.target.value.replace(/\D/g, "");
                    setPackageFormData(prevData => ({
                      ...prevData,
                      discountPercent: newValue === "" ? null : Number(newValue)
                    }));
                  }}
                  value={packageFormData.discountPercent}
                  disabled={variableDiscountCheck || garmentCountCheck}
                  sx={{
                    backgroundColor:
                      variableDiscountCheck || garmentCountCheck
                        ? "#f6f6f6"
                        : "inherit"
                  }}
                />
              </Box>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Box>
                <Typography
                  style={{
                    color: "black",
                    fontSize: "16px",
                    fontWeight: 400,
                    marginBottom: "5px"
                  }}
                >
                  Amount Credited In Customer Wallet (in Rupees)
                </Typography>
                <InputTextMui
                  placeholder="Enter Amount"
                  variant="outlined"
                  fullWidth
                  value={packageFormData?.walletBalance}
                  onChange={(e: any) => {
                    const newValue = e.target.value.replace(/\D/g, "");
                    setPackageFormData(prevData => ({
                      ...prevData,
                      walletBalance: newValue === "" ? null : Number(newValue)
                    }));
                  }}
                  sx={{
                    backgroundColor: garmentCountCheck ? "#f6f6f6" : "inherit"
                  }}
                  disabled={garmentCountCheck}
                />
              </Box>
            </Grid>
          </Grid>
        </Box>

        {/* Package Validity */}
        <Box>
          <Typography
            style={{
              color: "black",
              fontWeight: 400,
              fontSize: "16px",
              marginBottom: "5px"
            }}
          >
            Package Validity{" "}
            <Box component="span" sx={{ color: "error.main" }}>
              *
            </Box>
          </Typography>
          <CustomSelectNew
            isRadio
            fullWidth
            options={packageValidityOptions}
            handleChange={e => {
              setPackageFormData(prev => ({
                ...prev,
                validity: e.target.value
              }));
            }}
            value={packageFormData.validity || "Unlimited"}
          />
          {packageFormData.validity === "custom" ? (
            <InputTextMui
              sx={{
                marginTop: 1
              }}
              placeholder="Enter no of Days"
              variant="outlined"
              fullWidth
              value={customPackageValidity}
              onChange={(e: any) => {
                const newValue = e.target.value.replace(/\D/g, "");
                setCustomPackageValidity(newValue);
              }}
            />
          ) : (
            <></>
          )}
        </Box>

        {/* Popular Package, Active */}
        <Box>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <FormControlLabel
                control={
                  <Checkbox
                    sx={{
                      color: theme.palette.primary.main,
                      "&.Mui-checked": {
                        color: theme.palette.primary.main
                      }
                    }}
                    checked={packageFormData.isPopular}
                    onChange={(e: any) => {
                      setPackageFormData(prevData => ({
                        ...prevData,
                        isPopular: e.target.checked
                      }));
                    }}
                  />
                }
                label="Popular Package"
              />
            </Grid>
            <Grid item xs={6}>
              <FormControlLabel
                control={
                  <Checkbox
                    sx={{
                      color: theme.palette.primary.main,
                      "&.Mui-checked": {
                        color: theme.palette.primary.main
                      }
                    }}
                    checked={packageFormData.isActive}
                    onChange={(e: any) => {
                      setPackageFormData(prevData => ({
                        ...prevData,
                        isActive: e.target.checked
                      }));
                    }}
                  />
                }
                label="Active"
              />
            </Grid>
          </Grid>
        </Box>

        {/* Select Service */}
        <Box>
          <Typography
            style={{
              color: "black",
              fontSize: "16px",
              fontWeight: 400,
              marginBottom: "5px"
            }}
          >
            Select Service
          </Typography>
          <CustomSelectNew
            fullWidth
            isCheckbox
            multiSelect
            options={serviceListOptions}
            handleChange={e => {
              const selectedServices = e.target.value;
              const findServiceRecursively = (options, serviceVal) => {
                for (const opt of options) {
                  if (opt.value === serviceVal) {
                    return opt;
                  }
                  if (opt.children && opt.children.length > 0) {
                    const found = findServiceRecursively(
                      opt.children,
                      serviceVal
                    );
                    if (found) return found;
                  }
                }
                return null;
              };

              const getAllServiceIds = () => {
                const ids = [];
                serviceListOptions.forEach(opt => {
                  if (opt.value !== "All Services") {
                    ids.push(opt.value);
                    if (opt.children && opt.children.length > 0) {
                      opt.children.forEach(child => {
                        ids.push(child.value);
                      });
                    }
                  }
                });
                return ids;
              };

              const allServicesSelected = selectedServices.includes(
                "All Services"
              );
              const previouslySelectedAllServices = packageFormData?.validServiceInputs
                ?.map(s => s.service)
                .includes("All Services");

              let finalSelectedServices = selectedServices;

              if (allServicesSelected && !previouslySelectedAllServices) {
                finalSelectedServices = ["All Services", ...getAllServiceIds()];
              } else if (
                !allServicesSelected &&
                previouslySelectedAllServices
              ) {
                finalSelectedServices = [];
              } else if (
                allServicesSelected &&
                selectedServices.length <
                  packageFormData?.validServiceInputs?.length
              ) {
                finalSelectedServices = selectedServices.filter(
                  s => s !== "All Services"
                );
              } else if (!allServicesSelected) {
                const allIds = getAllServiceIds();
                const allManuallySelected = allIds.every(id =>
                  selectedServices.includes(id)
                );
                if (
                  allManuallySelected &&
                  selectedServices.length === allIds.length
                ) {
                  finalSelectedServices = ["All Services", ...selectedServices];
                }
              }

              setPackageFormData(prev => {
                const newValidServiceInput = finalSelectedServices.map(
                  serviceVal => {
                    const matchedService = findServiceRecursively(
                      serviceListOptions,
                      serviceVal
                    );
                    const existing = prev.validServiceInputs.find(
                      s => s.service === serviceVal
                    );

                    return (
                      existing || {
                        service: serviceVal,
                        name: matchedService?.key || "",
                        validGarmentCollections: [],
                        discountPercent: null as number | null,
                        count: null as number | null,
                        minOrderValue: null as number | null
                      }
                    );
                  }
                );

                return {
                  ...prev,
                  validServiceInputs: newValidServiceInput
                };
              });
            }}
            value={
              packageFormData?.validServiceInputs?.map(s => s?.service) || []
            }
            renderValue={selected => (
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                {selected.map(val => {
                  const findServiceRecursively = options => {
                    for (const opt of options) {
                      if (opt.value === val) {
                        return opt;
                      }
                      if (opt.children && opt.children.length > 0) {
                        const found = findServiceRecursively(opt.children);
                        if (found) return found;
                      }
                    }
                    return null;
                  };

                  const match = findServiceRecursively(serviceListOptions);

                  return (
                    <Chip
                      key={val}
                      label={match?.key || val}
                      sx={{
                        borderRadius: "12px",
                        background: "#fff",
                        border: "1px solid rgba(220, 223, 228, 1)",
                        fontSize: "14px",
                        fontWeight: 500,
                        pointerEvents: "auto",
                        color: "#000",
                        "& .MuiChip-deleteIcon": {
                          color: "#212636",
                          WebkitTapHighlightColor: "transparent"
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

                        setPackageFormData(prev => {
                          // If deleting "All Services", clear everything
                          if (val === "All Services") {
                            return {
                              ...prev,
                              validServiceInputs: []
                            };
                          }

                          const newValidServiceInputs = prev.validServiceInputs.filter(
                            input => input.service !== val
                          );

                          const filteredInputs = newValidServiceInputs.filter(
                            input => input.service !== "All Services"
                          );

                          return {
                            ...prev,
                            validServiceInputs: filteredInputs
                          };
                        });
                      }}
                    />
                  );
                })}
              </Box>
            )}
          />
        </Box>

        {/* Services with discount, unit, Min Order Value, Garment Type */}
        {(variableDiscountCheck || garmentCountCheck) &&
          packageFormData?.validServiceInputs?.length > 0 && (
            <Box sx={{ borderRadius: 2, backgroundColor: "#f6f6f6", p: 2 }}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: "5px"
                }}
              >
                <Typography
                  sx={{ color: "black", fontSize: "16px", fontWeight: 400 }}
                >
                  Service
                </Typography>
                <Typography
                  sx={{ color: "black", fontSize: "14px", fontWeight: 400 }}
                >
                  Package Activated on all sub-service message
                </Typography>
              </Box>

              {packageFormData.validServiceInputs.map((service, idx) => (
                <Paper
                  key={service.id ?? service.service ?? service.name ?? idx}
                  variant="outlined"
                  sx={{ p: 2, mb: 2, borderRadius: 2 }}
                >
                  <Grid container alignItems="center" spacing={2}>
                    {/* Service Name */}
                    <Grid item xs={12} md={2}>
                      <Typography
                        sx={{ fontWeight: 500, whiteSpace: "nowrap" }}
                      >
                        {service.name ??
                          service.service ??
                          `Service ${idx + 1}`}
                      </Typography>
                    </Grid>

                    {/* Discount (only if variableDiscountCheck) */}
                    {variableDiscountCheck && (
                      <Grid item xs={6} md={2}>
                        <Typography variant="body2" sx={{ mb: 0.5 }}>
                          Discount
                        </Typography>
                        <InputTextMui
                          placeholder="---"
                          variant="outlined"
                          fullWidth
                          value={service.discountPercent ?? ""}
                          onChange={(e: any) => {
                            const newValue = e.target.value;
                            updateServiceField(
                              idx,
                              "discountPercent",
                              Number(newValue)
                            );
                          }}
                          icon="%"
                        />
                      </Grid>
                    )}

                    {/* Count (only if garmentCountCheck) */}
                    {garmentCountCheck && (
                      <Grid item xs={6} md={2}>
                        <Typography variant="body2" sx={{ mb: 0.5 }}>
                          Unit
                        </Typography>
                        <InputTextMui
                          placeholder="---"
                          variant="outlined"
                          fullWidth
                          value={service.count ?? ""}
                          onChange={(e: any) =>
                            updateServiceField(idx, "count", e.target.value)
                          }
                        />
                      </Grid>
                    )}

                    {/* Min Order Value (always visible) */}
                    <Grid item xs={6} md={2}>
                      <Typography variant="body2" sx={{ mb: 0.5 }}>
                        Min Order Value
                      </Typography>
                      <InputTextMui
                        placeholder="---"
                        variant="outlined"
                        fullWidth
                        value={service.minOrderValue ?? ""}
                        onChange={(e: any) => {
                          const newValue = e.target.value;
                          updateServiceField(
                            idx,
                            "minOrderValue",
                            Number(newValue)
                          );
                        }}
                        icon="%"
                      />
                    </Grid>

                    {/* Garment Type */}
                    <Grid item xs={6} md={4}>
                      <Typography variant="body2" sx={{ mb: 0.5 }}>
                        Garment Type
                      </Typography>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: 14,
                          border: "1px solid #E0E0E0",
                          borderRadius: "12px",
                          px: 1.5,
                          py: 1
                        }}
                      >
                        <Button
                          disableRipple
                          sx={{
                            textTransform: "none",
                            borderRadius: "12px",
                            backgroundColor: "#FFF8F0",
                            fontSize: 14,
                            color: "black",
                            fontWeight: 400,
                            px: 2,
                            boxShadow: "none",
                            "&:hover": {
                              backgroundColor: "#FFF8F0",
                              boxShadow: "none"
                            }
                          }}
                        >
                          {service.validGarmentCollections?.length > 0
                            ? `${service.validGarmentCollections.length} Selected`
                            : "All Garments"}
                        </Button>

                        <Typography
                          sx={{
                            color: "#E26A2C",
                            fontWeight: 600,
                            fontSize: 14,
                            cursor: "pointer",
                            "&:hover": { textDecoration: "underline" }
                          }}
                          onClick={() => {
                            // open garment selector modal here
                            setEditServiceId(service?.service);
                            setGarmentModalVisibility(true);
                          }}
                        >
                          EDIT
                        </Typography>
                      </Box>
                    </Grid>

                    {/* Delete */}
                    <Grid
                      item
                      xs={6}
                      md={2}
                      display="flex"
                      justifyContent="flex-end"
                      alignItems="center"
                      gap={1}
                    >
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() =>
                          setPackageFormData(prev => ({
                            ...prev,
                            validServiceInputs: prev.validServiceInputs.filter(
                              (_: any, i: number) => i !== idx
                            )
                          }))
                        }
                      >
                        <X />
                      </IconButton>
                    </Grid>
                  </Grid>
                </Paper>
              ))}
            </Box>
          )}

        {/* Description */}
        <Box>
          <Typography
            sx={{
              color: "black",
              fontSize: "16px",
              fontWeight: 400,
              mb: "5px"
            }}
          >
            Description
          </Typography>

          <Box
            sx={{
              px: 3,
              py: 2,
              borderRadius: 2,
              backgroundColor: "#f6f6f6",
              border: `1px solid ${theme.palette.divider}`,
              width: "100%",
              maxWidth: "100%"
            }}
          >
            <Stack spacing={1}>
              {Object.entries(packageFormData).map(([key, value]) => {
                // Skip empty values
                if (
                  value === "" ||
                  value === null ||
                  (Array.isArray(value) && value.length === 0)
                ) {
                  return null;
                }

                // Format label (camelCase -> Normal Case)
                const label = key
                  .replace(/([A-Z])/g, " $1")
                  .replace(/^./, str => str.toUpperCase());

                // Format value for special cases
                let displayValue: string | JSX.Element = "";
                if (typeof value === "boolean") {
                  displayValue = value ? "Yes" : "No";
                } else if (Array.isArray(value)) {
                  displayValue =
                    value.length > 0 ? (
                      <Stack spacing={0.5}>
                        {value.map((v, i) => (
                          <Typography
                            key={i}
                            variant="body2"
                            sx={{ fontWeight: 400, ml: 1 }}
                          >
                            • {JSON.stringify(v)}
                          </Typography>
                        ))}
                      </Stack>
                    ) : (
                      "-"
                    );
                } else {
                  displayValue = String(value);
                }

                return (
                  <Typography
                    key={key}
                    variant="body2"
                    sx={{
                      fontWeight: 500,
                      wordBreak: "break-word",
                      display: "flex",
                      flexWrap: "wrap"
                    }}
                  >
                    <Box component="span" sx={{ fontWeight: 600, mr: 0.5 }}>
                      {label}:
                    </Box>
                    <Box component="span" sx={{ fontWeight: 400 }}>
                      {displayValue}
                    </Box>
                  </Typography>
                );
              })}
            </Stack>
          </Box>
        </Box>

        {/* No of month, Voucher per month */}
        {addVoucherFields && (
          <Box>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <Box>
                  <Typography
                    style={{
                      color: "black",
                      fontSize: "16px",
                      fontWeight: 400,
                      marginBottom: "5px"
                    }}
                  >
                    No of Month{" "}
                    <Box component="span" sx={{ color: "error.main" }}>
                      *
                    </Box>
                  </Typography>
                  <InputTextMui
                    placeholder="Enter No of Month"
                    variant="outlined"
                    fullWidth
                    value={
                      packageFormData?.voucherRuleInputs?.[0]?.noOfMonths || ""
                    }
                    onChange={e => {
                      const newValue = e.target.value;
                      handleSharedVoucherRuleChange(
                        "noOfMonths",
                        Number(newValue)
                      );
                    }}
                  />
                </Box>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Box>
                  <Typography
                    style={{
                      color: "black",
                      fontSize: "16px",
                      fontWeight: 400,
                      marginBottom: "5px"
                    }}
                  >
                    Voucher per month{" "}
                    <Box component="span" sx={{ color: "error.main" }}>
                      *
                    </Box>
                  </Typography>
                  <InputTextMui
                    placeholder="Enter Voucher per month"
                    variant="outlined"
                    fullWidth
                    value={
                      packageFormData?.voucherRuleInputs?.[0]
                        ?.voucherPerMonth || ""
                    }
                    onChange={e => {
                      const newValue = e.target.value;
                      handleSharedVoucherRuleChange(
                        "voucherPerMonth",
                        Number(newValue)
                      );
                    }}
                  />
                </Box>
              </Grid>
            </Grid>
          </Box>
        )}

        {packageFormData?.voucherRuleInputs?.length > 0 && addVoucherFields && (
          <Box>
            <Grid container spacing={2}>
              {/* Left side: voucher cards */}
              <Grid item xs={12} md={4}>
                <Box display="flex" flexDirection="column" gap={2}>
                  {Array.from({
                    length:
                      packageFormData?.voucherRuleInputs?.[0]
                        ?.voucherPerMonth || 0
                  })?.map((_, index) => (
                    <Paper
                      key={index}
                      elevation={0}
                      sx={{
                        backgroundColor:
                          selectedVoucherIndex === index
                            ? "#FFF6F1"
                            : "#FFFFFF",
                        border: `1.5px solid ${
                          selectedVoucherIndex === index ? "#E26A2C" : "#D6D6D6"
                        }`,
                        borderRadius: "12px",
                        cursor: "pointer",
                        padding: "12px 16px",
                        transition: "0.3s"
                      }}
                      onClick={() => handleVoucherCardClick(index)}
                    >
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <Globe size={22} />
                        <Typography
                          variant="subtitle1"
                          fontWeight={600}
                          color="#000"
                        >
                          Voucher Rule {index + 1}
                        </Typography>
                      </Stack>
                      <Box
                        mt={1}
                        sx={{
                          border: "1px solid #E26A2C",
                          borderRadius: "8px",
                          px: 1.5, // horizontal padding
                          py: 0.5, // vertical padding
                          display: "inline-block" // fit to text width}}>
                        }}
                      >
                        <Typography
                          variant="body2"
                          fontWeight={400}
                          color="#E26A2C"
                        >
                          {packageFormData?.voucherRuleInputs?.[index]?.name ||
                            `Rule ${index + 1}`}
                        </Typography>
                      </Box>
                    </Paper>
                  ))}
                </Box>
              </Grid>

              {/* Right side: shared form panel */}
              <Grid item xs={12} md={8}>
                {selectedVoucherIndex !== null ? (
                  <Stack
                    spacing={2}
                    sx={{
                      border: "1.5px solid #E26A2C",
                      borderRadius: "16px",
                      backgroundColor: "#F9F9F9",
                      padding: "20px"
                    }}
                  >
                    <Box>
                      <Typography
                        style={{
                          color: "black",
                          fontSize: "16px",
                          fontWeight: 400,
                          marginBottom: "5px"
                        }}
                      >
                        Voucher Name
                      </Typography>
                      <InputTextMui
                        placeholder="---"
                        variant="outlined"
                        fullWidth
                        value={
                          packageFormData?.voucherRuleInputs?.[
                            selectedVoucherIndex
                          ]?.name || ""
                        }
                        onChange={(e: any) =>
                          handleVoucherRuleChange(
                            selectedVoucherIndex,
                            "name",
                            e.target.value
                          )
                        }
                      />
                    </Box>

                    <Box>
                      <Typography
                        style={{
                          color: "black",
                          fontSize: "16px",
                          fontWeight: 400,
                          marginBottom: "5px"
                        }}
                      >
                        Voucher Type
                      </Typography>

                      <CustomSelectNew
                        fullWidth
                        isRadio
                        inputLabel="Select Voucher Type"
                        options={voucherTypeOptions}
                        value={
                          packageFormData?.voucherRuleInputs?.[
                            selectedVoucherIndex
                          ]?.name || ""
                        }
                        onChange={(e: any) =>
                          handleVoucherRuleChange(
                            selectedVoucherIndex,
                            "name",
                            e.target.value
                          )
                        }
                      />
                    </Box>

                    {false ? (
                      <Box>
                        <Grid container spacing={2}>
                          <Grid item xs={12} sm={6}>
                            <Box>
                              <Typography
                                style={{
                                  color: "black",
                                  fontSize: "16px",
                                  fontWeight: 400,
                                  marginBottom: "5px"
                                }}
                              >
                                Min Order Value
                              </Typography>
                              <InputTextMui
                                placeholder="---"
                                variant="outlined"
                                fullWidth
                                value={packageFormData?.packageName}
                                onChange={(e: any) => {
                                  setPackageFormData(prevData => ({
                                    ...prevData,
                                    packageName: e.target.value
                                  }));
                                }}
                              />
                            </Box>
                          </Grid>
                          <Grid item xs={12} sm={6}>
                            <Box>
                              <Typography
                                style={{
                                  color: "black",
                                  fontSize: "16px",
                                  fontWeight: 400,
                                  marginBottom: "5px"
                                }}
                              >
                                Amount Credited In Wallet *
                              </Typography>
                              <InputTextMui
                                placeholder="---"
                                variant="outlined"
                                fullWidth
                                value={packageFormData?.packageAmount}
                                onChange={(e: any) => {
                                  setPackageFormData(prevData => ({
                                    ...prevData,
                                    packageAmount: e.target.value
                                  }));
                                }}
                              />
                            </Box>
                          </Grid>
                        </Grid>
                      </Box>
                    ) : (
                      <Stack spacing={2}>
                        <Box>
                          <Typography
                            style={{
                              color: "black",
                              fontSize: "16px",
                              fontWeight: 400,
                              marginBottom: "5px"
                            }}
                          >
                            Select Service (Any 1)
                          </Typography>
                          <CustomSelectNew
                            fullWidth
                            isCheckbox
                            options={packageTypeOptions}
                            value={[]}
                          />
                        </Box>

                        <Box
                          sx={{
                            border: "1px solid #ddd",
                            borderRadius: "12px",
                            p: 2,
                            display: "flex",
                            flexDirection: {
                              xs: "column", // Mobile stacked
                              md: "row" // Desktop inline
                            },
                            alignItems: {
                              xs: "flex-start",
                              md: "center"
                            },
                            gap: { xs: 2, md: 3 },
                            position: "relative"
                          }}
                        >
                          {/* Cleaning + X */}
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              flex: { md: "0 0 auto" },
                              width: { xs: "100%", md: "auto" }
                            }}
                          >
                            <Typography sx={{ fontSize: 16, fontWeight: 400 }}>
                              Cleaning
                            </Typography>

                            <IconButton
                              sx={{ display: { xs: "block", md: "none" } }}
                            >
                              <X />
                            </IconButton>
                          </Box>

                          {/* Unit */}
                          <Box sx={{ width: { xs: "100%", md: "150px" } }}>
                            <Typography
                              sx={{
                                color: "black",
                                fontSize: 16,
                                fontWeight: 400
                              }}
                            >
                              Unit
                            </Typography>
                            <InputTextMui
                              placeholder="---"
                              variant="outlined"
                              fullWidth
                              value={packageFormData?.numberOfMonth}
                              onChange={(e: any) => {
                                setPackageFormData(prev => ({
                                  ...prev,
                                  numberOfMonth: e.target.value
                                }));
                              }}
                            />
                          </Box>

                          {/* Min Order Value */}
                          <Box sx={{ width: { xs: "100%", md: "200px" } }}>
                            <Typography
                              sx={{
                                color: "black",
                                fontSize: 16,
                                fontWeight: 400
                              }}
                            >
                              Min Order Value
                            </Typography>
                            <InputTextMui
                              placeholder="---"
                              variant="outlined"
                              fullWidth
                              value={packageFormData?.numberOfMonth}
                              onChange={(e: any) => {
                                setPackageFormData(prev => ({
                                  ...prev,
                                  numberOfMonth: e.target.value
                                }));
                              }}
                            />
                          </Box>

                          {/* Garment Type */}
                          <Box sx={{ width: { xs: "100%", md: "auto" } }}>
                            <Typography
                              sx={{
                                color: "black",
                                fontSize: 16,
                                fontWeight: 400
                              }}
                            >
                              Garment Type
                            </Typography>

                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 14,
                                border: "1px solid #E0E0E0",
                                borderRadius: "12px",
                                padding: "8px 12px",
                                flexWrap: "nowrap"
                              }}
                            >
                              <Button
                                disableRipple
                                sx={{
                                  textTransform: "none",
                                  borderRadius: "12px",
                                  backgroundColor: "#FFF8F0",
                                  fontSize: 14,
                                  color: "black",
                                  fontWeight: 400,
                                  px: 2,
                                  boxShadow: "none",
                                  "&:hover": {
                                    backgroundColor: "#FFF8F0",
                                    boxShadow: "none"
                                  }
                                }}
                              >
                                All Garments
                              </Button>

                              <Typography
                                sx={{
                                  color: "#E26A2C",
                                  fontWeight: 600,
                                  fontSize: 14,
                                  cursor: "pointer",
                                  "&:hover": { textDecoration: "underline" }
                                }}
                              >
                                EDIT
                              </Typography>
                            </Box>
                          </Box>

                          <IconButton
                            sx={{ display: { xs: "none", md: "block" } }}
                          >
                            <X />
                          </IconButton>
                        </Box>
                      </Stack>
                    )}

                    <Box>
                      <FormControlLabel
                        control={
                          <Checkbox
                            sx={{
                              color: theme.palette.primary.main,
                              "&.Mui-checked": {
                                color: theme.palette.primary.main
                              }
                            }}
                          />
                        }
                        label="Apply Buy 1 Get 1"
                      />
                    </Box>
                  </Stack>
                ) : (
                  <></>
                )}
              </Grid>
            </Grid>
          </Box>
        )}

        {/* Action Buttons */}
        <Box>
          <Grid container alignItems="center" spacing={2}>
            {/* Add Voucher Button */}
            <Grid item xs={12} md="auto">
              <ButtonMui
                onClick={handleAddVoucherClick}
                buttonType="tertiary"
                startIcon={<Plus />}
                fullWidth
                sx={{
                  minWidth: { xs: "100%", md: "200px" },
                  borderColor: "#E26A2C",
                  color: "#E26A2C !important",
                  "&:hover": {
                    borderColor: "#E26A2C",
                    backgroundColor: "#FFF1E9"
                  }
                }}
              >
                Add Voucher
              </ButtonMui>
            </Grid>

            <Grid item xs={12} md>
              <Box
                display="flex"
                justifyContent={{ xs: "flex-start", md: "flex-end" }}
                flexWrap="wrap"
                gap={2}
              >
                <ButtonMui
                  onClick={() => {
                    const validationErrors = validate();
                    if (Object?.keys(validationErrors)?.length === 0) {
                      setCreatePackageConfirmationModalVisibility(true);
                    }
                  }}
                  buttonType="primary"
                  fullWidth={false}
                  sx={{
                    flex: { xs: "1 1 100%", sm: "0 0 auto" },
                    backgroundColor: "#E26A2C",
                    borderColor: "#E26A2C",
                    "&:hover": {
                      backgroundColor: "#cf5a1b",
                      borderColor: "#cf5a1b"
                    }
                  }}
                >
                  Save
                </ButtonMui>
                <ButtonMui
                  onClick={() => {
                    setSelectStoreModalVisibility(true);
                  }}
                  buttonType="primary"
                  fullWidth={false}
                  sx={{
                    flex: { xs: "1 1 100%", sm: "0 0 auto" },
                    backgroundColor: "#E26A2C",
                    borderColor: "#E26A2C",
                    "&:hover": {
                      backgroundColor: "#cf5a1b",
                      borderColor: "#cf5a1b"
                    },
                    whiteSpace: "nowrap"
                  }}
                >
                  Save & Add Store
                </ButtonMui>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Stack>

      <CreatePackageConfirmationModal
        handleClose={() => {
          setCreatePackageConfirmationModalVisibility(false);
        }}
        open={createPackageConfirmationModalVisibility}
        handleSaveAndAddStore={() => {
          setCreatePackageConfirmationModalVisibility(false);
          setSelectStoreModalVisibility(true);
        }}
        saveButtonHandler={saveButtonHandler}
        createPackageLoading={createPackageLoading}
        packageFormData={packageFormData}
        setPackageFormData={setPackageFormData}
      />
      <SelectStoreModal
        handleClose={() => {
          setSelectStoreModalVisibility(false);
        }}
        open={selectStoreModalVisibility}
        saveButtonHandler={saveButtonHandler}
        createPackageLoading={createPackageLoading}
        setPackageFormData={setPackageFormData}
      />
      <SelectGarmentModal
        setPackageFormData={setPackageFormData}
        open={garmentModalVisibility}
        handleClose={() => setGarmentModalVisibility(false)}
        editServiceId={editServiceId}
        serviceList={serviceList}
      />
    </form>
  );
};

export default PackageForm;
