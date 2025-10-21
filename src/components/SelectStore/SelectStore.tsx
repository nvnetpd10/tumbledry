import { useTheme } from "@material-ui/core";
import { Skeleton, Stack, Typography } from "@mui/material";
import CustomSelect from "@saleor/components/CustomSelect/CustomSelect";
import useUser from "@saleor/hooks/useUser";
import { useStoreList } from "@saleor/queries";
import { debounce } from "lodash";
import React, { useCallback, useEffect, useState } from "react";

const SelectStore = () => {
  const { data, loading, refetch, error } = useStoreList({
    displayLoader: true,
    variables: { first: 10 }
  });
  const { store, updateStore } = useUser();
  const theme = useTheme();

  const storeList =
    data?.clients?.edges?.map(item => item?.node?.clientName) || [];

  useEffect(() => {
    if (
      Array.isArray(data?.clients?.edges) &&
      data.clients.edges.length > 0 &&
      !store?.clientName
    ) {
      const client = data?.clients?.edges[0]?.node;
      updateStore(client);
    }
  }, [data]);

  const debouncedFetch = useCallback(
    debounce((searchValue: string) => {
      refetch({ first: 10, filter: { search: searchValue } });
    }, 300),
    []
  );

  const handleSearchChange = (inputValue: string) => {
    debouncedFetch(inputValue);
  };

  if (!store?.clientName || loading) {
    return <Skeleton variant="rectangular" width={"13rem"} height={40} />;
  }

  return (
    <Stack
      direction="row"
      justifyContent="start"
      alignItems="center"
      sx={{
        maxWidth: "fit-content",
        "& .MuiOutlinedInput-root": {
          boxShadow: "unset !important",
          borderRadius: "0 8px 8px 0 !important"
        },
        "& .MuiSelect-select": {
          padding: "10px 12px !important"
        }
      }}
    >
      <Typography
        variant="body1"
        sx={{
          fontSize: "1rem",
          fontWeight: 700,
          padding: "10px 12px",
          background: theme.palette.primary.main,
          color: "#FFF",
          borderRadius: "8px 0 0 8px",
          width: "100%"
        }}
      >
        Select Store
      </Typography>

      <CustomSelect
        options={storeList}
        inputLabel=""
        value={store?.clientName}
        searchable
        loading={loading}
        onSearchChange={handleSearchChange}
        onChange={e => {
          const value = e.target?.value?.trim();
          const selectedStore =
            data?.clients?.edges?.find(
              item => item?.node?.clientName === value
            ) || [];
          if (selectedStore?.node?.clientName) {
            updateStore(selectedStore?.node);
          }
        }}
      />
    </Stack>
  );
};

export default SelectStore;
