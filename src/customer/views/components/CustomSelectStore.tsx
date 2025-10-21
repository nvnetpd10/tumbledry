import { useTheme } from "@material-ui/core";
import { Stack, Typography } from "@mui/material";
import CustomSelect from "@saleor/components/CustomSelect/CustomSelect";
import { StoreList } from "@saleor/queries";
import { debounce } from "lodash";
import React, { useCallback, useEffect, useState } from "react";
import { useQuery } from "react-apollo";

const SelectStore = ({ selectedStore, setSelectedStore }) => {
  const { data, loading, refetch, error } = useQuery<any, any>(StoreList, {
    variables: { first: 10 }
  });

  const storeList = React.useMemo(() => {
    const list =
      data?.clients?.edges?.map(item => ({
        key: item?.node?.clientCode,
        value: item?.node?.id
      })) || [];
    if (Object.keys(selectedStore).length > 0) {
      list.push({
        key: selectedStore.key,
        value: selectedStore.value
      });
    }
    return list;
  }, [data]);

  // const [selectedStore, setSelectedStore] = useState<string>("");

  useEffect(() => {
    if (
      Array.isArray(data?.clients?.edges) &&
      data.clients.edges.length > 0 &&
      !selectedStore.key
    ) {
      setSelectedStore({
        key: data?.clients?.edges[0]?.node?.clientCode,
        value: data?.clients?.edges[0]?.node?.id
      });
    }
  }, [data]);

  const theme = useTheme();

  const debouncedFetch = useCallback(
    debounce((searchValue: string) => {
      refetch({ first: 10, filter: { search: searchValue } });
    }, 300),
    []
  );

  const handleSearchChange = (inputValue: string) => {
    debouncedFetch(inputValue);
  };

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
        value={selectedStore.value || ""}
        searchable
        loading={loading}
        onSearchChange={handleSearchChange}
        // onChange={e => {
        //   const value = e.target?.value?.trim();
        //   if (value) {
        //     setSelectedStore(value);
        //   }
        // }}
        onChange={e => {
          const selectedValue = e.target?.value;
          const selectedOption = storeList.find(
            opt => opt.value === selectedValue
          );
          if (selectedOption) {
            setSelectedStore(selectedOption);
          }
        }}
      />
    </Stack>
  );
};

export default SelectStore;
