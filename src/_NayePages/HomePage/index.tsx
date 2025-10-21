import React, { useState, useEffect } from "react";
import useUser from "@saleor/hooks/useUser";
import { useLazyQuery } from "react-apollo";
import { Grid } from "@mui/material";
import { Box } from "@mui/material";
import Carousel from "./Components/Carousel/Carousel";
import { DigitalLead } from "./Components/Graphs/DigitalLead";
import MidCards from "./Components/MidCards/MidCards";
import ActionableInfo from "./Components/SideCards/ActionableInfo";
import ProfileCard from "./Components/SideCards/ProfileCard";
import Reviews from "./Components/SideCards/ReviewsCard";
import RepeatCustomers from "./Components/Tables/RepeatCustomers";
import TopCards from "./Components/TopCards/TopCards";
import PickupConversion from "./Components/Graphs/PickupConversionChart";
import CustomDatePicker from "@saleor/components/CustomDatePicker/CustomDatePicker";
import HomeHeader from "./Components/HomeHeader/HomeHeader";
import moment from "moment-timezone";
import CustomerMigrationModal from "./Components/CustomerMigrationModal/CustomerMigrationModal";
import { searchMigratedCustomer } from "./queries";
import { useRequestOtp } from "./mutations";
import OtpVerificationModal from "./Components/OtpVerificationModal/OtpVerificationModal";
import { useIntl } from "react-intl";
import useNotifier from "@saleor/hooks/useNotifier";

const HomePage = () => {
  const { store } = useUser();
  const intl = useIntl();
  const notify = useNotifier();
  const [date, setDate] = useState<string>(
    moment(new Date()).format("YYYY-MM-DD")
  );
  const [customerMigrationModal, setCustomerMigrationModal] = useState<boolean>(
    false
  );
  const [otpModal, setOtpModal] = useState<boolean>(false);
  const [customerData, setCustomerData] = useState({
    openOrder: "",
    userId: "",
    phone: ""
  });

  const [
    migratedCustomer,
    { data: migratedCustomerData, loading: migratedCustomerLoading }
  ] = useLazyQuery(searchMigratedCustomer, {
    fetchPolicy: "network-only",
    nextFetchPolicy: "network-only"
  });
  
  const [requestOtp, { loading: requestOtpLoading }] = useRequestOtp({
    onCompleted: (data: any) => {
      const errors = data?.requestOtp?.otpErrors;
      if (errors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: errors[0].message,
            id: "customer_create_fail"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: data?.requestOtp?.message,
            description: "OTP Send Successfully",
            id: "otp_send_success"
          })
        });
        setCustomerMigrationModal(false);
        setOtpModal(true);
      }
    },
    onError: (err: any) => {
      console.error("Customer Create Error: ", err);
    }
  });

  function customerMigrationModalHandler() {
    setCustomerMigrationModal(prev => !prev);
  }

  function otpModalHandler() {
    setOtpModal(prev => !prev);
  }

  const handleDateChange = newDate => {
    setDate(moment(newDate).format("YYYY-MM-DD"));
  };

  useEffect(() => {
    if (
      migratedCustomerData?.searchMigratedCustomer?.user &&
      !migratedCustomerLoading &&
      migratedCustomerData?.searchMigratedCustomer?.user?.client?.id !=
        store?.id
    ) {
      customerMigrationModalHandler();
      setCustomerData(prev => ({
        ...prev,
        userId: migratedCustomerData?.searchMigratedCustomer?.user?.id,
        phone: migratedCustomerData?.searchMigratedCustomer?.user?.phone,
        openOrder: migratedCustomerData?.searchMigratedCustomer?.openOrder
      }));
    }
  }, [
    migratedCustomerData?.searchMigratedCustomer?.user,
    migratedCustomerLoading
  ]);

  return (
    <>
      <Grid container spacing={1}>
        {/* great section */}
        <Grid
          item
          md={9}
          xs={12}
          sm={12}
          gap={2}
          sx={{ paddingTop: "0px !important", paddingLeft: "8px !important" }}
        >
          <CustomDatePicker
            value={date}
            label={"Select Date"}
            onChange={handleDateChange}
            componentsProps={{
              actionBar: {
                actions: []
              }
            }}
            inputProps={{
              readOnly: true
            }}
            InputLabelProps={{
              shrink: true
            }}
            inputFormat="DD-MM-YYYY"
            clearable
            maxDate={moment().format("YYYY-MM-DD")}
          />
          <HomeHeader migratedCustomer={migratedCustomer} />
          <Box sx={{ marginTop: "1rem", width: "12rem" }}>
            {/* <CustomDatePicker
              value={date}
              label={"Select Date"}
              onChange={handleDateChange}
              componentsProps={{
                actionBar: {
                  actions: []
                }
              }}
              inputProps={{
                readOnly: true
              }}
              InputLabelProps={{
                shrink: true
              }}
              inputFormat="DD-MM-YYYY"
              clearable
              maxDate={moment().format("YYYY-MM-DD")}
            /> */}
          </Box>
          <TopCards date={date} />
          <MidCards date={date} />
          <Grid container spacing={2} mb={2}>
            <Grid item xs={12} sm={12} lg={4.5}>
              <PickupConversion date={date} />
            </Grid>
            <Grid item xs={12} sm={12} lg={7.5}>
              <RepeatCustomers date={date} />
            </Grid>
          </Grid>
          <DigitalLead date={date} />
          <Carousel />
        </Grid>

        <Grid
          item
          md={3}
          sm={12}
          xs={12}
          sx={{ padding: { md: "0rem !important" } }}
        >
          <Grid
            container
            alignContent={"flex-start"}
            sx={{
              position: "relative",
              backgroundColor: "white",
              height: "100%", // Change to auto for better responsiveness
              right: { md: "-1.5rem", lg: "-1.8rem", sm: "0" },
              top: { md: "0rem" },
              padding: 1,
              display: { xs: "none", sm: "flex" }
            }}
            rowSpacing={1}
          >
            <Grid
              item
              xs={12}
              sm={6}
              md={12}
              sx={{ height: "fit-content", padding: "0.5rem" }}
            >
              <ActionableInfo isDrawerOpen={false} date={date} />
            </Grid>
            <Grid
              item
              xs={12}
              sm={6}
              md={12}
              sx={{ height: "fit-content", padding: "0.5rem" }}
            >
              <Reviews />
            </Grid>
            <Grid
              item
              xs={12}
              sm={6}
              md={12}
              sx={{ height: "fit-content", padding: "0.5rem" }}
            >
              <ProfileCard />
            </Grid>
          </Grid>
        </Grid>
      </Grid>
      <CustomerMigrationModal
        open={customerMigrationModal}
        handleClose={customerMigrationModalHandler}
        customerData={customerData}
        requestOtp={requestOtp}
        requestOtpLoading={requestOtpLoading}
      />
      <OtpVerificationModal
        title="OTP Verification"
        otpModal={otpModal}
        otpLength={6}
        otpModalHandler={otpModalHandler}
        customerData={customerData}
        resendOtp={requestOtp}
      />
    </>
  );
};

export default HomePage;
