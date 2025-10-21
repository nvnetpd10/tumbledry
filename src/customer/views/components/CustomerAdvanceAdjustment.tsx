import React from "react";
import {
  Box,
  Grid,
  Typography,
  TextField,
  InputAdornment,
  IconButton,
  Button,
  MenuItem,
  Select,
  FormControl,
  Stack,
  InputLabel
} from "@mui/material";
// import SearchIcon from "@mui/icons-material/Search";
import { useTheme } from "@mui/material/styles";
import AutoCompleteSearchBar from "@saleor/components/AutoCompleteSearchBar/AutoCompleteSearchBar";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import InputTextMui from "@saleor/components/InputTextMui";
import CustomSelectNew from "@saleor/components/CustomSelect/CustomSelectNew";
import CustomDatePicker from "@saleor/components/CustomDatePicker/CustomDatePicker";
import moment from "moment-timezone";

const CustomerAdvanceAdjustment = () => {
  const paymentTypeList = ["UPI", "CASH", "CARD"];
  const [paymentType, setPaymentType] = React.useState("UPI");
  const [adjustDate, setAdjustDate] = React.useState<string | null>(null);
  return (
    <Stack spacing={2}>
      {/* Title */}
      <Typography
        variant="subtitle1"
        fontWeight="bold"
        sx={{
          display: "inline-block",
          fontFamily: "Plus Jakarta Sans",
          fontWeight: "bold"
        }}
      >
        Customer Advance Adjustment
      </Typography>

      {/* Search Box */}
      <Box>
        <Grid container spacing={2}>
          <Grid item md={6} xs={12}>
            <AutoCompleteSearchBar
              label="Search order by order no. or customer name"
              //   options={stores}
              //   getOptionLabel={option =>
              //     `${option.clientCode || ""} ${option.clientName || ""}`.trim()
              //   }
              //   inputValue={searchInputValue}
              //   noOptionsText={
              //     searchValue.length > 0 && !storeListLoading ? (
              //       "No results found"
              //     ) : (
              //       <LoaderComponent />
              //     )
              //   }
              //   onFocus={() => {
              //     setAddressSearchInputValue("");
              //     setAddressSearchValue("");
              //     setStoresByAddress([]);
              //   }}
              //   handleOnChange={(_, newValue, reason) => {
              //     if (reason === "clear") {
              //       setSearchInputValue("");
              //       // handleStoreChange(null);
              //     } else {
              //       handleStoreChange(newValue);
              //       setSearchInputValue(`${newValue.clientCode || ""}`.trim());
              //     }
              //   }}
              componentsProps={{
                paper: {
                  sx: {
                    display: "none"
                  }
                }, // Directly control Paper elevation
                popupIndicator: { style: { display: "none" } }
                // clearIndicator: {
                //   style: {
                //     display: searchInputValue.length > 0 ? "block" : "none"
                //   }
                // }
              }}
              //   onInputChange={(_, inputValue, reason) => {
              //     if (reason === "input") {
              //       setSearchInputValue(inputValue);
              //       handleSearch(inputValue, "code");
              //     }
              //   }}
              //   label="Search store by store name or store code."
              //   renderOption={(props, option) => {
              //     const addressParts = [
              //       option?.storeAddress?.streetAddress1,
              //       option?.storeAddress?.streetAddress2,
              //       option?.storeAddress?.cityArea,
              //       // option?.storeAddress?.postalCode,
              //       option?.storeAddress?.city,
              //       option?.storeAddress?.countryArea
              //       // option?.storeAddress?.country
              //     ]
              //       .filter(Boolean)
              //       .join(", ");
              //     return (
              //       <li {...props} key={option.id}>
              //         <Box sx={{ width: "100%" }}>
              //           <Box
              //             sx={{
              //               display: "flex",
              //               justifyContent: "space-between"
              //             }}
              //           >
              //             <Typography sx={{ fontWeight: "bold" }}>
              //               {option.clientName}
              //             </Typography>
              //             <Typography sx={{ fontWeight: "bold" }}>
              //               {option.clientCode}
              //             </Typography>
              //           </Box>
              //           <Typography>
              //             {addressParts || "No Address Available"}
              //           </Typography>
              //         </Box>
              //       </li>
              //     );
              //   }}
            />
          </Grid>
          <Grid
            item
            md={6}
            xs={12}
            sx={{ display: "flex", justifyContent: "end", gap: 2 }}
          >
            <ButtonMui
              buttonType={"secondary"}
              sx={{
                minWidth: "10rem",
                fontFamily: "Plus Jakarta Sans",
                fontWeight: "bold"
              }}
            >
              Subtract
            </ButtonMui>
            <ButtonMui
              buttonType={"primary"}
              sx={{
                minWidth: "10rem",
                fontFamily: "Plus Jakarta Sans",
                fontWeight: "bold"
              }}
            >
              Add
            </ButtonMui>
          </Grid>
        </Grid>
      </Box>
      <Box>
        <Grid container spacing={2}>
          {/* Store Info */}
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                backgroundColor: "#FFF3ED",
                borderRadius: "18px",
                p: 2
              }}
            >
              <Typography
                sx={{
                  fontWeight: "bolder",
                  fontSize: "1.3rem",
                  color: "#E77A50",
                  height: "100%",
                  display: "flex",
                  alignItems: "center"
                }}
              >
                Sec-40 Noida
              </Typography>
              <Typography
                sx={{
                  fontSize: "0.9rem",
                  color: "#666666",
                  mt: "-4px"
                }}
                variant="subtitle2"
              >
                Store Name
              </Typography>
            </Box>
          </Grid>

          {/* Advance Balance */}
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                backgroundColor: "#FFF3ED",
                borderRadius: "18px",
                p: 2
              }}
            >
              <Typography
                sx={{
                  fontWeight: "bolder",
                  fontSize: "1.3rem",
                  color: "#E77A50",
                  height: "100%",
                  display: "flex",
                  alignItems: "center"
                }}
              >
                0
              </Typography>
              <Typography
                sx={{
                  fontSize: "0.9rem",
                  color: "#666666",
                  mt: "-4px"
                }}
                variant="subtitle2"
              >
                Advance Balance
              </Typography>
            </Box>
          </Grid>

          {/* Amount + Reason */}
          <Grid item xs={12} md={6}>
            <InputTextMui
              label={"Amount"}
              labelProps={{
                fontWeight: "bold",
                color: "black",
                fontFamily: "Plus Jakarta Sans"
              }}
              placeholder={"Enter Amount"}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <InputTextMui
              label={"Reason"}
              labelProps={{
                fontWeight: "bold",
                color: "black",
                fontFamily: "Plus Jakarta Sans"
              }}
              placeholder={"Enter the reason for adjust"}
            />
          </Grid>

          {/* Payment Mode + Date */}
          <Grid item xs={12} md={6}>
            <InputLabel>
              <Typography
                sx={{
                  fontWeight: "bold",
                  color: "black",
                  fontFamily: "Plus Jakarta Sans"
                }}
              >
                Payment Mode
              </Typography>
            </InputLabel>
            <CustomSelectNew
              options={paymentTypeList}
              defaultValue={"UPI"}
              value={paymentType}
              handleChange={e => {
                setPaymentType(e.target.value);
              }}
              isRadio
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <InputLabel>
              <Typography
                sx={{
                  fontWeight: "bold",
                  color: "black",
                  fontFamily: "Plus Jakarta Sans"
                }}
              >
                Date
              </Typography>
            </InputLabel>
            <CustomDatePicker
              value={adjustDate}
              // iconProps={{
              //   icon: <img src={CakeIcon} />
              // }}
              maxDate={new Date()}
              onChange={newValue =>
                setAdjustDate(moment(newValue).format("YYYY-MM-DD"))
              }
              inputFormat="DD-MM-YYYY"
            />
          </Grid>

          {/* Adjust Button */}
          <Grid item xs={12} textAlign="right">
            <ButtonMui
              buttonType="primary"
              sx={{
                fontFamily: "Plus Jakarta Sans",
                fontWeight: "bold",
                minWidth: "10rem"
              }}
            >
              Adjust
            </ButtonMui>
          </Grid>
        </Grid>
      </Box>
    </Stack>
  );
};

export default CustomerAdvanceAdjustment;
