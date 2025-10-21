import { makeStyles, useTheme } from "@material-ui/core/styles";
import SearchIcon from "@material-ui/icons/Search";
import {
  Autocomplete,
  Card,
  ClickAwayListener,
  Grid,
  InputAdornment,
  List,
  ListItem,
  ListItemText,
  Paper,
  Stack,
  TextField
} from "@mui/material";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import useUser from "@saleor/hooks/useUser.ts";
import { isUserAdmin } from "@saleor/misc";
import React, { useEffect, useState } from "react";
import { useHistory } from "react-router";
import ButtonMui from "@saleor/components/ButtonMui";
import useRouter from "use-react-router";
import { useRestQuery } from "@saleor/hooks/useRestQuery";
import { customerSearchApi } from "./constant";
import { customerUrl } from "@saleor/customers/urls";
import { MagnifyingGlass } from "@phosphor-icons/react";

const useStyles = makeStyles(
  theme => ({
    searchBar: {
      "& .MuiOutlinedInput-root": {
        padding: "2px !important",
        paddingY: 0.5,
        borderRadius: "8px",
        paddingX: 1,
        minHeight: "48px",
        height: "48px",
        "&:hover .MuiOutlinedInput-notchedOutline": {
          border: "2px solid #DCDFE4"
        },
        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
          border: "2px solid #DCDFE4"
        }
      },

      "& .MuiOutlinedInput-notchedOutline": {
        borderColor: "lightgray"
      }
    }
  }),
  {
    name: "HomeHeaderSearchBar"
  }
);

// Define props type
interface HomeHeaderProps {}

export const CustomerSearchList = ({ searchData }: any) => {
  const theme = useTheme();
  const { user } = useUser();
  const isAdmin = isUserAdmin(user) || false;
  const navigate = useHistory();
  const name = searchData?.name;
  const phone = searchData?.phone;
  const id = searchData?.id;
  const address = searchData?.street_address_1
    ? [
        searchData.street_address_1?.trim(),
        searchData.street_address_2?.trim(),
        searchData.postal_code?.trim()
      ]
        .filter(Boolean)
        .join(" ") || "Address not available"
    : "Address not available";

  const storeCode = searchData?.client_code;
  const orderNumber = searchData?.order_references[0]?.order_id;

  const city = searchData?.city || "";

  return (
    <ListItem
      button
      onClick={() => navigate.push(customerUrl(id))}
      sx={{
        "&:not(:last-of-type)": {
          borderBottom: "0.5px solid #D7D7D7"
        },
        "&:hover": {
          backgroundColor: theme.palette.primary.main,
          "& .MuiTypography-root": {
            color: "#fff"
          },
          borderBottom: "none" // remove border on hover
        }
      }}
    >
      <ListItemText
        primary={
          <Grid
            container
            justifyContent="space-between"
            alignItems="center"
            direction="row"
            spacing={2}
            sx={{ padding: "0 1rem" }}
          >
            <Grid
              item
              xs={3}
              sm={3}
              md={3}
              sx={{ paddingY: "0.5rem !important" }}
            >
              <Typography
                sx={{
                  color: "#000000",
                  fontFamily: "Poppins",
                  fontWeight: 600,
                  fontStyle: "SemiBold",
                  fontSize: "16px",
                  leadingTrim: "NONE",
                  lineHeight: "150%",
                  letterSpacing: "0%"
                }}
              >
                {name}
              </Typography>
            </Grid>
            <Grid item sx={{ paddingTop: "0rem !important" }}>
              <Typography
                variant="body2"
                sx={{
                  color: "#000000",
                  fontFamily: "Poppins",
                  fontWeight: 400,
                  fontStyle: "SemiBold",
                  fontSize: "14px",
                  lineHeight: "150%",
                  letterSpacing: "0%"
                }}
              >
                {phone &&
                  `${phone.slice(0, 3)}-${phone
                    .slice(3, -4)
                    .replace(/\d/g, "X")}${phone.slice(-4)}`}
              </Typography>
            </Grid>
            <Grid
              item
              xs={12}
              sm={12}
              md={12}
              sx={{ paddingTop: "0rem !important" }}
            >
              <Typography
                variant="body2"
                sx={{
                  color: "#000000",
                  fontFamily: "Poppins",
                  fontWeight: 400,
                  fontStyle: "SemiBold",
                  fontSize: "14px",
                  lineHeight: "150%",
                  letterSpacing: "0%"
                }}
              >
                {address}
              </Typography>
            </Grid>
            <Grid
              item
              xs={3}
              sm={3}
              md={3}
              sx={{ paddingTop: "0rem !important" }}
            >
              <Typography
                variant="body2"
                sx={{
                  color: "#000000",
                  fontFamily: "Poppins",
                  fontWeight: 400,
                  fontStyle: "SemiBold",
                  fontSize: "14px",
                  lineHeight: "150%",
                  letterSpacing: "0%"
                }}
              >
                {city}
              </Typography>
            </Grid>

            <Grid item sx={{ paddingTop: "0rem !important" }}>
              <Typography
                variant="body2"
                sx={{
                  color: "#000000",
                  fontFamily: "Poppins",
                  fontWeight: 700,
                  fontStyle: "Bold",
                  fontSize: "14px",
                  lineHeight: "150%",
                  letterSpacing: "0%"
                }}
              >
                {isAdmin
                  ? `${storeCode}`
                  : orderNumber
                  ? `${orderNumber}`
                  : " "}
              </Typography>
            </Grid>
          </Grid>
        }
      />
    </ListItem>
  );
};

export const SearchList = ({
  searchData,
  loading,
  searchValue
}: {
  searchData: any;
  loading: boolean;
  searchValue: string;
}) => {
  const customerList = searchData || [];
  const { history } = useRouter();
  const RedirectToCustomerCreate = () => {
    history.push(`/customers/add?customer_detail=${searchValue}`);
  };

  if (loading) {
    return;
  }

  if (customerList?.length) {
    return (
      <>
        {customerList?.map(item => (
          <CustomerSearchList searchData={item} />
        ))}
      </>
    );
  }
  return (
    <ListItem sx={{ display: "block", background: "#FEF7ED" }}>
      <Stack
        direction={"row"}
        justifyContent={"space-between"}
        alignItems={"center"}
      >
        <Typography sx={{ color: "#222", fontSize: "1rem" }}>
          Didn’t find this customer ?
        </Typography>
        <ButtonMui
          sx={{
            fontWeight: "bold",
            fontSize: "0.9rem",
            borderRadius: "12px",
            padding: "8px 12px"
          }}
          onClick={RedirectToCustomerCreate}
          buttonType={"primary"}
        >
          Add Now
        </ButtonMui>
      </Stack>
    </ListItem>
  );
};

const HomeHeader: React.FC<HomeHeaderProps> = ({
  migratedCustomer
}) => {
  const classes = useStyles();
  const [searchValue, setSearchValue] = React.useState<string>("");
  const [showList, setShowList] = useState<boolean>(false);
  const { store } = useUser();
  const clientId = store?.id;
  const {
    data: customerList,
    loading: searchLoading,
    refetch
  } = useRestQuery();

  const searchData = customerList?.data?.customers || [];

  useEffect(() => {
    // Refetch data when store.id changes
    if (!!searchValue) {
      const url = customerSearchApi(clientId, searchValue);
      refetch(url);
    }
  }, [store.id]);

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value.trim();
    if (value.length > 2) {
      const url = customerSearchApi(clientId, value);
      refetch(url, 300);
      setSearchValue(value);
    } else {
      setSearchValue("");
    }
  };

  const handleSubmit = () => {
    if (/^\d{10}$/.test(searchValue)) {
      migratedCustomer({
        variables: {
          search: searchValue,
          storeId: clientId
        }
      });
    }
  };

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: { xs: "0.5rem", sm: "1rem" }
      }}
    >
      <AppBar
        position="static"
        sx={{
          borderRadius: "0.5rem",
          boxShadow: "none",
          width: { xs: "100%" }
          // marginTop: { xs: "0.5rem", sm: "0" }
        }}
      >
        <Box
          sx={{
            display: "flex",
            backgroundColor: "white",
            alignItems: "center",
            borderRadius: "0.5rem",
            position: "relative",
            width: "100%"
          }}
        >
          <ClickAwayListener onClickAway={() => setShowList(false)}>
            <Box sx={{ width: "100%" }}>
              <Box
                sx={{ width: "100%" }}
                onClick={() => {
                  setShowList(true);
                }}
              >
                <Autocomplete
                  freeSolo
                  disableClearable
                  options={[]}
                  onInputChange={handleSearch}
                  onChange={handleSubmit}
                  renderInput={params => (
                    <TextField
                      {...params}
                      placeholder="Search by Customer Mobile, Name, Invoice"
                      className={classes.searchBar}
                      InputProps={{
                        ...params.InputProps,
                        type: "search",
                        startAdornment: (
                          <InputAdornment
                            position="start"
                            sx={{ paddingLeft: "10px" }}
                          >
                            <MagnifyingGlass size={24} color="#667085" />
                          </InputAdornment>
                        ),
                        onKeyDown: e => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            handleSubmit();
                          }
                        }
                      }}
                      sx={{
                        fontFamily: "Poppins",
                        fontWeight: 400,
                        fontStyle: "normal",
                        fontSize: "12px",
                        lineHeight: "24px",
                        letterSpacing: "0.15px",
                        color: "#667085",
                        // Override clear (x) icon color to orange
                        "& .MuiIconButton-root": {
                          color: "#FF9800"
                        },
                        "& .MuiAutocomplete-clearIndicator": {
                          color: "#FF9800"
                        },
                        "& input[type=search]::-webkit-search-decoration, \
       & input[type=search]::-webkit-search-cancel-button, \
       & input[type=search]::-webkit-search-results-button, \
       & input[type=search]::-webkit-search-results-decoration": {
                          display: "none" // hides the native blue X
                        }
                      }}
                      inputProps={{
                        ...params.inputProps,
                        style: {
                          fontFamily: "Poppins",
                          fontWeight: 400,
                          fontStyle: "normal",
                          fontSize: "12px",
                          lineHeight: "24px",
                          letterSpacing: "0.15px",
                          color: "#667085"
                        }
                      }}
                    />
                  )}
                />
                {searchValue.trim().length > 2 && showList && (
                  <Paper
                    sx={{
                      position: "absolute",
                      top: "100%",
                      left: 0,
                      width: "100%",
                      maxHeight: "25rem",
                      overflowY: "auto",
                      zIndex: 2,
                      backgroundColor: "white",
                      borderTopLeftRadius: "3px",
                      borderTopRightRadius: "3px",
                      borderBottomLeftRadius: "0.5rem",
                      borderBottomRightRadius: "0.5rem"
                    }}
                  >
                    <List
                      sx={{
                        padding: 0,
                        paddingTop: searchData?.length > 0 ? "0.5rem" : 0
                      }}
                    >
                      <>
                        <SearchList
                          searchData={searchData}
                          loading={searchLoading}
                          searchValue={searchValue}
                        />
                      </>
                    </List>
                  </Paper>
                )}
              </Box>
            </Box>
          </ClickAwayListener>
        </Box>
      </AppBar>
    </Box>
  );
};

export default HomeHeader;
