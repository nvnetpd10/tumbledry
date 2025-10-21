import React, { useState } from "react";
import ServiceForm from "../../Common/ServiceForm";
import { services } from "../../orderData";
import { CircularProgress, Container, Stack, Typography } from "@mui/material";
import ServiceFormExtraFields from "../../Common/ServiceFormExtraFields";
import { makeStyles, useTheme } from "@material-ui/core";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import { Plus } from "@phosphor-icons/react";
import { parse as parseQs } from "qs";
import { globalFonts } from "@saleor/theme";
import {
  CARPET_SERVICE,
  CarpetAreaKey,
  CarpetAreaPriceKey,
  CarpetBreadthKey,
  CarpetLengthKey,
  CARPETSERVICEFORM,
  SERVICESLUG
} from "../../constant";
import useCheckout from "@saleor/hooks/useCheckout";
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
const CarpetServiceForm = () => {
  const classes = useStyles();
  const [openExtraForm, setOpenExtraForm] = useState<boolean>(false);
  const { serviceData, addToCart, checkoutCartLoading } = useCheckout();
  const [selectedVariant, setSelectedVariant] = useState(null);
  const formStructure = CARPETSERVICEFORM?.reduce((acc, curr) => {
    acc[`${curr?.field}`] = "";
    return acc;
  }, {});
  const [formState, setFormState] = useState(formStructure);
  const [extras, setExtras] = useState({
    key: "",
    value: ""
  });
  const [errors, setErrors] = useState({});
  const { validate } = useFormValidate(formState, [
    { key: CarpetLengthKey, title: "Length" },
    { key: CarpetBreadthKey, title: "Breadth" }
  ]);
  const getCarpetFromService =
    serviceData?.serviceUnits &&
    serviceData?.serviceUnits?.edges &&
    serviceData?.serviceUnits?.edges?.find(
      (item: any) => item?.node?.category?.slug === CARPET_SERVICE
    );

  const theme = useTheme();

  const carpetProductData =
    getCarpetFromService &&
    getCarpetFromService?.node?.category?.products?.edges &&
    getCarpetFromService?.node?.category?.products?.edges[0];

  const carpetVariantData = carpetProductData?.node?.variants[0] || {};
  const variantId = carpetVariantData?.id || null;
  const isAdding = selectedVariant === variantId;

  const handleFormChange = (e, form) => {
    const value = e.target.value;
    const updateFormState = { ...formState };
    updateFormState[`${form?.field}`] = value;
    if (updateFormState[CarpetLengthKey] && updateFormState[CarpetBreadthKey]) {
      updateFormState["Area"] =
        updateFormState[CarpetLengthKey] * updateFormState[CarpetBreadthKey];
    }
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    const price = Number(formState["Price/Sq.ft"]);

    const formValues = formState;
    const lineDimensionInput: any = {
      areaSquare: formValues[CarpetAreaKey],
      pricePerArea: formValues[CarpetAreaPriceKey]
    };

    if (formValues[CarpetLengthKey]) {
      lineDimensionInput.length = formValues[CarpetLengthKey];
    }
    if (formValues[CarpetBreadthKey]) {
      lineDimensionInput.breadth = formValues[CarpetBreadthKey];
    }

    const lines = [
      {
        variantId,
        quantity: 1,
        lineDimensionInput
      }
    ];
    setSelectedVariant(variantId);
    addToCart(lines, SERVICESLUG.CARPET, extras, afterATC);
  };

  const clearFormError = field => {
    setErrors(prev => ({ ...prev, [field]: undefined }));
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
            formData={CARPETSERVICEFORM}
            formState={formState}
            handleFormChange={handleFormChange}
            formErrors={errors}
            clearFormError={clearFormError}
          />
          <Typography sx={{ fontSize: "12px" }}>
            {" "}
            <span style={{ fontWeight: 700 }}>Dimensions</span> - Provide
            measurement to compute the final price
          </Typography>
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
                <Plus size={18} color={theme.palette.primary.main} />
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

export default CarpetServiceForm;
