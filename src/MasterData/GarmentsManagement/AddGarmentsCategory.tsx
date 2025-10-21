import { Chip, useMediaQuery, useTheme } from "@material-ui/core";
import { Box, Stack, Typography } from "@mui/material";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import CustomSelectNew from "@saleor/components/CustomSelect/CustomSelectNew";
import InputTextMui from "@saleor/components/InputTextMui/InputTextMui";
import MultiSelect from "@saleor/components/MultiSelect/MultiSelect";
import useFormValidate from "@saleor/hooks/useFormValidate";
import useNotifier from "@saleor/hooks/useNotifier";
import React, { FC, useMemo, useState } from "react";
import { useIntl } from "react-intl";
import { XCircle } from "@phosphor-icons/react";
import { useCreateGarmentCategory } from "./mutation";
import { useServiceList, useServiceUnits } from "./queries";
import useUser from "@saleor/hooks/useUser";
import {
  ServiceTypeFilterEnum,
  ServiceOrderField,
  OrderDirection
} from "@saleor/types/globalTypes";

interface garmentCategoryType {
  name: string;
  type?: string;
  services: string[];
}

interface AddGarmentsCategoryProps {
  close: () => void;
  type?: string;
  garmentCategoryListRefetch: () => void;
  onSuccess?: () => void;
}

const AddGarmentsCategory: FC<AddGarmentsCategoryProps> = ({
  close,
  garmentCategoryListRefetch,
  onSuccess
}) => {
  const [
    createGarmentCategory,
    { loading: createGarmentCategoryLoading }
  ] = useCreateGarmentCategory({
    onCompleted: (data: any) => {
      if (data?.garmentsErrors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: data.garmentsErrors[0]?.message,
            description: "garment_error",
            id: "garment_error"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Garment Category Added Successfully",
            description: "garment_success",
            id: "garment_success"
          })
        });
        garmentCategoryListRefetch();
        if (onSuccess) {
          onSuccess();
        } else {
          close();
        }
      }
    }
  });

  const services: string[] =
    serviceList?.serviceUnits?.edges?.map(item => ({
      key: item?.node?.name,
      value: item?.node?.id
    })) || [];

  const theme = useTheme();
  const notify = useNotifier();
  const intl = useIntl();
  const isMobile = useMediaQuery(theme.breakpoints.down("xs"));

  const [garmentCategoryFormData, setGarmentCategoryFormData] = useState<
    garmentCategoryType
  >({
    name: "",
    services: []
  });

  const { errors, validate } = useFormValidate(garmentCategoryFormData, [
    {
      key: "name",
      title: "Garment/Item Category"
    },
    { key: "services", title: "Service" }
  ]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();

    // Filter out "All Services" and get only the actual service IDs
    const serviceIds = garmentCategoryFormData.services
      .filter(service => service.value !== "All Services")
      .map(service => service.value);

    const tempForm = {
      ...garmentCategoryFormData,
      services: serviceIds
    };
    if (Object.keys(validationErrors).length === 0) {
      createGarmentCategory({
        variables: {
          garmentCategoryCreateInput: tempForm
        }
      });
    }
  };

  const {
    store: { id: storeId }
  } = useUser();

  const serviceListQueryObject = useServiceUnits({
    displayLoader: true,
    variables: {
      first: 50,
      ...(storeId ? { clientsIds: [storeId] } : {}), // You might need to get storeId from useUser hook
      filter: {
        serviceType: [ServiceTypeFilterEnum.PRIMARY]
      },
      sortBy: {
        field: ServiceOrderField.ORDER,
        direction: OrderDirection.ASC
      }
    }
  });

  const { data: serviceList } = serviceListQueryObject;

  const serviceListOptions = useMemo(() => {
    return [
      {
        key: "All Services",
        value: "All Services"
      },
      ...(serviceList?.serviceUnits?.edges?.map(({ node }) => ({
        key: node?.name,
        value: node?.id,
        children:
          node?.subServices?.edges?.map(({ node: subNode }) => ({
            key: subNode?.name,
            value: subNode?.id,
            isSubService: true
          })) || []
      })) || [])
    ];
  }, [serviceList]);

  return (
    <form onSubmit={handleSubmit}>
      <Typography
        variant="body1"
        sx={{
          fontWeight: 600,
          marginBottom: "0.6rem",
          textAlign: "center",
          justifyContent: "center",
          marginTop: "2.2rem",
          fontSize: "20px",
          color: "#000",
          fontFamily: "poppins"
        }}
      >
        Add Garment Category
      </Typography>
      <Box sx={{ padding: "0.5rem 0" }}>
        <Typography
          variant="body1"
          sx={{
            fontWeight: 600,
            marginBottom: "0.4rem",
            fontFamily: "poppins",
            color: "#323130",
            fontSize: "14px"
          }}
        >
          Garment/Item Category *
        </Typography>
        <InputTextMui
          placeholder={`Enter Garment Category ${isMobile ? "..." : "Name"}`}
          variant="outlined"
          fullWidth
          value={garmentCategoryFormData?.name}
          sx={{
            "& .css-axpw9m-MuiInputBase-root-MuiOutlinedInput-root": {
              borderRadius: "12px !important"
            },
            "& .MuiOutlinedInput-notchedOutline": {
              borderRadius: "12px !important"
            },
            "& .MuiInputBase-input::placeholder": {
              fontFamily: "Poppins !important",
              fontSize: "14px !important",
              color: "#6C757D !important",
              fontWeight: "400 !important",
              opacity: "1 !important"
            }
          }}
          onChange={event => {
            errors.name = null;
            setGarmentCategoryFormData(prevData => ({
              ...prevData,
              name: event.target.value
            }));
          }}
        />
        {errors?.name ? (
          <Typography color="error">{errors?.name}</Typography>
        ) : (
          <></>
        )}
      </Box>
      <Box sx={{ padding: "0.5rem 0" }}>
        <Typography
          variant="body1"
          sx={{
            fontSize: "14px",
            fontWeight: 600,
            marginBottom: "0.4rem",
            fontFamily: "poppins",
            color: "#323130"
          }}
        >
          Select Service (multi-select) *
        </Typography>

        <CustomSelectNew
          placeholder="Select Service"
          fullWidth
          isCheckbox
          multiSelect
          options={serviceListOptions}
          handleChange={(e: any) => {
            const selectedServices = e.target.value;

            const findServiceRecursively = (
              options: any[],
              serviceVal: string
            ) => {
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
              const ids: string[] = [];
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
            const previouslySelectedAllServices = garmentCategoryFormData?.services
              ?.map(s => s.value)
              .includes("All Services");

            let finalSelectedServices = selectedServices;

            if (allServicesSelected && !previouslySelectedAllServices) {
              finalSelectedServices = ["All Services", ...getAllServiceIds()];
            } else if (!allServicesSelected && previouslySelectedAllServices) {
              finalSelectedServices = [];
            } else if (
              allServicesSelected &&
              selectedServices.length <
                garmentCategoryFormData?.services?.length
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

            setGarmentCategoryFormData(prev => {
              const newServices = finalSelectedServices.map(serviceVal => {
                const matchedService = findServiceRecursively(
                  serviceListOptions,
                  serviceVal
                );
                const existing = prev.services.find(
                  s => s.value === serviceVal
                );

                return (
                  existing || {
                    value: serviceVal,
                    key: matchedService?.key || ""
                  }
                );
              });

              return {
                ...prev,
                services: newServices
              };
            });
          }}
          value={garmentCategoryFormData?.services?.map(s => s?.value) || []}
          renderValue={(selected: any) => {
            if (
              !selected ||
              !Array.isArray(selected) ||
              selected.length === 0
            ) {
              return (
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                  <Typography
                    sx={{
                      color: "#6C757D",
                      fontFamily: "poppins",
                      fontSize: "14px"
                    }}
                  >
                    Select Service
                  </Typography>
                </Box>
              );
            }
            return (
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                {selected.map((val: string) => {
                  const findServiceRecursively = (options: any[]) => {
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
                        background: "#fff !important",
                        border: "1px solid #000 !important",
                        fontSize: "14px",
                        fontWeight: 500,
                        pointerEvents: "auto",
                        color: "#000",
                        "& .MuiChip-deleteIcon": {
                          color: "#000",
                          WebkitTapHighlightColor: "transparent"
                        }
                      }}
                      deleteIcon={
                        <XCircle
                          size={20}
                          color="#000"
                          onMouseDown={e => {
                            e.preventDefault();
                            e.stopPropagation();
                          }}
                        />
                      }
                      onDelete={e => {
                        e.preventDefault();
                        e.stopPropagation();

                        setGarmentCategoryFormData(prev => {
                          // If deleting "All Services", clear everything
                          if (val === "All Services") {
                            return {
                              ...prev,
                              services: []
                            };
                          }

                          const newServices = prev.services.filter(
                            service => service.value !== val
                          );

                          const filteredServices = newServices.filter(
                            service => service.value !== "All Services"
                          );

                          return {
                            ...prev,
                            services: filteredServices
                          };
                        });
                      }}
                    />
                  );
                })}
              </Box>
            );
          }}
        />

        {errors?.services ? (
          <Typography color="error">{errors?.services}</Typography>
        ) : (
          <></>
        )}
      </Box>
      <Stack
        direction={"row"}
        spacing={1}
        sx={{
          margin: "1.1rem 0 1.5rem 0",
          [theme.breakpoints.up("sm")]: { justifyContent: "space-between" }
        }}
      >
        <ButtonMui
          onClick={() => {
            close();
          }}
          fullWidth
          buttonType="secondary"
          disabled={createGarmentCategoryLoading}
          sx={{
            background: "#fff",
            border: "1px solid #000",
            borderRadius: "12px",
            height: "45px",
            width: "99px",
            fontFamily: "poppins",
            fontSize: "14px",
            fontWeight: 600,
            color: "#000"
          }}
        >
          Cancel
        </ButtonMui>
        <ButtonMui
          type="submit"
          sx={{
            borderRadius: "12px",
            width: "96px",
            height: "45px",
            color: "#fff",
            fontSize: "14px",
            fontWeight: 600,
            fontFamily: "poppins",
            backgroundColor: "#E77A50"
          }}
          fullWidth
          buttonType="primary"
          disabled={createGarmentCategoryLoading}
        >
          Add
        </ButtonMui>
      </Stack>
    </form>
  );
};

export default AddGarmentsCategory;
