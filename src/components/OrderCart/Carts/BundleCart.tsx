import React, { useState, useRef, useEffect, FC } from "react";
import {
  Box,
  Stack,
  Typography,
  Grid,
  CircularProgress,
  Tooltip,
  IconButton
} from "@mui/material";
import {
  Minus,
  Plus,
  Trash,
  UserPlus,
  Camera,
  Info,
  XCircle,
  CoatHanger,
  ShirtFolded
} from "@phosphor-icons/react";
import { makeStyles } from "@material-ui/core";
import useRouter from "use-react-router";
import { SERVICESLUG } from "@saleor/CreateOrder/constant";
import { CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines } from "@saleor/containers/CheckoutState/types/CheckoutLinesUpdate";
import useCheckout from "@saleor/hooks/useCheckout";
import FileUpload from "@saleor/components/CustomFileUploadButton/CustomFileUploadButton";
import { IMAGEAUDIOENUM } from "../constant";
import InputTextMui from "@saleor/components/InputTextMui";
import { parseJson } from "@saleor/misc";
import { useTopUpServices } from "@saleor/containers/CheckoutState/queries";
import CartActions from "../common/cartAction";
import AddImage from "../common/AddImage";

interface BundleCartPropsTypes {
  item: CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines;
  index: number;
  serviceSlug: string;
}

const useStyles = makeStyles(
  theme => ({
    container: {
      backgroundColor: "rgba(239, 239, 239, 1)",
      borderRadius: "12px",
      padding: "12px",
      justifyContent: "space-between"
    },
    sublineContainer: {
      backgroundColor: "white",
      padding: "12px",
      borderRadius: "12px",
      gap: "12px",
      border: "1px solid rgba(0, 0, 0, 0.1)",
      boxShadow: "0px 4px 28px -2px rgba(0, 0, 0, 0.08)"
    },
    itemRow: {
      display: "flex",

      alignItems: "center",
      justifyContent: "space-between",
      padding: "8px 0",
      marginTop: 8,
      "&:last-child": {
        borderBottom: "none"
      }
    },
    itemDetails: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      width: "100%"
    },
    productImage: {
      height: 63,
      width: 63,
      borderRadius: "4px"
    },
    buttonGroup: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "4px",
      background: "rgba(246, 246, 246, 1)",
      borderRadius: 12,
      maxWidth: "60px",
      cursor: "pointer"
    },
    price: {
      color: "rgba(128, 125, 126, 1)"
      // fontFamily:"Inter !important"
    },
    itemActions: {
      display: "flex",
      alignItems: "center",
      gap: "16px" // Increased gap for proper alignment
    },
    topup: {
      color: "#E77A50"
    }
  }),
  { name: "StandardCart" }
);

const SubItemList = ({ subItem, index }) => {
  const classes = useStyles();
  // Track loading state per quantity index
  const [loadingStates, setLoadingStates] = useState<{
    [key: number]: boolean;
  }>({});
  const variant = subItem.childLine.variant || {};
  const name = variant.name || "";
  const categoryName = variant.product.garment.category.name || "";
  const quantity = subItem.childLine.quantity || 0;
  const { updateSublines, selectedService } = useCheckout();

  const afterAtc = (i: number) => {
    setLoadingStates(prev => ({ ...prev, [i]: false }));
  };

  const handleRemove = (i: number) => {
    setLoadingStates(prev => ({ ...prev, [i]: true }));
    const updatedQuantity = quantity - 1;
    updateSublines(
      [{ variantId: variant.id, quantity: updatedQuantity }],
      selectedService.subServiceSlug,
      true,
      () => afterAtc(i)
    );
  };

  const handleAdd = (i: number) => {
    setLoadingStates(prev => ({ ...prev, [i]: true }));
    updateSublines(
      [{ variantId: variant.id, quantity: 1 }],
      selectedService.subServiceSlug,
      false,
      () => afterAtc(i)
    );
  };

  return (
    <>
      {Array.from({ length: quantity }).map((_: unknown, i: number) => (
        <Grid container key={`${index}-${i}`} className={classes.container}>
          <Grid
            sx={{
              fontSize: "20px",
              fontWeight: 700,
              color: "rgba(50, 50, 50, 1)"
            }}
            item
            xs={3}
            sm={3}
            md={7}
          >
            {categoryName} -{name}
          </Grid>
          <Grid item sx={{ cursor: "pointer" }}></Grid>
          <Grid item sx={{ cursor: "pointer" }}>
            {loadingStates[i] ? (
              <CircularProgress size={15} sx={{ cursor: "pointer" }} />
            ) : (
              <Trash size={24} onClick={() => handleRemove(i)} />
            )}
          </Grid>
        </Grid>
      ))}
    </>
  );
};

const BundleCart: FC<BundleCartPropsTypes> = ({ item, index, serviceSlug }) => {
  const classes = useStyles();
  const { history, location } = useRouter();
  const {
    updateCart,
    uploadLineImageDelete,
    uploadLineImage,
    updateCartPriceAndDate,
    updateCheckoutLinePriceAndDateLoading,
    createAddOn,
    deleteAddOn,
    checkoutLines
  } = useCheckout();
  const [loader, setLoader] = useState(false);
  const uploadRef = useRef(null);
  const [selectedVariant, setSelectVariant] = useState(null);

  const [productPrice, setProductPrice] = useState<number>(0);
  const lineId = item.id;
  const sublines = item.sublines || [];
  const totalPrice = item.totalPrice.gross.amount;

  const [openDialog, setOpenDialog] = React.useState({
    enable: false,
    dialog: "",
    submit: () => {},
    closeDialog: () => {},
    message: null
  });

  const handleCloseDialog = () =>
    setOpenDialog({
      enable: false,
      dialog: "",
      submit: () => {},
      closeDialog: () => {},
      message: null
    });

  const [topUpServiceState, setTopUpServiceState] = useState({});
  const [imageDialogOpen, setImageDialogOpen] = useState(false);

  const [uploadFile, { loading: uploadFileLoading }] = uploadLineImage;
  const [
    uploadFileDelete,
    { loading: uploadFileDeleteLoading }
  ] = uploadLineImageDelete;

  const variantId = item?.variant?.id;
  const name = item?.variant?.name || item?.variant?.product?.name;
  const price = item?.pricePerWeight?.amount || 0;
  const image =
    (item?.variant?.images?.length && item?.variant?.images[0]?.url) || "";

  const alt =
    (item?.variant?.images?.length && item?.variant?.images[0]?.alt) || "";

  function arrayToObject(array) {
    return array?.reduce((acc, curr) => {
      acc[curr?.name] = curr?.price?.amount;
      return acc;
    }, {});
  }

  const handleFileChange = (files: any) => {
    const checkoutId = item?.id;
    setSelectVariant(variantId);
    if (checkoutId) {
      const inputFiles = files.map((item: any) => ({
        key: IMAGEAUDIOENUM.IMAGE,
        value: item?.fileUrl
      }));
      uploadFile({
        variables: {
          checkoutLineId: checkoutId,
          input: inputFiles
        }
      }).then(e => {
        setSelectVariant(null);
      });
    }
  };

  const [loadingDeleteId, setLoadingDeleteId] = useState<string | null>(null);

  const [addOnLoading, setAddOnLoading] = useState<"hanger" | "fold" | null>(
    null
  );

  const handleAddOnDelete = async (addOnId: string) => {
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

  const aferATC = () => {
    setSelectVariant(null);
  };

  const handleFileDelete = (id: string) => {
    if (id) {
      setSelectVariant(variantId);
      uploadFileDelete({
        variables: {
          extraDataId: id
        }
      }).then(e => {
        setSelectVariant(null);
      });
    }
  };

  const handleUpdatePrice = () => {
    if (
      price !== productPrice &&
      !updateCheckoutLinePriceAndDateLoading &&
      productPrice
    ) {
      updateCartPriceAndDate(item?.id, serviceSlug, productPrice);
    }
    if (!parseInt(String(productPrice))) {
      setProductPrice(price);
    }
  };

  const selectedFile =
    item.extraData && item.extraData.length
      ? item.extraData
          .filter((data: any) => data.key === "image")
          .map((data: any) => ({ url: data.value, id: data.id }))
      : [];

  const afterATC = () => {
    setLoader(false);
  };

  const handleRemove = () => {
    if (loader) return;
    setLoader(true);
    updateCart(variantId, 0, serviceSlug, lineId, afterATC);
  };

  const selectedBrands = item?.extraData?.some(obj => obj?.key === "brand")
    ? parseJson(item.extraData.find(item => item.key === "brand").value || [])
    : [];

  const selectedColors = item?.extraData?.some(obj => obj?.key === "color")
    ? parseJson(item.extraData.find(item => item.key === "color").value || [])
    : [];

  const isHangerSelected = !!item?.addOns?.some(
    addOn => addOn?.childLine?.variant?.name?.toLowerCase() === "hanger"
  );
  const isShirtSelected = !!item?.addOns?.some(
    addOn => addOn?.childLine?.variant?.name?.toLowerCase() === "fold"
  );

  const description = item?.extraData?.some(
    obj => obj?.key === "defect_description"
  )
    ? item.extraData.find(item => item.key === "defect_description").value || ""
    : "";

  const getAddOnIdByName = (name: string) => {
    const found = item?.addOns?.find(
      addOn =>
        addOn?.childLine?.variant?.name?.toLowerCase() === name.toLowerCase()
    );
    return found?.id || null;
  };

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

  const getPackagingPrice = (type: string) => {
    const found =
      packagingTypes?.find(
        obj => obj?.name?.toLowerCase() === type.toLowerCase()
      ) || {};
    return found?.price?.amount || 0;
  };
  // Helper to get id for a packaging type
  const getPackagingId = (type: string) => {
    const found =
      packagingTypes?.find(
        obj => obj?.name?.toLowerCase() === type.toLowerCase()
      ) || {};
    return found?.id || null;
  };

  const handleDirectAddOn = async (type: "fold" | "hanger") => {
    const price = getPackagingPrice(type);
    const id = getPackagingId(type);
    if (!id || !price) return;
    await createAddOn({
      variables: {
        input: {
          checkoutLineId: item.id,
          addOns: [
            {
              addOnVariantId: id,
              price: price
            }
          ]
        }
      }
    });
    // Optionally update UI state here if needed
  };

  const handleAddOnClick = () => {
    history.push(
      `${location.pathname}/${item.id}/${serviceSlug}${location.search}`
    );
  };

  const base = {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    height: 30,
    cursor: "pointer" as const,
    border: "1px solid #E5E7EB",
    backgroundColor: "#FFFFFF"
  };

  useEffect(() => {
    if (item) {
      setProductPrice(price);
    }
  }, [price]);

  const isAddOnPresent =
    (Array.isArray(item.addOns) && item.addOns.length > 0) ||
    (Array.isArray(item.extraData) &&
      item.extraData.some(
        data =>
          data.key === "color" ||
          data.key === "defect_description" ||
          data.key === "brand"
      ));

  const isExtraDataPresent =
    Array.isArray(item.extraData) &&
    item.extraData.some(data => data.key === "image");

  const isAdding = variantId === selectedVariant;

  const hangerClick = async () => {
    if (addOnLoading || topUpServiceLoading) return;
    setAddOnLoading("hanger");
    if (isHangerSelected) {
      const addOnId = getAddOnIdByName("hanger");
      if (addOnId) await handleAddOnDelete(addOnId);
    } else {
      await handleDirectAddOn("hanger");
    }
    setAddOnLoading(null);
  };

  const shirtClick = async () => {
    if (addOnLoading || topUpServiceLoading) return;
    setAddOnLoading("fold");
    if (isShirtSelected) {
      const addOnId = getAddOnIdByName("fold");
      if (addOnId) await handleAddOnDelete(addOnId);
    } else {
      await handleDirectAddOn("fold");
    }
    setAddOnLoading(null);
  };

  return (
    <Stack
      key={index}
      direction="column"
      spacing={1}
      sx={{
        backgroundColor: "rgba(239, 239, 239, 1)",
        borderRadius: "12px",
        padding: "12px"
      }}
    >
      <Box
        className={classes.itemRow}
        sx={{ position: "relative", margin: "relative", width: "100%" }}
      >
        {loader && (
          <Box
            sx={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              backgroundColor: "rgba(255, 255, 255, 0.7)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 1
            }}
          >
            <CircularProgress sx={{ color: "#000" }} size={24} />
          </Box>
        )}
        <Box className={classes.itemDetails}>
          <Stack
            direction={"row"}
            spacing={1}
            alignItems={"start"}
            sx={{ width: "100%" }}
          >
            <Box sx={{ width: "100%" }}>
              <Stack direction="row" spacing={1.5} sx={{ width: "100%" }}>
                <img
                  src={image}
                  alt={alt}
                  className={classes.productImage}
                  style={{ borderRadius: "4px" }}
                />
                <Stack
                  direction="column"
                  spacing={0}
                  sx={{
                    cursor: "pointer",
                    justifyContent: "space-between",
                    width: "100%"
                  }}
                >
                  <Typography sx={{ fontSize: 12, fontWeight: 700 }}>
                    {name}
                  </Typography>
                  {/* <Typography sx={{ fontSize: 12, fontWeight: 500 }}>
                    {item?.subQuantity} garments
                  </Typography>
                  <Typography sx={{ fontSize: 12, fontWeight: 500 }}>
                    {item?.weight?.value} {item?.weight?.unit}
                  </Typography> */}

                  <Stack
                    direction="row"
                    spacing={1}
                    alignItems={"center"}
                    justifyContent={"space-between"}
                  >
                    <Stack
                      sx={{ paddingTop: "0.3rem" }}
                      direction={"row"}
                      spacing={"0.4rem"}
                      alignItems={"center"}
                    >
                      <InputTextMui
                        disabled={updateCheckoutLinePriceAndDateLoading}
                        value={productPrice}
                        onChange={e => {
                          const newValue = e.target.value.replace(
                            /\D|(?<=\d{6})./g,
                            ""
                          );
                          setProductPrice(newValue);
                        }}
                        sx={{
                          width: "4.5rem",
                          "& input": {
                            textAlign: "center",
                            padding: "5px 10px",
                            fontSize: "14px"
                          }
                        }}
                        onKeyDown={e => {
                          if (e.key === "Enter") {
                            handleUpdatePrice();
                          }
                        }}
                        onBlur={handleUpdatePrice}
                      />
                      <Typography
                        variant="body2"
                        sx={{
                          fontSize: "14px",
                          fontWeight: 700,
                          marginTop: "4px"
                        }}
                        className={classes.price}
                      >
                        /Kg
                      </Typography>
                    </Stack>

                    <Box
                      sx={{
                        display: "flex",
                        width: 100,
                        borderRadius: "8px",
                        overflow: "hidden"
                      }}
                    >
                      {/* Hanger */}
                      {/* <Box
                        onClick={async () => {
                          if (isHangerSelected) {
                            const addOnId = getAddOnIdByName("hanger");
                            if (addOnId) await handleAddOnDelete(addOnId);
                          } else {
                            await handleDirectAddOn("hanger");
                          }
                        }}
                        sx={{
                          ...base,
                          borderRight: 0,
                          borderRadius: "8px 0 0 8px",
                          backgroundColor: isHangerSelected
                            ? "#E77A50"
                            : "#FFFFFF"
                        }}
                      >
                        <CoatHanger
                          size={26}
                          weight="thin"
                          color={isHangerSelected ? "#FFFFFF" : "#000000"}
                        />
                      </Box> */}
                      <Box
                        onClick={hangerClick}
                        sx={{
                          ...base,
                          borderRight: 0,
                          borderRadius: "8px 0 0 8px",
                          backgroundColor: isHangerSelected
                            ? "#E77A50"
                            : "#FFFFFF",
                          opacity:
                            addOnLoading === "hanger" || topUpServiceLoading
                              ? 0.5
                              : 1,
                          pointerEvents:
                            addOnLoading === "hanger" || topUpServiceLoading
                              ? "none"
                              : "auto"
                        }}
                      >
                        {addOnLoading === "hanger" || topUpServiceLoading ? (
                          <CircularProgress
                            size={18}
                            sx={{
                              color: isShirtSelected ? "#ffffff" : "#E77A50"
                            }}
                          />
                        ) : (
                          <CoatHanger
                            size={26}
                            weight="thin"
                            color={isHangerSelected ? "#FFFFFF" : "#000000"}
                          />
                        )}
                      </Box>

                      {/* Shirt */}
                      {/* <Box
                        onClick={async () => {
                          if (isShirtSelected) {
                            const addOnId = getAddOnIdByName("fold");
                            if (addOnId) await handleAddOnDelete(addOnId);
                          } else {
                            await handleDirectAddOn("fold");
                          }
                        }}
                        sx={{
                          ...base,
                          borderRadius: "0 8px 8px 0",
                          backgroundColor: isShirtSelected
                            ? "#E77A50"
                            : "#FFFFFF"
                        }}
                      >
                        <ShirtFolded
                          size={26}
                          weight="thin"
                          color={isShirtSelected ? "#FFFFFF" : "#000000"}
                        />
                      </Box> */}

                      <Box
                        onClick={shirtClick}
                        sx={{
                          ...base,
                          borderRadius: "0 8px 8px 0",
                          backgroundColor: isShirtSelected
                            ? "#E77A50"
                            : "#FFFFFF",
                          opacity:
                            addOnLoading === "fold" || topUpServiceLoading
                              ? 0.5
                              : 1,
                          pointerEvents:
                            addOnLoading === "fold" || topUpServiceLoading
                              ? "none"
                              : "auto"
                        }}
                      >
                        {addOnLoading === "fold" || topUpServiceLoading ? (
                          <CircularProgress
                            size={18}
                            sx={{
                              color: isShirtSelected ? "#ffffff" : "#E77A50"
                            }}
                          />
                        ) : (
                          <ShirtFolded
                            size={26}
                            weight="thin"
                            color={isShirtSelected ? "#FFFFFF" : "#000000"}
                          />
                        )}
                      </Box>
                    </Box>

                    <Box
                      sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        border: "1px solid #FF7A45",
                        borderRadius: "12px",
                        width: "4.5rem",
                        height: "32px",
                        backgroundColor: "#FEF7ED"
                      }}
                    >
                      <Typography
                        variant="body1"
                        sx={{
                          fontSize: "14px",
                          fontWeight: 700,
                          color: "#323232",
                          lineHeight: 1,
                          textAlign: "center"
                        }}
                      >
                        Rs. {totalPrice}
                      </Typography>
                    </Box>
                  </Stack>
                </Stack>
              </Stack>
            </Box>
          </Stack>
        </Box>

        <Box className={classes.itemActions}>
          <Box
            className={classes.itemActions}
            sx={{
              position: "absolute",
              top: "5px",
              right: 0
            }}
          >
            <Stack direction="row" spacing={1} alignItems={"end"}>
              {isExtraDataPresent ? (
                <>
                  <Typography
                    sx={{
                      fontSize: { xs: "8px", sm: "0.7rem" },
                      fontWeight: 700,
                      color: "#E77A50",
                      textDecoration: "underline",
                      cursor: "pointer"
                    }}
                    variant="body2"
                    onClick={() => setImageDialogOpen(true)}
                  >
                    Add Image
                  </Typography>
                  <AddImage
                    imageDialogOpen={imageDialogOpen}
                    setImageDialogOpen={setImageDialogOpen}
                    selectedFile={selectedFile}
                    isAdding={isAdding}
                    uploadFileLoading={uploadFileLoading}
                    handleFileChange={handleFileChange}
                    handleFileDelete={handleFileDelete}
                  />
                </>
              ) : (
                <FileUpload
                  selectedFile={selectedFile}
                  accept="image/*"
                  loading={
                    (uploadFileLoading || uploadFileDeleteLoading) && isAdding
                  }
                  ButtonUI={({ onClick }) => (
                    <Stack
                      onClick={onClick}
                      className={classes.topup}
                      direction="column"
                      sx={{
                        alignItems: "start"
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: { xs: "8px", sm: "0.7rem" },
                          fontWeight: 700,
                          color: "#E77A50",
                          textDecoration: "none",
                          cursor: "pointer"
                        }}
                        variant="body2"
                      >
                        Add Image
                      </Typography>
                      <input
                        style={{ display: "none", border: "4px white" }}
                        accept=".png, .jpeg, .jpg"
                        ref={uploadRef}
                        type="file"
                        id="upload-file"
                      />
                    </Stack>
                  )}
                  onDelete={handleFileDelete}
                  onChange={handleFileChange}
                />
              )}
              <Stack
                className={classes.topup}
                direction="row"
                justifyContent="center"
                alignItems="center"
                sx={{
                  cursor: "pointer"
                }}
                onClick={() => {
                  if (isAddOnPresent)
                    setOpenDialog(prev => ({
                      ...prev,
                      dialog: "confirmation",
                      enable: true,
                      lineId
                    }));
                  else handleAddOnClick();
                }}
              >
                <Typography
                  sx={{
                    fontSize: "11px",
                    fontWeight: 700,
                    textDecoration: isAddOnPresent ? "underline" : "none",
                    cursor: "pointer"
                  }}
                  variant="body2"
                >
                  Add On
                </Typography>
              </Stack>
            </Stack>
          </Box>
        </Box>

        <Box
  sx={{
    position: "absolute",
    top: -18,
    right: {
      xs: -10, // mobile
      sm: -7, // tablet / iPad
      md: -21  // laptop and up
    },
    zIndex: 2
  }}
>
          <IconButton
            onClick={() => {
              setSelectVariant(variantId);
              updateCart(variantId, 0, serviceSlug, lineId, aferATC);
            }}
          >
            <XCircle size={26} />
          </IconButton>
        </Box>
        <CartActions
          openDialog={openDialog}
          handleClose={handleCloseDialog}
          serviceSlug={serviceSlug}
          item={item}
        />
      </Box>

      {sublines?.length ? (
        <Stack
          sx={{ paddingBottom: 1 }}
          direction="column"
          className={classes.sublineContainer}
        >
          {sublines?.map((subItem: any, index: number) => (
            <SubItemList subItem={subItem} index={index} />
          ))}
        </Stack>
      ) : (
        <></>
      )}
    </Stack>
  );
};

export default BundleCart;
