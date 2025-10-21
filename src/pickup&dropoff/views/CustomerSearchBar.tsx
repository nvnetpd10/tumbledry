import { makeStyles } from "@material-ui/core/styles";
import { BorderAll } from "@material-ui/icons";
import AutoCompleteSearchBar from "@saleor/components/AutoCompleteSearchBar/AutoCompleteSearchBar";
import CustomLoader from "@saleor/components/CustomLoader/CustomLoader";
import { useCustomersListingQuery } from "@saleor/customer/views/queries.ts";
import useUser from "@saleor/hooks/useUser";
import { debounce } from "lodash";
import React from "react";
import { useHistory } from "react-router";

const useStyles = makeStyles(
  () => ({
    root: {
      height: "100%",
      display: "flex",
      alignItems: "stretch", // Ensures child fills vertically
      "& .MuiInputBase-root": {
        height: "100%",
        padding: 0,
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center"
      },
      "& input": {
        height: "100%",
        padding: "10px 14px",
        boxSizing: "border-box"
      }
    }
  }),
  {
    name: "CustomerSearchBar"
  }
);

const CustomerSearchBar = ({
  handleCustomerSearchFilter,
  setPage,
  ...props
}) => {
  const classes = useStyles();
  const { store } = useUser();
  const [searchTerm, setSearchTerm] = React.useState("");

  const {
    data: customersSearchData,
    loading: customersSearchLoading,
    error: customersSearchError,
    loadMore: customersSearchLoadMoreData,
    refetch
  } = useCustomersListingQuery({
    displayLoader: true,
    variables: {
      first: 10,
      filter: {
        search: searchTerm,
        ...(store?.id ? { store: [store?.id] } : {})
      },
      packageFirst: 10
    },
    skip: searchTerm.length === 0
  });

  // Debounced search with normalization
  const handleSearch = debounce((newValue: string) => {
    if (!newValue) {
      setSearchTerm("");
      return;
    }

    const normalizedValue = newValue
      .trimStart() // allow middle typing, but remove leading spaces
      .replace(/\s+/g, " ") // collapse multiple spaces/tabs/newlines
      .toLowerCase(); // case-insensitive search

    setSearchTerm(normalizedValue);
  }, 500);

  return (
    <AutoCompleteSearchBar
      {...props}
      className={classes.root}
      options={
        customersSearchData?.customers?.edges?.filter(edge => {
          if (!searchTerm) return true;
          const { firstName, lastName, email, phone } = edge.node;

          // build full searchable string
          const fullName = `${firstName || ""} ${lastName || ""}`.toLowerCase();
          const emailLower = email?.toLowerCase() || "";
          const phoneLower = phone?.toLowerCase() || "";

          // allow match on fullname, email, phone
          return (
            fullName.includes(searchTerm) ||
            emailLower.includes(searchTerm) ||
            phoneLower.includes(searchTerm)
          );
        }) || []
      }
      getOptionLabel={option => {
        const { firstName, lastName, email, phone } = option.node;
        return firstName || lastName
          ? `${firstName || ""} ${lastName || ""}`.trim()
          : email || phone || "";
      }}
      noOptionsText={
        searchTerm.length > 0 && !customersSearchLoading ? (
          "No results found"
        ) : (
          <CustomLoader />
        )
      }
      handleOnChange={(_, newValue, reason) => {
        if (reason === "clear") {
          handleCustomerSearchFilter(null);
        } else {
          handleCustomerSearchFilter(newValue.node);
          setPage(0);
        }
      }}
      componentsProps={{
        paper: { sx: { opacity: searchTerm.length > 0 ? 1 : 0 } },
        popupIndicator: { style: { display: "none" } }
      }}
      onInputChange={(_, inputValue, reason) => {
        if (reason !== "reset") {
          handleSearch(inputValue);
        }
      }}
      label="Search by customer"
      renderOption={(props, option) => {
        const { id, firstName, lastName, email, phone } = option.node;
        return (
          <li {...props} key={id}>
            {firstName || lastName
              ? `${firstName || ""} ${lastName || ""}`.trim()
              : email || phone}
            {phone ? ` (${phone})` : ""}
          </li>
        );
      }}
    />
  );
};

export default CustomerSearchBar;
