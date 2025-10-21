import { makeStyles } from "@material-ui/core/styles";
import { Box, Grid, IconButton, Stack, Typography } from "@mui/material";
import { ArrowFatLeft } from "@phosphor-icons/react";
import LoginLoading from "@saleor/auth/components/LoginLoading/LoginLoading";
import { FormSpacer } from "@saleor/components/FormSpacer";
import useNavigator from "@saleor/hooks/useNavigator";
import useNotifier from "@saleor/hooks/useNotifier";
import NotFound from "@saleor/NotFound";
import moment from "moment-timezone";
import React, { useEffect } from "react";
import { useIntl } from "react-intl";
import { useHistory, useParams } from "react-router";

import { PackageTypesEnum } from "../../types/globalTypes";
import { PackageTypes } from "../constants";
import { usePackages } from "../queries";

// Styling
const useStyles = makeStyles(
  theme => ({
    container: {
      padding: theme.spacing(3),
      backgroundColor: theme.palette.background.paper,
      height: "100%",
      borderRadius: theme.shape.borderRadius,
      boxShadow: theme.shadows[3],
      marginTop: theme.spacing(5),
      [theme.breakpoints.down("sm")]: {
        padding: theme.spacing(2)
      }
    },
    header: {
      marginBottom: theme.spacing(3),
      fontSize: "1.5rem",
      [theme.breakpoints.down("sm")]: {
        fontSize: "1.25rem"
      }
    },
    detailItem: {
      marginBottom: theme.spacing(1),
      [theme.breakpoints.down("sm")]: {
        fontSize: "0.875rem"
      }
    }
  }),
  { name: "ViewPackage" }
);

const ViewPackage = () => {
  const classes = useStyles();
  const { id: packageId } = useParams<{ id: string }>();
  const notify = useNotifier();
  const intl = useIntl();
  const navigate = useNavigator();
  const history = useHistory();

  const {
    data: packagesList,
    loading: packagesListLoading,
    error: packagesListError
  } = usePackages({
    displayLoader: true,
    variables: {
      first: 1,
      filter: { id: packageId }
    },
    skip: !packageId,
    onError: err => {
      const errorObj = (() => {
        const jsonStr = err.message.replace(/^GraphQL error:\s*/, "");
        return jsonStr.startsWith("{") ? JSON.parse(jsonStr || "{}") : {};
      })();

      const errorMessage = errorObj?.id?.[0]?.message || "Package fetch failed";

      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: errorMessage,
          description: "GraphQL fetch error",
          id: "package_list_fetch_fail"
        })
      });
    }
  });

  const packageDetails = packagesList?.packages?.edges?.[0]?.node ?? null;

  useEffect(() => {
    window.history.pushState(null, "", window.location.href);
    const handlePopState = () => history.replace("/packages");
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [history]);

  const handleNavigatePackage = () => navigate("/packages");

  const renderCommonDetails = () => (
    <>
      <Typography>
        <strong>Package Name:</strong> {packageDetails?.name}
      </Typography>
      <Typography>
        <strong>Package Description:</strong>{" "}
        {packageDetails.description || "No Description"}
      </Typography>
      <Typography>
        <strong>Package Amount:</strong>{" "}
        {packageDetails.purchaseAmount
          ? `₹${packageDetails.purchaseAmount}`
          : "NA"}
      </Typography>
      <Typography>
        <strong>Package Package Credit Amount:</strong>{" "}
        {packageDetails.amount ? `₹${packageDetails.amount}` : "NA"}
      </Typography>
      {![
        PackageTypesEnum.MULTI_SERVICE,
        PackageTypesEnum.SERVICE,
        PackageTypesEnum.GARMENT
      ].includes(packageDetails.packageType) && (
        <Typography>
          <strong>Package Discount Percent:</strong>{" "}
          {packageDetails.disountPercent
            ? `${packageDetails.disountPercent}%`
            : "NA"}
        </Typography>
      )}
      <Typography className={classes.detailItem}>
        <strong>Sold To:</strong> {packageDetails.activeCustomers || 0}{" "}
        Customers
      </Typography>
    </>
  );

  const renderRightDetails = () => (
    <>
      <Typography className={classes.detailItem}>
        <strong>Active:</strong> {packageDetails.isActive ? "Yes" : "No"}
      </Typography>
      <Typography>
        <strong>Validity:</strong>{" "}
        {moment(packageDetails.validity).isValid()
          ? moment(packageDetails.validity).format("DD-MM-YYYY")
          : "Unlimited"}
      </Typography>
      <Typography>
        <strong>Availability on Stores:</strong>{" "}
        {packageDetails.availableFor?.totalCount || "All"}{" "}
        {packageDetails.availableFor?.totalCount == 1 ? "Store" : "Stores"}
      </Typography>
      {packageDetails.packageType === PackageTypesEnum.DEFAULT && (
        <Typography>
          <strong>Popular:</strong> {packageDetails.isPopular ? "Yes" : "No"}
        </Typography>
      )}
    </>
  );
  const renderExtraDetails = () => {
    switch (packageDetails.packageType) {
      case PackageTypesEnum.GARMENT:
        return (
          <>
            <Typography>
              <strong>Number of Garment(s):</strong>{" "}
              {packageDetails.numberOfGarments ?? "NA"}
            </Typography>
            <Typography>
              <strong>Package Garment(s):</strong>{" "}
              {packageDetails.validGarments?.edges?.length > 0
                ? packageDetails.validGarments.edges
                    .map(({ node }) => node.name)
                    .join(", ")
                : "No Garments"}
            </Typography>
          </>
        );
      case PackageTypesEnum.SERVICE:
      case PackageTypesEnum.MULTI_SERVICE:
        return (
          <>
            <Typography>
              <strong>Package Service(s):</strong>{" "}
              {packageDetails.validServices?.edges?.length
                ? packageDetails.validServices.edges
                    .map(({ node }) => node.validServices.name)
                    .join(", ")
                : "No Services"}
            </Typography>
            {packageDetails.validServices?.edges?.length > 0 &&
              packageDetails.validServices.edges.map(({ node }) => (
                <Typography>
                  <strong>{`Package Discount Percent for ${node.validServices?.name}:`}</strong>{" "}
                  {node.discountPercent}%
                </Typography>
              ))}
          </>
        );
      case PackageTypesEnum.DISCOUNT_AND_SERVICE:
        return (
          <Typography>
            <strong>Free Service:</strong> {packageDetails.freeService?.name}
          </Typography>
        );
      case PackageTypesEnum.DISCOUNT_AND_VOUCHER:
      case PackageTypesEnum.UNPAID:
        return (
          <>
            <Typography>
              <strong>Voucher Name:</strong> {packageDetails.voucherName}
            </Typography>
            <Typography>
              <strong>Voucher Value:</strong> {packageDetails.voucherValue}
            </Typography>
          </>
        );
      default:
        return null;
    }
  };

  if (packagesListLoading || !packagesList) {
    return <LoginLoading />;
  }
  if (packagesListError || !packageDetails) {
    return <NotFound />;
  }

  return (
    <div>
      <Typography variant="h5" className={classes.header}>
        <button
          onClick={handleNavigatePackage}
          style={{ all: "unset", cursor: "pointer", marginRight: "5px" }}
        >
          Packages
        </button>
        › View Package
      </Typography>

      {/* <IconButton onClick={handleNavigatePackage}>
          <ArrowFatLeft size={32} weight="fill" />
        </IconButton> */}

      <Box className={classes.container}>
        <Grid container spacing={2}>
          <Grid item md={8} xs={12}>
            <Stack spacing={2}>
              <Typography className={classes.detailItem}>
                <strong>Package Type:</strong>{" "}
                {PackageTypes[packageDetails.packageType]}
              </Typography>
              {renderCommonDetails()}
              {renderExtraDetails()}
            </Stack>
          </Grid>
          <Grid item md={4} xs={12}>
            <Stack spacing={2}>{renderRightDetails()}</Stack>
          </Grid>
        </Grid>
      </Box>
    </div>
  );
};

export default ViewPackage;
