import { makeStyles } from "@material-ui/core";
import { useTheme } from "@material-ui/core";
import { Box, Button, Stack, Typography } from "@mui/material";
import AutoCompleteSearchBar from "@saleor/components/AutoCompleteSearchBar/AutoCompleteSearchBar";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import CustomDatePicker from "@saleor/components/CustomDatePicker/CustomDatePicker";
import CustomSelect from "@saleor/components/CustomSelect/CustomSelect";
import DialogMui from "@saleor/components/DialogMui/DialogMui";
import InputTextMui from "@saleor/components/InputTextMui/InputTextMui";
import SelectStore from "@saleor/components/SelectStore/SelectStore";
import useUser from "@saleor/hooks/useUser.ts";
import { isUserAdmin } from "@saleor/misc";
import React, { useState } from "react";
import { useParams } from "react-router";
import { useHistory } from "react-router";

import { StoreRevive, StoreSuspend, StoreTermination } from "../StoreActions";
import InvoiceSummary from "./InvoiceSummary";

const useStyles = makeStyles(
  theme => ({
    searchBar: {
      maxWidth: 500,
      marginBottom: 10,
      marginLeft: 0,
      "& input": {
        height: "0.8rem"
      }
    }
  }),
  {
    name: "SubscriptionDetails"
  }
);

const SubscriptionDetials = () => {
  const theme = useTheme();
  const classes = useStyles();
  const history = useHistory();

  // const { actionType } = useParams<{actionType?:string}>();
  const { user } = useUser();
  const isAdmin = isUserAdmin(user) || false;
  const [openTerminateDialog, setOpenTerminateDialog] = useState(false);
  const [openSuspendDialog, setOpenSuspendDialog] = useState(false);
  const [openRenewDialog, setOpenRenewDialog] = useState(false);
  // const [storeName, setStoreName] = useState("Store A");

  const storeList = ["Store A", "Store B", "Store C", "Store D"];
  const [selectedStore, setSelectedStore] = useState(storeList[0]);
  const [date, setDate] = useState<string | null>(null);

  const handleSuspendClose = () => {
    setOpenSuspendDialog(false);
  };

  const handleSuspendOpen = () => {
    setOpenSuspendDialog(true);
  };

  const handleTerminateOpen = () => {
    setOpenTerminateDialog(true);
  };

  const handleTerminateClose = () => {
    setOpenTerminateDialog(false);
  };

  const handleRenewOpen = () => {
    setOpenRenewDialog(true);
  };

  const handleRenewClose = () => {
    setOpenRenewDialog(false);
  };

  const storeDetails = [
    { label: "Name", value: `${selectedStore}` },
    { label: "Store Code", value: "T123" },
    ...(isAdmin ? [{ label: "Store Live on", value: "01 Jan 2023" }] : []),
    { label: "Store Address", value: "Dummy Location" },
    { label: "Bill Address", value: "Dummy Billing Address" }
  ];

  const billingDetails = [
    { label: "Plan Name", value: "Dummy Annually" },
    { label: "Rate", value: "15000" },
    { label: "Discount", value: "0" },
    { label: "Amount", value: "15000" },
    { label: "TAX", value: "18%" },
    { label: "Total Amount", value: "17700" },
    { label: "Next Billing Date", value: "01 July 2024" },
    { label: "Payment Status", value: "Due" },
    { label: "Billing Cycle", value: "Quarterly" }
  ];

  return (
    <>
      <Box>
        <Typography
          sx={{
            fontSize: "0.9rem",
            fontWeight: 500,
            marginBottom: "0.8rem",
            fontFamily: "Inter"
          }}
        >
          Store Management {`>`} Subscription details
        </Typography>
        <Box sx={{ paddingBottom: "1rem" }}>
          <AutoCompleteSearchBar
            options={["T123", "T124", "T125", "T126"]}
            label="Search by store code or subscription id Placeholder"
          />
        </Box>
        <Stack
          direction={"row"}
          justifyContent={"space-between"}
          sx={{ [theme.breakpoints.down("sm")]: { flexDirection: "column" } }}
        >
          {/* {!isAdmin ? (
            <>
              <div style={{ visibility: "hidden" }}>{` `}</div>
            </>
          ) : (
            <SelectStore
              selectedStore={selectedStore}
              setSelectedStore={setSelectedStore}
            />
          )} */}
          <Stack
            alignItems={"center"}
            sx={{
              margin: "1.5rem 0 0.5rem",
              [theme.breakpoints.down("sm")]: { maxWidth: "15rem" }
            }}
          >
            <CustomDatePicker
              value={date} // Bind the value to the `formData`
              onChange={newValue => {
                setDate(newValue);
              }}
              label="DD-MM-YYY"
              inputFormat="DD-MM-YYYY" // Specify the desired date format
              renderInput={params => (
                <InputTextMui
                  {...params}
                  placeholder="Joined In"
                  variant="outlined"
                  fullWidth
                />
              )}
            />
          </Stack>
        </Stack>
        <Stack
          direction={"row"}
          justifyContent={"space-between"}
          sx={{ [theme.breakpoints.down("sm")]: { flexDirection: "column" } }}
        >
          <Stack direction={"column"}>
            <Typography
              sx={{
                fontSize: "1.5rem",
                fontWeight: 500,
                fontFamily: "Inter",
                marginBottom: "0.8rem"
              }}
            >
              {selectedStore}
            </Typography>
            <Typography
              sx={{
                fontSize: "1.2rem",
                fontWeight: 500,
                marginBottom: "0.8rem",
                fontFamily: "Inter"
              }}
            >
              Subscription Status: (CANCELLED)
            </Typography>
          </Stack>
          <Stack
            direction={"row"}
            gap={"0.3rem"}
            sx={{
              [theme.breakpoints.down("sm")]: {
                flexDirection: "column",
                paddingX: "10rem",
                marginBottom: "0.8rem"
              },
              [theme.breakpoints.down(545)]: {
                flexDirection: "column",
                paddingX: "2rem",
                marginBottom: "0.8rem"
              },
              paddingY: "1.5rem"
            }}
          >
            <ButtonMui sx={{ color: "#fff" }} buttonType={"primary"}>
              + Export
            </ButtonMui>
            {!isAdmin ? (
              //   <ButtonMui
              //    sx={{ color: "#fff"  }}
              //    buttonType={"primary"}
              //    onClick={handleRenewOpen}
              //   >
              //   Renew Subscription
              //  </ButtonMui>
              <></>
            ) : (
              <>
                <ButtonMui
                  sx={{ color: "#fff" }}
                  buttonType={"primary"}
                  onClick={handleRenewOpen}
                >
                  Renew Subscription
                </ButtonMui>
                <ButtonMui
                  sx={{ color: "#fff" }}
                  buttonType={"primary"}
                  onClick={handleSuspendOpen}
                >
                  Suspend Store
                </ButtonMui>
                <ButtonMui
                  sx={{ color: "#fff" }}
                  buttonType={"primary"}
                  onClick={handleTerminateOpen}
                >
                  Terminate Store
                </ButtonMui>
              </>
            )}
          </Stack>
        </Stack>

        <Box display={"flex"} flexDirection={"column"} gap={"2rem"}>
          <Box
            display={"flex"}
            flexDirection={"column"}
            gap={"1rem"}
            sx={{
              border: "1px solid rgba(220, 223, 228, 1)",
              backgroundColor: "rgba(220, 223, 228, 0.2)",
              height: "12rem",
              padding: "1rem",
              borderRadius: "1rem"
            }}
          >
            <Typography
              sx={{
                textDecoration: "underline",
                fontFamily: "Inter",
                fontWeight: 500,
                marginBottom: "0.5rem"
              }}
            >
              Overview
            </Typography>
            <Box
              sx={{
                display: "flex",
                overflowX: "auto",
                gap: "1rem",
                paddingBottom: "2rem",
                [theme.breakpoints.up("lg")]: {
                  overflowX: "hidden",
                  justifyContent: "space-between"
                }
              }}
            >
              {storeDetails.map((item, index) => (
                <Stack key={index}>
                  <Typography
                    sx={{
                      fontSize: "1rem",
                      fontWeight: 400,
                      fontFamily: "Inter",
                      whiteSpace: "nowrap",
                      marginBottom: "1rem"
                    }}
                  >
                    {item.label}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "1.3rem",
                      fontWeight: 400,
                      fontFamily: "Inter",
                      whiteSpace: "nowrap",
                      textDecoration:
                        item.label === "Store Code" ? "underline" : "none",
                      cursor:
                        item.label === "Store Code" ? "pointer" : "default"
                    }}
                    onClick={
                      item.label === "Store Code"
                        ? () => {
                            history.push("/master-data/store-Information");
                          }
                        : undefined
                    }
                  >
                    {item.value}
                  </Typography>
                </Stack>
              ))}
            </Box>
          </Box>
          <Box
            display={"flex"}
            flexDirection={"column"}
            gap={"1rem"}
            sx={{
              border: "1px solid rgba(220, 223, 228, 1)",
              backgroundColor: "rgba(220, 223, 228, 0.2)",
              height: "12rem",
              padding: "1rem",
              borderRadius: "1rem"
            }}
          >
            <Typography
              sx={{
                textDecoration: "underline",
                fontFamily: "Inter",
                fontWeight: 500,
                marginBottom: "0.5rem"
              }}
            >
              Subscription Plan Details
            </Typography>
            <Box
              sx={{
                display: "flex",
                overflowX: "auto",
                gap: "1rem",
                paddingBottom: "2rem",
                [theme.breakpoints.up("lg")]: {
                  overflowX: "hidden",
                  justifyContent: "space-between"
                }
              }}
            >
              {billingDetails.map((item, index) => (
                <Stack key={index}>
                  <Typography
                    sx={{
                      fontSize: "1rem",
                      fontWeight: 400,
                      fontFamily: "Inter",
                      whiteSpace: "nowrap",
                      marginBottom: "1rem"
                    }}
                  >
                    {item.label}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "1.3rem",
                      fontWeight: 400,
                      fontFamily: "Inter",
                      whiteSpace: "nowrap"
                    }}
                  >
                    {item.value}
                  </Typography>
                </Stack>
              ))}
            </Box>
          </Box>
          <Box
            display={"flex"}
            flexDirection={"column"}
            gap={"1rem"}
            sx={{
              border: "1px solid rgba(220, 223, 228, 1)",
              backgroundColor: "rgba(220, 223, 228, 0.2)",
              height: "18rem",
              padding: "1rem",
              borderRadius: "1rem"
            }}
          >
            <Typography
              sx={{
                textDecoration: "underline",
                fontFamily: "Inter",
                fontWeight: 500,
                marginBottom: "0.5rem"
              }}
            >
              Invoice Summary
            </Typography>
            <InvoiceSummary />
          </Box>
        </Box>

        <DialogMui openDialog={openRenewDialog} onClose={handleRenewClose}>
          <StoreRevive
            handleClose={handleRenewClose}
            storeCode={selectedStore}
          />
        </DialogMui>

        <DialogMui openDialog={openSuspendDialog} onClose={handleSuspendClose}>
          <StoreSuspend
            handleClose={handleSuspendClose}
            storeCode={selectedStore}
          />
        </DialogMui>

        <DialogMui
          openDialog={openTerminateDialog}
          onClose={handleTerminateClose}
        >
          <StoreTermination
            handleClose={handleTerminateClose}
            storeCode={selectedStore}
          />
        </DialogMui>
      </Box>
    </>
  );
};

export default SubscriptionDetials;
