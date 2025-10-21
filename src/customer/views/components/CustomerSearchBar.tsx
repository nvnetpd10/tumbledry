import { makeStyles } from "@material-ui/core";
import {
  Box,
  CircularProgress,
  ClickAwayListener,
  List,
  ListItem,
  Paper,
  Stack,
  Typography
} from "@mui/material";
import AutoCompleteSearchBar from "@saleor/components/AutoCompleteSearchBar/AutoCompleteSearchBar";
import ButtonMui from "@saleor/components/ButtonMui";
import { customerUrlNew } from "@saleor/customers/urls";
import useUser from "@saleor/hooks/useUser";
import { debounce } from "lodash";
import React, { useCallback, useState } from "react";
import { useHistory } from "react-router";
import useRouter from "use-react-router";
import { useCustomerSearchQuery } from "@saleor/customer/views/queries";
import { useTheme } from "@material-ui/core";
import { globalFonts } from "@saleor/theme";
import SearchIconSvg from "@saleor/_assets/svgIcons/SearchIconSvg";

const useStyles = makeStyles(
  theme => ({
    listItem: {
      fontSize: "0.9rem",
      margin: "0 !important",
      "&:hover": {
        backgroundColor: "rgb(224, 224, 224)",
        cursor: "pointer"
      }
    },
    poper: {
      position: "absolute",
      top: "100%",
      left: 0,
      width: "100%",
      maxHeight: "25rem",
      overflowY: "auto",
      zIndex: 2,
      backgroundColor: "white",
      borderRadius: "4px",
      boxShadow: "0 3px 6px rgba(0,0,0,0.16)"
    }
  }),
  {
    name: "customerSearchBar"
  }
);

const CustomerSearchBar = () => {
  const [searchTerm, setSearchTerm] = React.useState("");
  const [searchValue, setSearchValue] = useState("");
  const [debouncedValue, setDebouncedValue] = React.useState("");
  const { store } = useUser();
  const classes = useStyles();
  const navigate = useHistory();
  const { history } = useRouter();
  const theme = useTheme();
  const {
    data: customerList,
    loading: searchLoading,
    refetch: searchRefetch
  } = useCustomerSearchQuery({
    displayLoader: true,
    skip: !debouncedValue,
    variables: {
      first: 10,
      filter: {
        ...(debouncedValue.length > 0 ? { search: debouncedValue } : {}),
        ...(store?.id ? { store: [store?.id] } : {})
      }
    }
  });

  const debouncedFetch = useCallback(
    debounce((searchValue: string) => {
      setDebouncedValue(searchValue);
    }, 500),
    []
  );

  const handleSearch = (inputValue: string) => {
    if (inputValue.length > 0) {
      debouncedFetch(inputValue);
    }
  };

  const customerData = customerList?.data?.customers || [];

  // useEffect(() => { // Refetch data when store.id changes
  //   if (!!searchTerm) {
  //     const url = customerSearchApi(store.id, searchTerm);
  //     refetch(url);
  //   }
  // }, [store.id])

  function LoaderComponent() {
    const theme = useTheme();
    return (
      <Box sx={{ display: "flex" }}>
        <CircularProgress
          size={25}
          sx={{
            color: theme.palette.primary.main,
            "& svg": { margin: "0 !important" }
          }}
        />
      </Box>
    );
  }

  const RedirectToCustomerCreate = () => {
    history.push(`/customers/add?customer_detail=${searchTerm}`);
  };

  const customerListData =
    customerList?.customers.edges.map(item => item.node) || [];

  return (
    <Box sx={{ width: { md: "85%" } }}>
      <AutoCompleteSearchBar
        options={customerListData || []}
        iconPosition="end"
        icon={
          <Box width={"25px"} height={"25px"}>
            <SearchIconSvg />
          </Box>
        }
        getOptionLabel={option => {
          return `${option?.firstName || ""} ${option?.lastName || ""} ${
            option?.maskedPhone
          } ${option?.client?.clientCode || ""} ${option?.defaultShippingAddress
            ?.streetAddress1 || ""} ${option?.defaultShippingAddress
            ?.streetAddress2 || ""} ${option?.defaultShippingAddress?.city ||
            ""} ${option?.defaultShippingAddress?.cityArea || ""} ${option
            ?.defaultShippingAddress?.postalCode || ""} ${option
            ?.defaultShippingAddress?.countryArea || ""}`.trim();
        }}
        sx={{
          "& .MuiOutlinedInput-root": {
            paddingY: "2px !important",
            borderRadius: "0.8rem !important",
            paddingX: "0.7rem !important"
          },
          "& .MuiAutocomplete-input": {
            fontSize: "14px",
            fontFamily: `${globalFonts.poppins}`
          }
        }}
        inputValue={searchValue || ""}
        noOptionsText={
          searchValue?.length > 0 && !searchLoading ? (
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              // p={1}
            >
              <Typography color="text.primary" fontSize="1rem">
                Didn't find this customer ?
              </Typography>
              <ButtonMui
                sx={{
                  fontWeight: 700,
                  fontSize: "0.9rem",
                  borderRadius: "0.8rem",
                  px: 1.5
                }}
                onClick={RedirectToCustomerCreate}
                buttonType="primary"
              >
                Add Now
              </ButtonMui>
            </Stack>
          ) : (
            <LoaderComponent />
          )
        }
        // onFocus={() => {
        //   setAddressSearchInputValue("");
        //   setAddressSearchValue("");
        // }}
        handleOnChange={(_, newValue, reason) => {
          if (reason === "clear") {
            setSearchValue("");
            // handleStoreChange(null);
          }
          // else {
          //   handleSearch(newValue);
          //   // setSearchValue(
          //   //   `${newValue.clientCode || ""}`.trim()
          //   // );
          // }
        }}
        // icon={<HouseLine size={26} />}

        componentsProps={{
          paper: {
            sx: {
              display: searchValue?.length > 0 ? "block" : "none",
              overflowY: "auto",
              borderRadius: "0px",
              "& .MuiAutocomplete-noOptions": {
                backgroundColor: "#FEF7ED !important",
                marginTop: "0.3rem"
              },
              "& .MuiAutocomplete-listbox": {
                paddingBottom: "0px"
              },
              // Scrollbar styles for WebKit browsers (Chrome, Edge, Safari)
              "&::-webkit-scrollbar": {
                width: "4px !important"
              },
              "&::-webkit-scrollbar-track": {
                backgroundColor: "#f1f1f1",
                borderRadius: "4px"
              },
              "&::-webkit-scrollbar-thumb": {
                backgroundColor: "#E77A50",
                borderRadius: "4px"
              },
              "&::-webkit-scrollbar-thumb:hover": {
                backgroundColor: "#d9663d"
              },
              // Firefox scrollbar support (optional)
              scrollbarColor: "#E77A50 #f1f1f1",
              scrollbarWidth: "thin"
            }
          },

          // Directly control Paper elevation
          popupIndicator: { style: { display: "none" } },
          clearIndicator: {
            style: {
              display: searchValue?.length > 0 ? "block" : "none"
            }
          }
        }}
        onInputChange={(_, newValue) => {
          setSearchValue(newValue);
          handleSearch(newValue);
        }}
        label="Search Customer By Name, Mobile No or Address"
        renderOption={(props, option) => {
          const addressParts = [
            option?.defaultShippingAddress?.streetAddress1,
            option?.defaultShippingAddress?.streetAddress2,
            option?.defaultShippingAddress?.cityArea,
            // option?.storeAddress?.postalCode,
            option?.defaultShippingAddress?.city
            // option?.storeAddress?.country
          ]
            .filter(Boolean)
            .join(", ");

          const id = option?.id;

          return (
            <li
              {...props}
              key={option.id}
              className="hover-item"
              style={{
                listStyle: "none",
                borderRadius: "0px",
                transition: "all 0.3s",
                borderBottom: "0.5px solid #D7D7D7"
              }}
              onClick={() => {
                navigate.push(customerUrlNew(option.id));
                setSearchValue("");
                setDebouncedValue("");
              }}
            >
              <Box sx={{ width: "100%", p: 1.5, cursor: "pointer" }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: "Poppins",
                    mb: 0.5
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: 600,
                      fontFamily: "Poppins",
                      fontSize: "16px"
                    }}
                  >
                    {option?.firstName || ""} {option?.lastName || ""}
                  </Typography>
                  <Typography
                    sx={{
                      fontWeight: 400,
                      fontSize: "14px",
                      fontFamily: "Poppins"
                    }}
                  >
                    {option?.maskedPhone}
                  </Typography>
                </Box>
                <Typography
                  sx={{
                    fontWeight: 400,
                    fontSize: "14px",
                    fontFamily: "Poppins",
                    width: "90%"
                  }}
                >
                  {addressParts || "No Address Available"}
                </Typography>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: "Poppins",
                    mb: 0.5
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: 400,
                      fontSize: "14px",
                      fontFamily: "Poppins"
                    }}
                  >
                    {option?.defaultShippingAddress?.countryArea || ""}
                  </Typography>
                  {/* <Typography
                    sx={{
                      fontWeight: 400,
                      fontSize: "14px",
                      fontFamily: "Poppins"
                    }}
                  >
                    {option?.client?.clientCode || ""}
                  </Typography> */}
                </Box>
              </Box>

              {/* Add this once, globally or near your component */}
              <style>
                {`
                .hover-item:hover {
                  background-color: #E77A50;
                  color: white;
                }
          
                .hover-item:hover * {
                  color: white !important;
                }
              `}
              </style>
            </li>
          );
        }}
      />

      {/* <ClickAwayListener onClickAway={() => setShowList(false)}>
        <Box
          sx={{ width: "100%", position: "relative" }}
          onClick={() => {
            setShowList(true);
          }}
        >
          <AutoCompleteSearchBar
            freeSolo
            options={[]}
            componentsProps={{
              paper: {
                sx: { opacity: searchTerm.length > 0 ? 1 : 0 }
              },
              popupIndicator: { style: { display: "none" } }
            }}
            onInputChange={(_, inputValue, reason) => {
              if (reason !== "reset") {
                handleSearch(inputValue);
              }
            }}
            label="Search Customer by order no. or customer name"
            width={undefined}
            onFocus={undefined}
            icon={undefined}
          />
          {searchTerm.trim().length > 2 && showList && (
            <Paper className={classes.poper}>
              <List>
                {customerData?.map(option => (
                  <ListItem
                    className={classes.listItem}
                    sx={{ padding: 1 }}
                    key={option.id}
                    onClick={() => {
                      navigate.push(customerUrl(option.id));
                    }}
                  >
                    {option.name && option.phone
                      ? `${option.name} (${option.phone})`
                      : option.phone || option.user_email}
                  </ListItem>
                ))}
                {!customerData.length && !customersSearchLoading && (
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    p={1}
                  >
                    <Typography color="text.primary" fontSize="1rem">
                      Didn't find this customer ?
                    </Typography>
                    <ButtonMui
                      sx={{
                        fontWeight: 700,
                        fontSize: "0.9rem",
                        borderRadius: "0.8rem",
                        px: 1.5,
                      }}
                      onClick={RedirectToCustomerCreate}
                      buttonType="primary"
                    >
                      Add Now
                    </ButtonMui>
                  </Stack>
                )}
              </List>
            </Paper>
          )}
        </Box>
      </ClickAwayListener> */}
    </Box>
  );
};

export default CustomerSearchBar;
