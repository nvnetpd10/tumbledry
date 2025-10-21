import React from "react";
import { parse as parseQs } from "qs";
import { useStoreSearchQuery } from "../queries";
import { Stack, Grid, Box, Typography } from "@mui/material";
import AutoCompleteSearchBar from "@saleor/components/AutoCompleteSearchBar/AutoCompleteSearchBar";
import useNotifier from "@saleor/hooks/useNotifier";
import { useIntl } from "react-intl";
import { HouseLine } from "@phosphor-icons/react";
import CustomLoader from "@saleor/components/CustomLoader/CustomLoader";
import { debounce } from "lodash";
import StorePofileHistoryTable from "./StoreProfileHistoryTable";
import StoreProfileHistory from "./StoreProfileHistory";
import NotFoundIcon from "@assets/images/state-notfound.svg";

const StoreProfileHistoryContainer = () => {
  const { client_id } = parseQs(location.search.substr(1));
  const { event_id } = parseQs(location.search.substr(1));
  const [storeId, setStoreId] = React.useState<string | null>(null);
  const [stores, setStores] = React.useState<any>([]);
  const notify = useNotifier();
  const intl = useIntl();

  const [searchValue, setSearchValue] = React.useState("");
  const [searchInputValue, setSearchInputValue] = React.useState("");

  const {
    data: storeListData,
    loading: storeListLoading,
    error: storeListError
  } = useStoreSearchQuery({
    displayLoader: true,
    variables: {
      filter: {
        excludeNonTerritory: true,
        ...(searchValue.length > 0 ? { search: searchValue } : {}),
        ...(client_id && !(searchValue.length > 0) ? { id: client_id } : {})
      },
      skip: !client_id || !searchValue.length,
      first: 100
    },
    onCompleted: data => {
      if (storeListError) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: "Store Fetch Error",
            description: storeListError,
            id: "store_search_fail"
          })
        });
        return;
      }
      if (
        !storeListLoading &&
        storeListData?.clients?.edges &&
        searchValue.length > 0
      ) {
        if (searchValue.length > 0) {
          setStores(storeListData.clients.edges.map(store => store.node));
        }
      } else if (
        client_id &&
        !(searchValue.length > 0) &&
        data.clients.edges[0]?.node
      ) {
        setStoreId(data.clients.edges[0].node);
      }
    },
    onError: error => {
      //   setIsDraftNotFound(true);
    }
  });

  const handleSearch = debounce((newValue, type) => {
    if (!newValue) {
      setSearchValue("");
      setStores([]);
      return;
    }

    setSearchValue(newValue);
  }, 1000);

  const handleStoreChange = store => {
    if (store) {
      setStoreId(store);
      window.history.replaceState(null, "", `?client_id=${store.id}`);
    }
  };

  return (
    <Stack spacing={3}>
      {!event_id && (
        <Grid container flexDirection="column" gap={2} width="100%">
          <Grid item md={6} xs={12}>
            <AutoCompleteSearchBar
              options={stores}
              getOptionLabel={option =>
                `${option?.clientCode || ""} ${option?.clientName ||
                  ""} ${option?.storeAddress?.streetAddress1 || ""} ${option
                  ?.storeAddress?.streetAddress2 || ""} ${option?.storeAddress
                  ?.city || ""} ${option?.storeAddress?.cityArea || ""} ${option
                  ?.storeAddress?.countryArea || ""} ${option?.storeAddress
                  ?.postalCode || ""} ${option?.storeAddress?.companyName ||
                  ""}`.trim()
              }
              inputValue={searchInputValue}
              noOptionsText={
                searchValue.length > 0 && !storeListLoading ? (
                  "No results found"
                ) : (
                  <CustomLoader />
                )
              }
              handleOnChange={(_, newValue, reason) => {
                if (reason === "clear") {
                  setSearchInputValue("");
                  // handleStoreChange(null);
                } else {
                  handleStoreChange(newValue);
                  setSearchInputValue(`${newValue.clientCode || ""}`.trim());
                }
              }}
              icon={<HouseLine size={26} />}
              componentsProps={{
                paper: {
                  sx: {
                    display: searchInputValue.length > 0 ? "block" : "none",
                    overflowY: "auto",
                    // Scrollbar styles for WebKit browsers (Chrome, Edge, Safari)
                    "&::-webkit-scrollbar": {
                      width: "8px"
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
                }, // Directly control Paper elevation
                popupIndicator: { style: { display: "none" } },
                clearIndicator: {
                  style: {
                    display: searchInputValue.length > 0 ? "block" : "none"
                  }
                }
              }}
              onInputChange={(_, inputValue, reason) => {
                if (reason === "input") {
                  setSearchInputValue(inputValue);
                  handleSearch(inputValue, "code");
                }
              }}
              label="Search store by store name or store code."
              renderOption={(props, option) => {
                const addressParts = [
                  option?.storeAddress?.streetAddress1,
                  option?.storeAddress?.streetAddress2,
                  option?.storeAddress?.cityArea,
                  // option?.storeAddress?.postalCode,
                  option?.storeAddress?.city
                  // option?.storeAddress?.country
                ]
                  .filter(Boolean)
                  .join(", ");
                return (
                  <li
                    {...props}
                    key={option.id}
                    className="hover-item"
                    style={{
                      listStyle: "none",
                      borderRadius: "3px",

                      transition: "all 0.3s"
                    }}
                  >
                    <Box sx={{ width: "100%", p: 1.5, cursor: "pointer" }}>
                      <Box
                        sx={{
                          display: "flex",
                          fontFamily: "Poppins",
                          mb: 0.5
                        }}
                      >
                        <Typography
                          sx={{
                            fontWeight: "bold",
                            fontFamily: "Poppins"
                          }}
                        >
                          {option.clientCode} -
                        </Typography>
                        <Typography
                          sx={{
                            fontWeight: "bold",
                            fontFamily: "Poppins"
                          }}
                        >
                          {option.clientName}
                        </Typography>
                      </Box>
                      <Typography
                        sx={{
                          fontFamily: "Poppins",
                          fontSize: "0.85rem"
                        }}
                      >
                        {addressParts || "No Address Available"}
                      </Typography>
                      <Typography
                        sx={{
                          fontFamily: "Poppins",
                          fontSize: "0.85rem"
                        }}
                      >
                        {option?.storeAddress?.countryArea || ""}
                      </Typography>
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
          </Grid>
        </Grid>
      )}
      {client_id ? (
        <StorePofileHistoryTable
          territoryId={storeId?.territoryId}
          store={storeId}
        />
      ) : event_id ? (
        <StoreProfileHistory eventId={event_id} />
      ) : (
        <Box
          sx={{
            height: "20rem",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
            gap: "1rem"
          }}
        >
          <Box
            sx={{
              height: "10rem",
              width: "10rem",
              backgroundColor: "#F1F1F4",
              display: "flex",
              borderRadius: "100%",
              justifyContent: "center",
              alignItems: "center"
            }}
          >
            <img src={NotFoundIcon} />
          </Box>
          <Typography variant="h5" color="textSecondary">
            Nothing to See here.
          </Typography>
        </Box>
      )}
    </Stack>
  );
};

export default StoreProfileHistoryContainer;
