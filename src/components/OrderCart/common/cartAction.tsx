import { Box, Stack, Typography } from "@mui/material";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import CustomDialogMui from "@saleor/components/CustomDialogMui/CustomDialogMui";
import CustomLoader from "@saleor/components/CustomLoader/CustomLoader";
import React, { useState, useEffect } from "react";
import { PencilSimpleLine } from "@phosphor-icons/react";
import {
  useTopUpServices,
  useBrands
} from "@saleor/containers/CheckoutState/queries";
import useCheckout from "@saleor/hooks/useCheckout";
import useRouter from "use-react-router";

const cartActions = ({ openDialog, handleClose, serviceSlug, item }) => {
  const {
    checkoutLines,
    createAddOn,
    createAddOnLoading,
    deleteAddOn,
    deleteAddOnLoading,
    addExtraDataLoading,
    addExtraData
  } = useCheckout();
  const { history, location } = useRouter();

  const [topUpServiceState, setTopUpServiceState] = useState({});
  const [loadingDeleteId, setLoadingDeleteId] = useState(null);

  const serviceId =
    checkoutLines?.[serviceSlug]?.[0]?.service?.parentServices?.[0]?.id ||
    checkoutLines?.[serviceSlug]?.[0]?.service?.id ||
    null;

  const servicePrice = checkoutLines?.[serviceSlug]?.[0].addOns;
  const selectedLineId = openDialog?.lineId;
  const serviceLines = checkoutLines?.[serviceSlug] || [];
  const selectedLine = serviceLines.find(line => line.id === selectedLineId);

  const [description, setDescription] = useState(
    selectedLine?.extraData?.find(obj => obj?.key === "defect_description")
      ?.value || ""
  );

  useEffect(() => {
    const newDescription =
      selectedLine?.extraData?.find(obj => obj?.key === "defect_description")
        ?.value || "";
    setDescription(newDescription);
  }, [selectedLine]);

  // const handleSaveAddOns = async () => {
  //   const addOnsToSend = allAddOns
  //     .map(service => {
  //       const value = Number(topUpServiceState?.[service.name] ?? 0);
  //       if (service.id && !isNaN(value) && value > 0) {
  //         return {
  //           addOnVariantId: service.id,
  //           price: value
  //         };
  //       }
  //       return null;
  //     })
  //     .filter(Boolean);

  //   if (addOnsToSend.length > 0) {
  //     await createAddOn({
  //       variables: {
  //         input: {
  //           checkoutLineId: selectedLine?.id,
  //           addOns: addOnsToSend
  //         }
  //       }
  //     });
  //   }
  //   if (
  //     description.trim() &&
  //     description !==
  //       (selectedLine?.extraData?.find(obj => obj?.key === "defect_description")
  //         ?.value || "")
  //   ) {
  //     await addExtraData({
  //       variables: {
  //         checkoutLineId: selectedLine?.id,
  //         input: [
  //           {
  //             key: "defect_description",
  //             value: description
  //           }
  //         ]
  //       }
  //     });
  //   }
  //   handleClose();
  // };

  const handleSaveAddOns = async () => {
    const addOnsToSend = allAddOns
      .map(service => {
        const value = Number(topUpServiceState?.[service.name] ?? 0);
        if (service.id && !isNaN(value) && value > 0) {
          return {
            addOnVariantId: service.id,
            price: value
          };
        }
        return null;
      })
      .filter(Boolean);

    const addOnsToDelete = allAddOns
      .filter(service => {
        const value = Number(topUpServiceState?.[service.name] ?? 0);
        const matchedAddOn = selectedLine?.addOns?.find(
          addOn => addOn.childLine?.variant?.id === service.id
        );
        return value === 0 && matchedAddOn;
      })
      .map(
        service =>
          selectedLine.addOns.find(
            addOn => addOn.childLine?.variant?.id === service.id
          ).id
      );

    if (addOnsToSend.length > 0) {
      await createAddOn({
        variables: {
          input: {
            checkoutLineId: selectedLine?.id,
            addOns: addOnsToSend
          }
        }
      });
    }

    for (const addOnId of addOnsToDelete) {
      await deleteAddOn({
        variables: {
          id: addOnId
        }
      });
    }

    if (
      description.trim() &&
      description !==
        (selectedLine?.extraData?.find(obj => obj?.key === "defect_description")
          ?.value || "")
    ) {
      await addExtraData({
        variables: {
          checkoutLineId: selectedLine?.id,
          input: [
            {
              key: "defect_description",
              value: description
            }
          ]
        }
      });
    }

    handleClose();
  };
  function arrayToObject(array) {
    return array?.reduce((acc, curr) => {
      acc[curr?.name] = curr?.price?.amount;
      return acc;
    }, {});
  }

  const handleEditClick = () => {
    history.push(
      `${location.pathname}/${item.id}/${serviceSlug}${location.search}`
    );
  };

  const brandList = selectedLine?.extraData?.find(d => d.key === "brand")
    ?.value;
  const colorList = selectedLine?.extraData?.find(d => d.key === "color")
    ?.value;
  const brands = brandList ? JSON.parse(brandList) : [];
  const colors = colorList ? JSON.parse(colorList) : [];

  const topUpServicesUpdated = servicePrice?.map(addOn => {
    return {
      id: addOn?.childLine?.variant?.id,
      name: addOn?.childLine?.variant?.name,
      price: {
        amount: addOn?.childLine?.linePrice?.amount
      }
    };
  });

  // console.log(checkoutLines, "checkoutLines");

  // console.log(brandsData, "brandsData");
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
    topUpServicesData?.serviceUnits?.edges?.[0]?.node?.topUpService || [];

  const allAddOns = topUpServices;

  useEffect(() => {
    setTopUpServiceState(
      allAddOns?.reduce((acc, curr) => {
        const matchedAddOn = selectedLine?.addOns?.find(
          addOn => addOn.childLine?.variant?.id === curr.id
        );
        acc[curr.name] = matchedAddOn
          ? matchedAddOn.childLine?.linePrice?.amount ?? 0
          : 0;
        return acc;
      }, {})
    );
  }, [selectedLine, allAddOns]);

  const handleAddOnChange = async service => {
    const value = Number(topUpServiceState?.[service.name] ?? 0);
    const variantId = service.id;

    if (!variantId || isNaN(value)) return;

    if (value > 0) {
      await createAddOn({
        variables: {
          input: {
            checkoutLineId: selectedLine?.id,
            addOns: [
              {
                addOnVariantId: variantId,
                price: value
              }
            ]
          }
        }
      });
    } else {
      const existingAddOn = selectedLine?.addOns?.find(
        addOn => addOn?.childLine?.variant?.id === variantId
      );

      if (existingAddOn) {
        await deleteAddOn({
          variables: {
            checkoutLineId: selectedLine?.id,
            addOnLineId: existingAddOn?.childLine?.id
          }
        });
      }
    }
  };

  const handleAddOnDelete = async addOnId => {
    setLoadingDeleteId(addOnId);
    try {
      await deleteAddOn({
        variables: {
          id: addOnId
        }
      });
    } finally {
      setLoadingDeleteId(null);
    }
  };
  const ConfirmationDialog = {
    title: (
      <Typography
        variant="h5"
        sx={{
          fontWeight: 600
        }}
      >
        Your Add Ons
      </Typography>
    ),
    content() {
      return (
        <Box>
          <Box
            sx={{
              width: "100%",
              border: "1px solid rgba(0, 0, 0, 0.1)",
              borderRadius: "12px"
            }}
          >
            <Box
              sx={{
                padding: "12px 15px"
              }}
            >
              <Typography
                sx={{
                  fontWeight: 600,
                  fontSize: 16,
                  marginLeft: "7px",
                  mb: 2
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
                    my: 2
                  }}
                >
                  <CustomLoader size={30} />
                </Box>
              ) : (
                <Box>
                  {allAddOns.map(service => {
                    const matchedAddOn = selectedLine?.addOns?.find(
                      addOn => addOn.childLine?.variant?.id === service.id
                    );
                    const value = matchedAddOn
                      ? matchedAddOn.childLine?.linePrice?.amount ?? 0
                      : 0;

                    return (
                      <Stack
                        key={service.id}
                        direction="row"
                        alignItems="center"
                        justifyContent="space-between"
                        sx={{
                          mb: 1,
                          px: 1
                        }}
                      >
                        <Typography sx={{ fontSize: 15, color: "#6C757D" }}>
                          {service.name}
                        </Typography>
                        <input
                          type="number"
                          min={0}
                          value={topUpServiceState[service.name] ?? 0}
                          onChange={e => {
                            const val = e.target.value;
                            if (/^\d{0,10}$/.test(val)) {
                              setTopUpServiceState(prev => ({
                                ...prev,
                                [service.name]: val
                              }));
                            }
                          }}
                          onKeyDown={e => {
                            if (e.key === "Enter") {
                              handleAddOnChange(service);
                            }
                          }}
                          // onChange={async e => {
                          //   const newValue = e.target.value;
                          //   setTopUpServiceState(prev => ({
                          //     ...prev,
                          //     [service.name]: newValue
                          //   }));

                          //   // If value is 0, delete the addOn if it exists
                          //   if (Number(newValue) === 0) {
                          //     const matchedAddOn = selectedLine?.addOns?.find(
                          //       addOn =>
                          //         addOn.childLine?.variant?.id === service.id
                          //     );
                          //     if (matchedAddOn) {
                          //       await handleAddOnDelete(matchedAddOn.id);
                          //     }
                          //   }
                          // }}
                          style={{
                            width: 73,
                            borderRadius: "12px",
                            border: "1px solid #ddd",
                            textAlign: "start",
                            padding: "10px",
                            color: "#000",
                            fontWeight: 700
                          }}
                        />
                      </Stack>
                    );
                  })}
                </Box>
              )}{" "}
            </Box>
            {/* Defect/Description */}
            {description !== undefined && (
              <Box sx={{ padding: "12px 15px" }}>
                <Typography sx={{ fontWeight: 600, fontSize: 15, mb: 1 }}>
                  Defect/Description
                  <Box
                    component="span"
                    sx={{
                      ml: 1,
                      display: "inline-flex",
                      verticalAlign: "middle",
                      cursor: "pointer"
                    }}
                    onClick={handleEditClick}
                  >
                    <PencilSimpleLine size={16} />
                  </Box>
                </Typography>
                <textarea
                  style={{
                    width: "100%",
                    borderRadius: 12,
                    border: "1px solid rgba(0, 0, 0, 0.2)",
                    padding: "10px",
                    color: "#6C757D",
                    fontFamily: "Roboto, Helvetica, Arial, sans-serif"
                  }}
                  placeholder="Enter Here"
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                />
              </Box>
            )}

            {/* Brand */}
            {brands.length > 0 && (
              <Box sx={{ padding: "12px 15px" }}>
                <Typography sx={{ fontWeight: 600, fontSize: 15, mb: 1 }}>
                  Brand
                  <Box
                    component="span"
                    sx={{
                      ml: 1,
                      display: "inline-flex",
                      verticalAlign: "middle",
                      cursor: "pointer"
                    }}
                    onClick={handleEditClick}
                  >
                    <PencilSimpleLine size={16} />
                  </Box>
                </Typography>
                <Box sx={{ display: "flex", gap: 1 }}>
                  {brands.map((brand, idx) => (
                    <Box
                      key={brand}
                      sx={{
                        fontSize: 13,
                        fontWeight: 500,
                        borderRadius: 15,
                        border: "1px solid rgba(0, 0, 0, 0.1)",
                        padding: "6px 12px",
                        backgroundColor: "#ffffff",
                        color: "#727272"
                      }}
                    >
                      {brand}
                    </Box>
                  ))}
                </Box>
              </Box>
            )}

            {/* Colors */}
            {colors.length > 0 && (
              <Box sx={{ padding: "12px 15px" }}>
                <Typography sx={{ fontWeight: 600, fontSize: 15, mb: 1 }}>
                  Colors
                  <Box
                    component="span"
                    sx={{
                      ml: 1,
                      display: "inline-flex",
                      verticalAlign: "middle",
                      cursor: "pointer"
                    }}
                    onClick={handleEditClick}
                  >
                    <PencilSimpleLine size={16} />
                  </Box>
                </Typography>
                <Box sx={{ display: "flex", gap: 1 }}>
                  {colors.map((color, idx) => (
                    <Box
                      key={color}
                      sx={{
                        width: 24,
                        height: 24,
                        borderRadius: "50%",
                        background: color,
                        border: "1px solid #e0e0e0"
                      }}
                    />
                  ))}
                </Box>
              </Box>
            )}
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              mt: "1rem"
            }}
          >
            <Stack
              direction="row"
              alignItems="center"
              sx={{ width: { xs: "50%", sm: "25%" } }}
            >
              <ButtonMui
                onClick={handleSaveAddOns}
                fullWidth
                buttonType={"primary"}
                sx={{
                  height: "50px",
                  fontSize: {
                    xs: "0.7rem",
                    sm: "1rem"
                  }
                }}
                disabled={
                  addExtraDataLoading ||
                  createAddOnLoading ||
                  deleteAddOnLoading
                }
              >
                Save Add ons
              </ButtonMui>
            </Stack>
          </Box>
        </Box>
      );
    },
    actions() {}
  };

  const renderDialogProps = () => {
    switch (openDialog?.dialog) {
      case "confirmation":
        return ConfirmationDialog;
      default:
        return {
          title: null,
          content(openDialog) {
            return null;
          },
          actions(openDialog) {
            return null;
          }
        };
    }
  };

  return (
    <>
      <CustomDialogMui
        open={openDialog?.enable}
        actions={renderDialogProps().actions(openDialog)}
        title={renderDialogProps().title}
        handleClose={handleClose}
        sx={{
          "& .MuiDialog-paper": {
            minWidth: "50%"
          },
          "& .MuiDialogContent-root": { maxHeight: "max-content" }
        }}
      >
        {renderDialogProps().content(openDialog)}
      </CustomDialogMui>
    </>
  );
};

export default cartActions;
