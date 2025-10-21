import React, { useEffect, useState } from "react";
import { makeStyles } from "@material-ui/core";
import {
  Container,
  Box,
  Typography,
  styled,
  OutlinedInput,
  Grid,
  CircularProgress
} from "@mui/material";
import { CoatHanger, Control, CaretDown, Plus } from "@phosphor-icons/react";
import ShirtFoldSvg from "../../_assets/svgIcons/ShirtFoldSvg";
import ExpressDeliverySvg from "../../_assets/svgIcons/ExpressDeliverySvg";
import ButtonMui from "../../components/ButtonMui/ButtonMui";
import TshirtSvg from "../../_assets/svgIcons/TshirtSvg";
import StainRemovalSvg from "../../_assets/svgIcons/StainRemovalSvg";
import SpotCleaningSvg from "../../_assets/svgIcons/SpotCleaningSvg";
import StrachingShirtSvg from "../../_assets/svgIcons/StrachingShirtSvg";
import { services } from "../orderData";
import { SERVICESLUG } from "../constant";
import useCheckout from "@saleor/hooks/useCheckout";
import { useTopUpServices } from "@saleor/containers/CheckoutState/queries";
import { globalFonts } from "@saleor/theme.ts";

const useStyles = makeStyles(
  theme => ({
    box: {
      border: "2px solid rgba(220, 223, 228, 1)",
      borderRadius: 12,
      padding: "0.8rem",
      backgroundColor: "#F1F1F1"

      // padding: "2rem 1rem !important",
    },
    InputContainer: {
      overflow: "hidden",
      position: "relative",
      width: "100% !important",
      borderRadius: "0.7rem",
      minHeight: "2.6rem",
      border: "2px solid rgba(220, 223, 228, 1)"
    },
    divider: {
      position: "absolute",
      height: "1rem",
      top: "11px",
      borderRight: "2px solid",
      right: "38%",
      color: "#E5E7EB",
      zIndex: 4
    }
  }),
  { name: "TopUpPackagingType" }
);

const InputTextOutlined = styled(OutlinedInput)({
  "& input": {
    boxShadow: "none",
    textTransform: "none",
    fontSize: "0.8rem",
    lineHeight: 1.5,
    fontWeight: "bold",
    // borderRadius: "16px",
    padding: "8px 12px 10px 1rem",
    marginLeft: "1rem",
    color: "#6B7280",
    "&:active": {
      boxShadow: "none",
      borderColor: "#000",
      border: "none"
    },
    "&:focus": {
      boxShadow: "unset",
      border: "none"
    }
  },
  "& .MuiOutlinedInput-notchedOutline": {
    borderColor: "transparent"
    // borderColor: "rgba(220, 223, 228, 1)",
    //  borderRadius: "0.9rem",
  },
  "&:hover .MuiOutlinedInput-notchedOutline": {
    borderColor: "transparent"
  },
  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
    borderColor: "transparent"
    // borderColor: "rgba(220, 223, 228, 1)",
    //  borderRadius: "0.9rem", // Focused border color
  },
  "&.MuiOutlinedInput-root": {
    // boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
    borderRadius: "0 0.5rem 0.5rem 0",
    position: "absolute",
    right: 0,
    width: "40%",
    minHeight: "2.5rem",
    backgroundColor: "white",
    fontSize: { xs: "0.5rem", sm: "0.9rem" }
    // border: "1px solid red"
  },
  "&:hover": {
    border: "none"
    // boxShadow: "0px 2px 6px rgba(0, 0, 0, 0.15)" // Slightly stronger shadow on hover
  },
  "&.Mui-focused": {
    // boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.2)" // Stronger shadow when focused
  },
  "& input::-webkit-outer-spin-button": {
    WebkitAppearance: "none",
    margin: 0
  },
  "& input::-webkit-inner-spin-button": {
    WebkitAppearance: "none",
    margin: 0
  },
  "& input[type='number']": {
    MozAppearance: "textfield"
  }
});

const InputOutlinedMui = ({
  initialValue,
  children,
  handleAddOnClick,
  loading,
  buttonDisabled = false,
  ...props
}) => {
  const classes = useStyles();

  return (
    <Box className={classes.InputContainer}>
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          padding: "0.7rem 0.3rem 0.6rem 0.8rem",
          width: "60%",
          backgroundColor: "#FEF7ED",
          borderRadius: "0.5rem 0rem 0rem 0.5rem",
          height: "2.6rem",
          fontSize: { xs: "0.7rem", lg: "0.8rem" }
        }}
      >
        {children}
      </Box>
      <Box className={classes.divider}></Box>
      {/* <Box
        sx={{
          position: "absolute",
          display: "flex",
          flexDirection: "column",
          top: "1.9rem",
          right: "0.8rem",
          cursor: "pointer",
          zIndex: 2,
        }}
      >
        <ButtonMui
          buttonType="primary"
          onClick={handleAddOnClick}
          disabled={buttonDisabled}
        >
          {loading ? (
            <CircularProgress
              sx={{ color: "#FFF", "& svg": { margin: "0 !important" } }}
              size={20}
            />
          ) : (
            <Plus size={20} />
          )}
        </ButtonMui>
      </Box> */}
      {/* <Typography
        sx={{
          fontSize: 15,
          fontWeight: 500,
          textAlign: "start",
          marginBottom: "3px"
        }}
        variant="body2"
      >
        {props?.name}
      </Typography> */}
      <InputTextOutlined {...props} />
    </Box>
  );
};

function arrayToObject(array) {
  return array?.reduce((acc, curr) => {
    acc[curr?.name] = curr?.price?.amount;
    return acc;
  }, {});
}

const validNumberInputRegex = /^\d{0,10}$/;

const TopUpPackagingType = ({ productId, serviceSlug }) => {
  const { checkoutLines, createAddOn } = useCheckout();
  const classes = useStyles();

  const serviceId =
    checkoutLines?.[serviceSlug]?.[0]?.service?.parentServices?.[0]?.id ||
    checkoutLines?.[serviceSlug]?.[0]?.service?.id ||
    null;

  const servicePrice = checkoutLines?.[serviceSlug]?.[0].addOns;

  const topUpServicesUpdated = servicePrice?.map(addOn => {
    return {
      id: addOn?.childLine?.variant?.id,
      name: addOn?.childLine?.variant?.name,
      price: {
        amount: addOn?.childLine?.linePrice?.amount
      }
    };
  });

  const {
    data: topUpServicesData,
    loading: topUpServiceLoading
  } = useTopUpServices({
    displayLoader: true,
    skip: !serviceId,
    variables: {
      first: 100,
      filter: {
        id: serviceId
      }
    },
    onCompleted: data => {
      const topUpServices = data?.serviceUnits?.edges?.[0]?.node?.topUpService;
      const updatedMap = new Map();

      topUpServices?.forEach(service => {
        updatedMap.set(service.id, service);
      });

      topUpServicesUpdated?.forEach(updated => {
        updatedMap.set(updated.id, updated);
      });

      const mergedTopUpServices = Array.from(updatedMap.values());

      const defaultTopUpServiceStateValue = arrayToObject(mergedTopUpServices);

      setTopUpServiceState(defaultTopUpServiceStateValue);
    }
  });

  const topUpServices =
    topUpServicesData?.serviceUnits?.edges?.[0]?.node?.topUpService;

  const packagingTypes = topUpServices?.filter(
    obj =>
      obj?.name?.toLowerCase() === "fold" ||
      obj?.name?.toLowerCase() === "hanger"
  );

  const otherTopUpServices = topUpServices?.filter(
    obj =>
      obj?.name?.toLowerCase() !== "fold" &&
      obj?.name?.toLowerCase() !== "hanger"
  );

  const [topUpServiceState, setTopUpServiceState] = useState({});
  const [loadingService, setLoadingService] = useState<string | null>(null);

  const selectedLine = checkoutLines[serviceSlug].find(
    item => item.id === productId
  );

  const handleAddOnClick = async (topUpServicePrice?, topUpServiceName?) => {
    const topUpServiceId = topUpServices?.find(
      item => item?.name === topUpServiceName
    )?.id;

    let addOns = [];

    setLoadingService(topUpServiceName || "loading");

    if (topUpServicePrice && topUpServiceId) {
      try {
        await createAddOn({
          variables: {
            input: {
              checkoutLineId: selectedLine?.id,
              addOns: [
                {
                  addOnVariantId: topUpServiceId,
                  price: topUpServicePrice
                }
              ]
            }
          }
        });
      } finally {
        setLoadingService(null);
      }
    } else {
      const allServices = [
        ...(packagingTypes || []),
        ...(otherTopUpServices || [])
      ];
      addOns = allServices
        ?.map(service => {
          const price = topUpServiceState?.[service?.name];
          const id = topUpServices?.find(item => item?.name === service?.name)
            ?.id;

          if (price && !isNaN(Number(price)) && id) {
            return {
              addOnVariantId: id,
              price: Number(price)
            };
          }
          return null;
        })
        .filter(Boolean);

      try {
        await createAddOn({
          variables: {
            input: {
              checkoutLineId: selectedLine?.id,
              addOns
            }
          }
        });
      } finally {
        setLoadingService(null);
      }
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      {packagingTypes && packagingTypes.length > 0 && (
        <Box className={classes.box}>
          <Typography
            sx={{
              fontSize: { xs: 16 },
              fontWeight: 600,
              fontFamily: `${globalFonts.poppins} !important`,
              textAlign: "left"
            }}
          >
            Packaging Types
          </Typography>
          {topUpServiceLoading ? (
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                marginY: 2
              }}
            >
              <CircularProgress
                sx={{ color: "#000000", "& svg": { margin: "0 !important" } }}
                size={30}
              />
            </Box>
          ) : (
            <Box sx={{ marginTop: 1 }}>
              <Grid container spacing={{ xs: 1, sm: 1.5 }}>
                {packagingTypes?.map(service => (
                  <Grid item xs={12} sm={5} md={5}>
                    <InputOutlinedMui
                      // name={service?.name}
                      fullWidth
                      initialValue={service?.price?.amount}
                      value={topUpServiceState?.[service?.name] ?? ""}
                      onChange={e => {
                        const newValue = e.target.value;
                        if (validNumberInputRegex.test(newValue)) {
                          setTopUpServiceState(prev => ({
                            ...prev,
                            [service?.name]: newValue
                          }));
                        }
                      }}
                      onKeyDown={e => {
                        if (
                          e.key === "Enter" &&
                          topUpServiceState?.[service?.name] &&
                          !isNaN(Number(topUpServiceState?.[service?.name]))
                        ) {
                          handleAddOnClick(
                            topUpServiceState?.[service?.name],
                            service?.name
                          );
                        }
                      }}
                      handleAddOnClick={() => {
                        handleAddOnClick(
                          topUpServiceState?.[service?.name],
                          service?.name
                        );
                      }}
                      buttonDisabled={
                        !topUpServiceState?.[service?.name] ||
                        isNaN(Number(topUpServiceState?.[service?.name]))
                      }
                      loading={loadingService === service?.name}
                    >
                      {/* <ExpressDeliverySvg /> */}
                      {service.name}
                    </InputOutlinedMui>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}
        </Box>
      )}
      {otherTopUpServices && otherTopUpServices.length > 0 && (
        <Box className={classes.box}>
          <Typography
            sx={{
              fontSize: { xs: 16 },
              fontWeight: 600,
              fontFamily: `${globalFonts.poppins} !important`,
              textAlign: "left",
              marginBottom: "0.7rem"
            }}
          >
            Top-Up Services
          </Typography>

          {topUpServiceLoading ? (
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                marginY: 2
              }}
            >
              <CircularProgress
                sx={{ color: "#000000", "& svg": { margin: "0 !important" } }}
                size={30}
              />
            </Box>
          ) : (
            <Grid container spacing={{ xs: 1, sm: 1.5 }} sx={{ marginTop: 1 }}>
              {otherTopUpServices?.map(service => (
                <Grid item xs={12} sm={6} md={4}>
                  <InputOutlinedMui
                    // name={service?.name}
                    fullWidth
                    initialValue={service?.price?.amount}
                    value={topUpServiceState?.[service?.name] ?? ""}
                    onChange={e => {
                      const newValue = e.target.value;
                      if (validNumberInputRegex.test(newValue)) {
                        setTopUpServiceState(() => ({
                          ...topUpServiceState,
                          [service.name]: newValue
                        }));
                      }
                    }}
                    onKeyDown={e => {
                      if (
                        e.key === "Enter" &&
                        topUpServiceState?.[service?.name] &&
                        !isNaN(Number(topUpServiceState?.[service?.name]))
                      ) {
                        handleAddOnClick(
                          topUpServiceState?.[service?.name],
                          service?.name
                        );
                      }
                    }}
                    handleAddOnClick={() => {
                      handleAddOnClick(
                        topUpServiceState?.[service?.name],
                        service?.name
                      );
                    }}
                    buttonDisabled={
                      !topUpServiceState?.[service?.name] ||
                      isNaN(Number(topUpServiceState?.[service?.name]))
                    }
                    loading={loadingService === service?.name}
                  >
                    {service.name}
                    {/* <ExpressDeliverySvg /> */}
                  </InputOutlinedMui>
                </Grid>
              ))}
            </Grid>
          )}
        </Box>
      )}
      <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
        <ButtonMui
          buttonType="primary"
          sx={{ borderRadius: "0.7rem", padding: "0.5rem 1rem" }}
          onClick={handleAddOnClick}
          disabled={loadingService === "loading"}
        >
          <Typography
            sx={{
              fontSize: "0.9rem",
              fontWeight: 500,
              fontFamily: `${globalFonts.poppins} !important`
            }}
          >
            Save Items
          </Typography>
        </ButtonMui>
      </Box>
    </Box>
  );
};

export default TopUpPackagingType;
