import { useTheme } from "@material-ui/core";
import CustomSelectNew from "@saleor/components/CustomSelect/CustomSelectNew";
import { useStoreList } from "@saleor/queries";
import { debounce } from "lodash";
import React, { useCallback, useMemo } from "react";

const PackageSelectStore = ({
  selectedStores,
  setSelectedStores,
  onErrorChange
}) => {
  const theme = useTheme();

  const queryObject = useStoreList({
    variables: {
      first: 10
    }
  });

  const { data, loading, refetch, error } = queryObject;

  const storeList = useMemo(() => {
    const baseList =
      data?.clients?.edges?.map(item => ({
        key: item?.node?.clientCode,
        value: item?.node?.id
      })) || [];
    baseList.unshift({
      key: "All",
      value: ""
    });
    return baseList;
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

  const handleChange = (event: React.ChangeEvent<{ value: unknown }>) => {
    if (onErrorChange) {
      onErrorChange();
    }
    const selectedValues = event.target.value as string[];
    const allOptions = event.options;

    // If "All" is selected (empty string value)
    if (selectedValues.includes("") && selectedStores?.[0]?.key !== "All") {
      setSelectedStores([{ key: "All", value: "" }]);
      return;
    }

    // Normal case: filter selected options
    const selectedOptions =
      allOptions.filter(
        opt => selectedValues.includes(opt.value) && opt.value !== ""
      ) || [];
    setSelectedStores(selectedOptions);
  };
  return (
    <CustomSelectNew
      inputLabel={selectedStores.length === 0 ? "Select Store(s)" : null}
      options={storeList}
      value={selectedStores.map(store => ({
        key: store.key,
        value: store.value
      }))}
      queryObject={queryObject}
      multiSelect
      searchable
      isCheckbox
      // onSearchChange={handleSearchChange}
      handleChange={handleChange}
      infiniteScroll
      MenuProps={{
        PaperProps: {
          style: {
            maxHeight: 300,
            overflowY: "hidden"
          }
        }
      }}
    />
  );
};

export default PackageSelectStore;
