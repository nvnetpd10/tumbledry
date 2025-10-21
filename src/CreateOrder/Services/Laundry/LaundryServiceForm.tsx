import React, { useEffect, useState } from "react";
import ServiceForm from "../../Common/ServiceForm";
import ServiceFormExtraFields from "../../Common/ServiceFormExtraFields";
import { laundryServiceJson, services } from "../../orderData";
import {
  CircularProgress,
  Container,
  Stack,
  Typography,
  Box
} from "@mui/material";
import { makeStyles, useTheme } from "@material-ui/core";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import { UserPlus, Plus, CaretRight } from "@phosphor-icons/react";
import { LAUNDRYSERVICEFORM, SERVICESLUG } from "@saleor/CreateOrder/constant";
import useCheckout from "@saleor/hooks/useCheckout";
import { globalFonts } from "@saleor/theme";
import useFormValidate from "@saleor/hooks/useFormValidate";

const useStyles = makeStyles(
  theme => ({
    box: {
      border: "1px solid rgba(231, 122, 80, 1)",
      borderRadius: 12,
      padding: "12px 16px !important",
      marginBottom: "1rem",
      background: "rgba(231, 122, 80, 0.1)",
      [theme.breakpoints.down("sm")]: {
        padding: "12px 16px !important"
      }
    },
    topup: {}
  }),
  { name: "laundry-service-form" }
);
const LaundryServiceForm = ({
  selectedSublines,
  showCategory,
  setShowCategory
}) => {
  const classes = useStyles();
  const {
    serviceData,
    addToCart,
    checkoutCartLoading,
    selectedService,
    checkoutLines
  } = useCheckout();
  const [openExtraForm, setOpenExtraForm] = useState(false);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const formStructure = LAUNDRYSERVICEFORM?.reduce((acc, curr) => {
    acc[`${curr?.field}`] = "";
    return acc;
  }, {});
  const [formState, setFormState] = useState(formStructure);
  const [extras, setExtras] = useState({
    key: "",
    value: ""
  });
  const theme = useTheme();

  useEffect(() => {
    setFormState(formStructure);
  }, [selectedService?.subService]);

  const getLaundryService =
    serviceData?.serviceUnits &&
    serviceData?.serviceUnits?.edges &&
    serviceData?.serviceUnits?.edges?.find(
      (item: any) => item?.node?.id === selectedService?.primary
    );

  const getLaundrySubService =
    getLaundryService?.node?.children &&
    getLaundryService?.node?.children?.edges &&
    getLaundryService?.node?.children?.edges?.find(
      (item: any) => item?.node?.id === selectedService?.subService
    );

  const laundryProductData =
    getLaundrySubService &&
    getLaundrySubService?.node?.category?.products?.edges &&
    getLaundrySubService?.node?.category?.products?.edges[0];

  const carpetVariantData = laundryProductData?.node?.variants[0] || {};
  const variantId = carpetVariantData?.id || null;
  const isAdding = selectedVariant === variantId;

  const handleFormChange = (e, form) => {
    const value = e.target.value;
    const updateFormState = { ...formState };
    updateFormState[`${form?.field}`] = value;
    if (value >= 0) {
      setFormState(updateFormState);
    }
  };

  const afterATC = () => {
    setSelectedVariant(null);
    setOpenExtraForm(false);
    setFormState(formStructure);
    setExtras({
      key: "",
      value: ""
    });
  };

  const { errors, validate } = useFormValidate(formState, [
    { key: "Weight", title: "Weight" },
    { key: "Price", title: "Price" },
    { key: "No of Garments", title: "No of Garments" }
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const formValues = formState;
    const lines = [
      {
        variantId,
        quantity: 1,
        bulkLineInput: {
          weight: formValues["Weight"] * 1000, // converting kg to gram
          pricePerUnitWeight: formValues["Price"],
          sublinesQuantity: formValues["No of Garments"]
        }
      }
    ];
    setSelectedVariant(variantId);
    addToCart(lines, selectedService?.subServiceSlug, extras, afterATC);
  };

  return (
    <Container maxWidth="md" className={classes.box}>
      <Typography
        sx={{
          fontSize: "20px",
          fontWeight: 700,
          lineHeight: 1.5,
          fontFamily: `${globalFonts.jkarta}`,
          marginBottom: "1rem"
        }}
      >
        Order Details
      </Typography>
      <form onSubmit={handleSubmit} autoComplete="off">
        <Stack direction="column" spacing={2}>
          <ServiceForm
            formData={laundryServiceJson}
            formState={formState}
            handleFormChange={handleFormChange}
            formErrors={errors}
          />
          {openExtraForm ? (
            <ServiceFormExtraFields setExtraFormData={setExtras} />
          ) : (
            <></>
          )}
          {!openExtraForm ? (
            <Stack
              className={classes.topup}
              direction="row"
              sx={{
                alignItems: "center",
                cursor: "pointer",
                justifyContent: "flex-end",
                gap: "12px"
              }}
            >
              <Stack
                direction="row"
                onClick={() => {
                  setOpenExtraForm(true);
                }}
              >
                <Plus size={20} color={theme.palette.primary.main} />
                <Typography
                  variant="body1"
                  sx={{
                    fontSize: 14,
                    fontWeight: 600,
                    fontFamily: `${globalFonts.poppins}`,
                    lineHeight: "1.5",
                    color: theme.palette.primary.main
                  }}
                >
                  Add On
                </Typography>
              </Stack>

              {showCategory && (
                <Stack
                  direction="row"
                  onClick={() => setShowCategory(showCategory)}
                  sx={{
                    alignItems: "center",
                    padding: "12px",
                    borderRadius: "12px",
                    border: "1px solid rgba(0, 0, 0, 0.1)",
                    backgroundColor: "rgba(255, 255, 255, 1)",
                    gap: "12px"
                  }}
                >
                  <Plus size={20} color={theme.palette.primary.main} />
                  <Typography
                    variant="body1"
                    sx={{
                      fontSize: 14,
                      fontWeight: 600,
                      fontFamily: `${globalFonts.poppins}`,
                      lineHeight: "1.5",
                      color: theme.palette.primary.main
                    }}
                  >
                    Add Garments(
                    {selectedSublines?.reduce(
                      (acc, item) => acc + (item.quantity || 0),
                      0
                    )}
                    /
                    {
                      checkoutLines[selectedService.subServiceSlug][0]
                        .subQuantity
                    }
                    )
                  </Typography>
                  <CaretRight size={20} color={theme.palette.primary.main} />
                </Stack>
              )}
            </Stack>
          ) : (
            <></>
          )}
          <ButtonMui
            sx={{ color: "#FFF", fontSize: "14px", fontWeight: 500 }}
            buttonType="primary"
            type="submit"
            disabled={isAdding && checkoutCartLoading}
            fullWidth
          >
            {isAdding && checkoutCartLoading ? (
              <CircularProgress
                sx={{
                  color: "#FFF",
                  "& svg": { margin: "0 !important" }
                }}
                size={20}
              />
            ) : (
              <>Add to Cart</>
            )}
          </ButtonMui>
        </Stack>
      </form>
    </Container>
  );
};

export default LaundryServiceForm;
