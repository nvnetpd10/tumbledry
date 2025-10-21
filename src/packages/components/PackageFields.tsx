import { InputLabel, TextField, Typography } from "@mui/material";
import { Box, Grid } from "@mui/material";
import ButtonMui from "@saleor/components/ButtonMui";
import CustomDatePicker from "@saleor/components/CustomDatePicker/CustomDatePicker";
import CustomLoader from "@saleor/components/CustomLoader/CustomLoader";
import CustomSelect from "@saleor/components/CustomSelect/CustomSelect";
import InputTextMui from "@saleor/components/InputTextMui/InputTextMui";
import useFormValidate from "@saleor/hooks/useFormValidate";
import useNotifier from "@saleor/hooks/useNotifier";
import { PackageTypesEnum } from "@saleor/types/globalTypes";
import { PackagesPackageType } from "@saleor/types/globalTypes.ts";
import moment from "moment-timezone";
import React from "react";
import { useIntl } from "react-intl";
import { Popper } from "@mui/material";

import { formFieldsConfig, PACAKGE_DEFAULT_VALUE } from "../constants";
import { usePackageCreate, usePackageUpdate } from "../mutations";
import PackageGarmentSelect from "./PackageGarmentSelect";
import PackageServiceMultiSelect from "./PackageServiceMultiSelect";
import PackageServiceSelect from "./PackageServiceSelect";
import PackageSelectStore from "./PackageStoreSelect";
const PackageFields = ({
  packageType,
  formValues,
  setFormValues,
  packageId,
  navigate,
  selectedStores,
  setSelectedStores,
  selectedService,
  setSelectedService,
  selectedServices,
  setSelectedServices,
  selectedGarments,
  setSelectedGarments
}) => {
  const fields = formFieldsConfig[packageType] || formFieldsConfig.DEFAULT;
  // const validationFields = fields
  //   .map(field => ({
  //     key: field.key,
  //     title: field.label,
  //     validation: {
  //       type: field.type,
  //       required: field.required || false,
  //       regex: field.regex || null,
  //       message: field.validationMessage || null
  //     }
  //   }))
  //   .filter(Boolean);
  const validationFields = fields
    .flatMap(field => {
      if (
        field.inputType === "select" &&
        field.label === "Service" &&
        (packageType === PackageTypesEnum.SERVICE ||
          packageType === PackageTypesEnum.MULTI_SERVICE)
      ) {
        const keyArray = [
          {
            key: "validServices[].discountPercent",
            title: "Discount",
            validation: {
              type: "number",
              required: true
            }
          }
        ];

        keyArray.push({
          key: field.key,
          title: field.title ?? field.label,
          validation: {
            type: field.type,
            required: field.required || false,
            regex: field.regex || null,
            message: field.validationMessage || null
          }
        });

        return keyArray;
      }

      if (
        field.inputType === "multiSelect" &&
        field.label === "Services" &&
        (packageType === PackageTypesEnum.SERVICE ||
          packageType === PackageTypesEnum.MULTI_SERVICE)
      ) {
        const keyArray = [
          {
            key: "validServices[].discountPercent",
            title: "Discount",
            validation: {
              type: "number",
              required: true
            }
          }
        ];

        keyArray.push({
          key: field.key,
          title: field.title ?? field.label,
          validation: {
            type: field.type,
            required: field.required || false,
            regex: field.regex || null,
            message: field.validationMessage || null
          }
        });

        return keyArray;
      }

      return {
        key: field.key,
        title: field.title ?? field.label,
        validation: {
          type: field.type,
          required: field.required || false,
          regex: field.regex || null,
          message: field.validationMessage || null
        }
      };
    })
    .filter(Boolean);

  const intl = useIntl();
  const notify = useNotifier();
  const [packageCreate, { loading: packageCreateLoading }] = usePackageCreate({
    onCompleted: async (data: any) => {
      const errors = data?.packageCreate?.packageErrors;
      const id = data.packageCreate.package?.id;
      if (errors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: errors[0].message,
            id: "package_create_fail"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Package Created Successfully",
            description: "Package was successfully created",
            id: "package_create_success"
          })
        });
        if (id) {
          navigate(`/packages/view-package/${id}`);
        }
      }
    },
    onError: (err: any) => {
      console.error(err);
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Error Package Creation",
          description: err.message || "An unknown error occurred",
          id: "package_create_fail"
        })
      });
    }
  });

  const [packageUpdate, { loading: packageUpdateLoading }] = usePackageUpdate({
    onCompleted: async (data: any) => {
      const errors = data?.packageUpdate?.packageErrors;
      const id = data.packageUpdate.package?.id;
      if (errors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: errors[0].message,
            id: "package_update_fail"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Package Updated Successfully",
            description: "Package Updated Successfully",
            id: "package_update_success"
          })
        });
        navigate(`/packages/view-package/${id}`);
      }
    },
    onError: (err: any) => {
      console.error(err);
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Error Package Update",
          description: err.message || "An unknown error occurred",
          id: "package_update_fail"
        })
      });
    }
  });
  const { errors, validate } = useFormValidate(formValues, validationFields);

  const handleInputChange = (field, value) => {
    if (value) {
      setFormValues(prev => ({
        ...prev,
        [field]: value
      }));
    } else {
      setFormValues(prev => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
  };

  const handleSubmit = async () => {
    if (selectedStores?.length) {
      formValues.availableFor = selectedStores?.length
        ? selectedStores
            .map(({ value }) => value)
            .filter(value => value !== "" && value !== undefined)
        : [];
    }
    if (selectedService.length) {
      if (packageType === PackagesPackageType.SERVICE) {
        formValues.validServices = selectedService;
      }
      if (packageType === PackagesPackageType.DISCOUNT_AND_SERVICE) {
        formValues.freeService = selectedService[0].id;
      }
    }
    if (selectedGarments?.length) {
      formValues.validGarments = selectedGarments?.length
        ? selectedGarments.map(({ value }) => value)
        : [];
    }
    if (selectedServices.length) {
      formValues.validServices = selectedServices;
    }
    const validationErrors = validate();

    if (Object.keys(validationErrors).length === 0) {
      Object.keys(formValues).forEach(key => {
        if (typeof formValues[key] === "string") {
          formValues[key] = formValues[key].trim();
        }
      });
      if (packageId) {
        await packageUpdate({
          variables: {
            id: packageId,
            input: { ...formValues }
          }
        });
      } else {
        await packageCreate({
          variables: {
            input: { ...formValues }
          }
        });
      }
    }
  };

  React.useEffect(() => {
    setSelectedService([]);
    setSelectedGarments([]);
    setSelectedServices([]);
    setSelectedStores([PACAKGE_DEFAULT_VALUE]);
    Object.keys(errors).forEach(key => {
      errors[key] = null;
    });
  }, [packageType]);

  return (
    <>
      {fields.map((field, index) => {
        if (field.inputType === "input") {
          if (field.key === "validity") {
            return (
              <Box key={index}>
                <InputLabel sx={{ fontWeight: "bold" }}>
                  {field.label}
                  {field.required && (
                    <Typography sx={{ color: "red", display: "inline" }}>
                      *
                    </Typography>
                  )}
                </InputLabel>
                <CustomDatePicker
                  value={formValues.validity || null}
                  // label="Validity"
                  PopperProps={{
                    placement: "top-end"
                  }}
                  onChange={value => {
                    errors[field.key] = null;
                    if (value) {
                      setFormValues(prev => ({
                        ...prev,
                        validity:
                          value === null
                            ? null
                            : moment(value).format("YYYY-MM-DD")
                      }));
                    } else {
                      setFormValues(prev => {
                        const updated = { ...prev };
                        delete updated[field.key];
                        return updated;
                      });
                    }
                    setFormValues(prev => ({
                      ...prev
                    }));
                  }}
                  minDate={new Date()}
                  inputFormat="DD-MM-YYYY"
                  clearable
                />
                {errors[field.key] && (
                  <Typography color="error">{errors[field.key]}</Typography>
                )}
              </Box>
            );
          }
          return (
            <Box key={index}>
              <InputLabel sx={{ fontWeight: "bold" }}>
                {field.label}
                {field.required && (
                  <Typography sx={{ color: "red", display: "inline" }}>
                    *
                  </Typography>
                )}
              </InputLabel>
              <InputTextMui
                type={field.type}
                fullWidth
                multiline={field.multiline || false}
                rows={field.rows || 1}
                value={formValues[field.key] || ""}
                onChange={e => {
                  errors[field.key] = null;
                  handleInputChange(field.key, e.target.value);
                }}
                onBlur={e => {
                  const trimmedValue = e.target.value.trim();
                  handleInputChange(field.key, trimmedValue);
                }}
                onWheel={e => {
                  if (field.type === "number") {
                    e.target.blur();
                  }
                }}
                inputProps={{
                  ...(field.type === "number"
                    ? {
                        onKeyDown: e => e.key === "-" && e.preventDefault()
                      }
                    : {})
                }}
              />
              {errors[field.key] && (
                <Typography color="error">{errors[field.key]}</Typography>
              )}
            </Box>
          );
        }

        if (field.inputType === "select") {
          if (field.key === "availableFor") {
            return (
              <Box key={index}>
                <InputLabel sx={{ fontWeight: "bold" }}>
                  {field.label}
                  {field.required && (
                    <Typography sx={{ color: "red", display: "inline" }}>
                      *
                    </Typography>
                  )}
                </InputLabel>
                <PackageSelectStore
                  selectedStores={selectedStores}
                  setSelectedStores={setSelectedStores}
                  onErrorChange={() => {
                    errors[field.key] = null;
                  }}
                />
                {errors[field.key] && (
                  <Typography color="error">{errors[field.key]}</Typography>
                )}
              </Box>
            );
          }
          if (field.key === "validServices" || field.key === "freeService") {
            return (
              <Box key={index}>
                <InputLabel sx={{ fontWeight: "bold" }}>
                  {field.label}
                  <Typography sx={{ color: "red", display: "inline" }}>
                    *
                  </Typography>
                </InputLabel>
                <PackageServiceSelect
                  selectedService={selectedService}
                  setSelectedService={setSelectedService}
                  onErrorChange={() => {
                    errors[field.key] = null;
                  }}
                  packageType={packageType}
                  errorField={errors[field.key]}
                  errors={errors}
                />
              </Box>
            );
          }
          if (field.key === "validGarments") {
            return (
              <Box key={index}>
                <InputLabel sx={{ fontWeight: "bold" }}>
                  {field.label}
                  <Typography sx={{ color: "red", display: "inline" }}>
                    *
                  </Typography>
                </InputLabel>
                <PackageGarmentSelect
                  selectedGarments={selectedGarments}
                  setSelectedGarments={setSelectedGarments}
                  selectedService={selectedService}
                  onErrorChange={() => {
                    errors[field.key] = null;
                  }}
                />
                {errors[field.key] && (
                  <Typography color="error">{errors[field.key]}</Typography>
                )}
              </Box>
            );
          }
          return (
            <Box key={index}>
              <InputLabel sx={{ fontWeight: "bold" }}>
                {field.label}
                <Typography sx={{ color: "red", display: "inline" }}>
                  *
                </Typography>
              </InputLabel>
              <CustomSelect
                options={field.items}
                value={formValues[field.key] || ""}
                onChange={e => {
                  errors[field.key] = null;
                  handleInputChange(field.key, e.target.value);
                }}
              />
              {errors[field.key] && (
                <Typography color="error">{errors[field.key]}</Typography>
              )}
            </Box>
          );
        }

        if (field.inputType === "multiSelect") {
          return (
            <Box key={index}>
              <InputLabel sx={{ fontWeight: "bold" }}>
                {field.label}
                <Typography sx={{ color: "red", display: "inline" }}>
                  *
                </Typography>
              </InputLabel>
              <PackageServiceMultiSelect
                selectedServices={selectedServices}
                setSelectedServices={setSelectedServices}
                onErrorChange={() => {
                  errors[field.key] = null;
                }}
                errors={errors}
              />
              {errors[field.key] && (
                <Typography color="error">{errors[field.key]}</Typography>
              )}
            </Box>
          );
        }
      })}
      {packageType === PackagesPackageType.DEFAULT && (
        <>
          <InputLabel sx={{ fontWeight: "bold" }}>Popular Package</InputLabel>
          <Grid container gap={2}>
            <Grid item xs={6} sm={2}>
              <ButtonMui
                buttonType={formValues.isPopular ? "primary" : "secondary"}
                sx={{
                  fontSize: "16px",
                  textTransform: "capitalize",
                  width: "100%"
                }}
                onClick={() =>
                  setFormValues({ ...formValues, isPopular: true })
                }
              >
                Yes
              </ButtonMui>
            </Grid>
            <Grid item xs={6} sm={2}>
              <ButtonMui
                buttonType={!formValues.isPopular ? "primary" : "secondary"}
                sx={{
                  fontSize: "16px",
                  textTransform: "capitalize",
                  width: "100%"
                }}
                onClick={() =>
                  setFormValues({ ...formValues, isPopular: false })
                }
              >
                No
              </ButtonMui>
            </Grid>
          </Grid>
        </>
      )}

      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: { xs: "column", sm: "row" },
          gap: { xs: 2, sm: 3 },
          mt: 3
        }}
      >
        <ButtonMui
          className="button"
          onClick={handleSubmit}
          buttonType={
            packageCreateLoading || packageUpdateLoading
              ? "secondary"
              : "primary"
          }
          disabled={packageCreateLoading || packageUpdateLoading}
          sx={{
            minWidth: 150,
            height: 50,
            fontSize: "16px",
            textTransform: "capitalize"
          }}
        >
          {packageCreateLoading || packageUpdateLoading ? (
            <CustomLoader size={25} />
          ) : (
            "Save"
          )}
        </ButtonMui>
        <ButtonMui
          onClick={() => navigate("/packages")}
          buttonType="secondary"
          disabled={packageCreateLoading || packageUpdateLoading}
          sx={{
            minWidth: 150,
            height: 50,
            fontSize: "16px",
            textTransform: "capitalize"
          }}
        >
          Cancel
        </ButtonMui>
      </Box>
    </>
  );
};

export default PackageFields;
