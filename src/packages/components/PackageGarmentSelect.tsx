import CustomSelectNew from "@saleor/components/CustomSelect/CustomSelectNew";
import { debounce } from "lodash";
import React, { useCallback } from "react";

import { useGarments } from "../queries";

const PackageGarmentSelect = ({
  selectedGarments,
  setSelectedGarments,
  onErrorChange,
  selectedService
}) => {
  const queryObject = useGarments({
    variables: {
      first: 10
    }
  });
  const { data, loading, refetch, error } = queryObject;

  const garmentList = React.useMemo(() => {
    const baseList =
      data?.garments?.edges?.map(item => ({
        key: item?.node?.name,
        value: item?.node?.id
      })) || [];
    // const mergedList = [...baseList];
    // selectedGarments?.forEach(garment => {
    //   if (!mergedList.find(opt => opt.value === garment.value)) {
    //     mergedList.push(garment);
    //   }
    // });
    return baseList;
  }, [data]);

  React.useEffect(() => {
    if (loading || error) {
      if (error) {
        refetch();
      }
      return;
    }
  }, [loading]);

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
    const selectedOptions =
      allOptions.filter(opt => selectedValues.includes(opt.value)) || [];
    setSelectedGarments(selectedOptions);
  };

  return (
    <>
      <CustomSelectNew
        inputLabel={selectedGarments.length === 0 ? "Select Garment(s)" : null}
        options={garmentList}
        value={
          selectedGarments?.map(store => ({
            key: store.key,
            value: store.value
          })) || []
        }
        queryObject={queryObject}
        multiSelect
        searchable
        isCheckbox
        loading={loading}
        onSearchChange={handleSearchChange}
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
    </>
  );
};

export default PackageGarmentSelect;
