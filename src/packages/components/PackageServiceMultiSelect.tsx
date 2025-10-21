import { Box, InputLabel, Typography } from "@mui/material";
import CustomSelectNew from "@saleor/components/CustomSelect/CustomSelectNew";
import InputTextMui from "@saleor/components/InputTextMui/InputTextMui";
import useFormValidate from "@saleor/hooks/useFormValidate";
import { debounce } from "lodash";
import React, { useCallback } from "react";

import { useServiceUnits, validServices } from "../queries";

const PackageServiceMultiSelect = ({
  selectedServices,
  setSelectedServices,
  onErrorChange,
  packageType,
  errorField,
  errors
}) => {
  const queryObject = useServiceUnits({
    variables: {
      first: 100
    }
  });

  const { data, loading, refetch, error } = queryObject;

  const serviceList = React.useMemo(
    () =>
      data?.serviceUnits?.edges?.map(item => ({
        key: item?.node?.name,
        id: item?.node?.id
      })) || [],
    [data]
  );

  React.useEffect(() => {
    if (loading || error) {
      if (error) {
        refetch();
      }
    }
  }, [loading, error, refetch]);

  const debouncedFetch = useCallback(
    debounce((searchValue: string) => {
      refetch({ first: 10, filter: { search: searchValue } });
    }, 300),
    []
  );

  const handleSearchChange = (inputValue: string) => {
    debouncedFetch(inputValue);
  };

  const handleChange = (event: React.ChangeEvent<{ value: unknown }>) => {
    if (onErrorChange) {
      onErrorChange();
    }

    const selectedIds = event.target.value as string[];
    const newSelectedServices = selectedIds.map(id => {
      const existing = selectedServices.find(service => service.id === id);
      return existing || { id, discountPercent: "" };
    });
    setSelectedServices(newSelectedServices);
  };

  const handleDiscountChange = (id: string, value: string, index: number) => {
    if (errors[`validServices[${index}].discountPercent`]) {
      errors[`validServices[${index}].discountPercent`] = null;
    }
    const updated = selectedServices.map(service =>
      service.id === id ? { ...service, discountPercent: value } : service
    );
    setSelectedServices(updated);
  };

  const getLabelById = (id: string) =>
    serviceList.find(service => service.id === id)?.key || "Unknown Service";

  return (
    <>
      <CustomSelectNew
        inputLabel={selectedServices.length === 0 ? "Select Service(s)" : null}
        options={serviceList.map(opt => ({ key: opt.key, value: opt.id }))}
        value={selectedServices.map(service => service.id)}
        queryObject={queryObject}
        multiSelect
        // searchable
        isCheckbox
        loading={loading}
        // onSearchChange={handleSearchChange}
        infiniteScroll
        handleChange={handleChange}
        MenuProps={{
          PaperProps: {
            style: { maxHeight: 200 }
          }
        }}
      />
      {errorField && <Typography color="error">{errorField}</Typography>}

      {selectedServices.map((service, index) => (
        <Box key={service.id} sx={{ mt: 2 }}>
          <InputLabel sx={{ fontWeight: "bold" }}>
            Discount for {getLabelById(service.id)}
            <Typography sx={{ color: "red", display: "inline" }}>*</Typography>
          </InputLabel>
          <InputTextMui
            type="number"
            fullWidth
            value={service.discountPercent || ""}
            onChange={e =>
              handleDiscountChange(service.id, e.target.value, index)
            }
            onBlur={e =>
              handleDiscountChange(service.id, e.target.value.trim(), index)
            }
            onWheel={e => e.target.blur()}
            inputProps={{
              onKeyDown: e => e.key === "-" && e.preventDefault()
            }}
          />
          {errors[`validServices[${index}].discountPercent`] && (
            <Typography color="error">
              {errors[`validServices[${index}].discountPercent`]}
            </Typography>
          )}
        </Box>
      ))}
    </>
  );
};

export default PackageServiceMultiSelect;
