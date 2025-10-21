// File: CurtainServiceForm.tsx
import React, { useState } from "react";
import {
  Container,
  Stack,
  Typography,
  CircularProgress,
  Box,
  Button
} from "@mui/material";
import { makeStyles } from "@material-ui/core";
// import ButtonMui from "../../../components/ButtonMui/ButtonMui";
import { CaretRight, Plus } from "@phosphor-icons/react";
import CustomSelectNew from "@saleor/components/CustomSelect/CustomSelectNew";
import ServiceForm from "../../Common/ServiceForm";
import ServiceFormExtraFields from "../../Common/ServiceFormExtraFields";
import useCheckout from "@saleor/hooks/useCheckout";
import useNotifier from "@saleor/hooks/useNotifier";
import ButtonMui from "@saleor/components/ButtonMui";

import {
  CURTAIN_SERVICE,
  CURTAIN_DOOR,
  CURTAIN_WINDOW,
  WidthKey,
  CarpetLengthKey,
  NumberOfPanel,
  PricePerPanel,
  SERVICESLUG
} from "../../constant";

const useStyles = makeStyles(
  theme => ({
    box: {
      // border: "1px solid #E77A50",
      // borderRadius: 16,
      // padding: "2rem 1rem 1rem 1rem !important",
      marginBottom: "2rem"
      // backgroundColor: "#E77A501A"
    },
    topup: {
      // border: "1px solid rgba(60, 66, 66, 1)",
      // borderRadius: 8,
      // padding: "2px 12px 2px 4px",
      display: "flex",
      gap: "0.5rem",
      alignItems: "center"
    }
  }),
  { name: "laundry-service-form" }
);

const CurtainServiceForm = ({
  formServiceJson,
  title
  // productName,
  // setProductName,
  // curtainOption
}) => {
  const classes = useStyles();
  const notify = useNotifier();
  const { serviceData, addToCart, checkoutCartLoading } = useCheckout();
  // const [productName, setProductName] = React.useState(CURTAIN_DOOR);
  const curtainOption = [
    { key: "Curtain Door", value: CURTAIN_DOOR },
    { key: "Curtain Window", value: CURTAIN_WINDOW }
  ];

  const getCurtainFromService = serviceData?.serviceUnits?.edges?.find(
    item => item?.node?.category?.slug === CURTAIN_SERVICE
  );

  const curtainProductData =
    getCurtainFromService?.node?.category.products.edges?.[0];

  const [forms, setForms] = useState([
    {
      formState: formServiceJson?.reduce((acc, curr) => {
        acc[curr?.field] = "";
        return acc;
      }, {}),
      productName: CURTAIN_DOOR,
      openExtraForm: false,
      extras: { key: "", value: "" },
      selectedVariant: null
    }
  ]);

  const handleFormChange = (e, formField, formIndex) => {
    const updatedForms = [...forms];
    updatedForms[formIndex].formState[formField] = e.target.value;
    setForms(updatedForms);
  };

  const [hasAddedMoreForm, setHasAddedMoreForm] = useState(false);

  const handleAddMoreForm = () => {
    if (!hasAddedMoreForm) {
      setForms(prev => [
        ...prev,
        {
          formState: formServiceJson?.reduce((acc, curr) => {
            acc[curr?.field] = "";
            return acc;
          }, {}),
          productName: CURTAIN_DOOR,
          openExtraForm: false,
          extras: { key: "", value: "" },
          selectedVariant: null
        }
      ]);
      setHasAddedMoreForm(true);
    }
  };

  const handleProductNameChange = (formIndex, value) => {
    const updatedForms = [...forms];
    updatedForms[formIndex].productName = value;
    setForms(updatedForms);
  };

  return (
    <>
      {forms.map((form, index) => {
        const curtainVariantData = curtainProductData?.node?.variants?.find(
          item => item.sku === form.productName
        );
        const variantId = curtainVariantData?.id || null;

        const isAdding = form.selectedVariant === variantId;

        const handleSubmit = (formIndex, e) => {
          e.preventDefault();
          const currentForm = forms[formIndex];

          if (variantId) {
            const formValues = currentForm.formState;
            const lines = [
              {
                variantId,
                quantity: 1,
                lineDimensionInput: {
                  ...(formValues[CarpetLengthKey] && {
                    length: formValues[CarpetLengthKey]
                  }),
                  ...(formValues[WidthKey] && {
                    breadth: formValues[WidthKey]
                  }),
                  ...(formValues[PricePerPanel] && {
                    pricePerPanel: formValues[PricePerPanel]
                  }),
                  ...(formValues[NumberOfPanel] && {
                    numberOfPanels: formValues[NumberOfPanel]
                  })
                }
              }
            ];

            const updatedForms = [...forms];
            updatedForms[formIndex].selectedVariant = variantId;
            setForms(updatedForms);

            addToCart(lines, SERVICESLUG.CURTAIN, currentForm.extras, () => {
              const resetForms = [...forms];
              resetForms[formIndex] = {
                formState: formServiceJson.reduce((acc, curr) => {
                  acc[curr?.field] = "";
                  return acc;
                }, {}),
                productName: CURTAIN_DOOR,
                openExtraForm: false,
                extras: { key: "", value: "" },
                selectedVariant: null
              };
              setForms(resetForms);
            });
          } else {
            notify({ status: "error", text: "Garment does not exist" });
          }
        };

        return (
          <Container key={index} maxWidth="md" className={classes.box}>
            <form onSubmit={e => handleSubmit(index, e)} autoComplete="off">
              <Stack direction="column" spacing={2}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Typography variant="h6" fontWeight={"bold"}>
                    {index + 1}
                  </Typography>
                  <CustomSelectNew
                    fullWidth
                    options={curtainOption}
                    value={form.productName}
                    isRadio
                    handleChange={e => {
                      handleProductNameChange(index, e.target.value);
                    }}
                    disabled={false}
                    sx={{ background: "white" }}
                  />
                </Box>

                <ServiceForm
                  formData={formServiceJson}
                  formState={form.formState}
                  handleFormChange={(e, f) =>
                    handleFormChange(e, f?.field, index)
                  }
                />

                {form.openExtraForm ? (
                  <ServiceFormExtraFields
                    setExtraFormData={extras => {
                      const updated = [...forms];
                      updated[index].extras = extras;
                      setForms(updated);
                    }}
                  />
                ) : (
                  <></>
                )}

                {/* <Typography
                  sx={{
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    paddingTop: "1rem"
                  }}
                >
                  Dimensions - Provide measurement to compute the final price
                </Typography> */}

                <Box display="flex" justifyContent="flex-end" mt={2} gap={2}>
                  {!form.openExtraForm ? (
                    <Stack
                      className={classes.topup}
                      direction="row"
                      onClick={() => {
                        const updated = [...forms];
                        updated[index].openExtraForm = true;
                        setForms(updated);
                      }}
                      sx={{ cursor: "pointer" }}
                    >
                      <Typography
                        variant="body1"
                        color={"#E77A50"}
                        sx={{ fontSize: 14, fontWeight: 700 }}
                      >
                        Add On
                      </Typography>
                      <Plus size={15} weight="bold" color="#E77A50" />
                    </Stack>
                  ) : null}

                  {!hasAddedMoreForm && (
                    <ButtonMui
                      buttonType="secondary"
                      onClick={handleAddMoreForm}
                      sx={{
                        backgroundColor: "#fff",
                        color: "#E77A50",
                        fontSize: "14px",
                        fontWeight: "bold",
                        height: "36px",
                        display: "flex",
                        alignItems: "center",
                        gap: 1 // adds gap between text and icon
                      }}
                      disabled={hasAddedMoreForm}
                    >
                      Add More{" "}
                      <CaretRight
                        size={14}
                        color={hasAddedMoreForm ? "gray" : "#E77A50"}
                        weight="bold"
                      />
                    </ButtonMui>
                  )}
                </Box>

                <ButtonMui
                  sx={{ color: "#FFF", fontSize: "14px", fontWeight: 500 }}
                  buttonType="primary"
                  type="submit"
                  fullWidth
                  disabled={checkoutCartLoading && isAdding}
                >
                  {checkoutCartLoading && isAdding ? (
                    <CircularProgress
                      sx={{
                        color: "#FFF",
                        "& svg": { margin: "0 !important" }
                      }}
                      size={20}
                    />
                  ) : (
                    <>Add Curtain</>
                  )}
                </ButtonMui>
              </Stack>
            </form>
          </Container>
        );
      })}
    </>
  );
};

export default CurtainServiceForm;
