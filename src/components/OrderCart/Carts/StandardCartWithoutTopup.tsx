import React, { useState, useRef, useEffect, FC } from "react";
import useRouter from "use-react-router";
import {
  Box,
  CircularProgress,
  IconButton,
  Stack,
  Tooltip,
  Typography
} from "@mui/material";
import {
  Camera,
  Minus,
  Plus,
  UserPlus,
  Info,
  Trash,
  CoatHanger,
  XCircle,
  ShirtFolded
} from "@phosphor-icons/react";
import { makeStyles } from "@material-ui/core";
import { SERVICESLUG } from "@saleor/CreateOrder/constant";
import { CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines } from "@saleor/containers/CheckoutState/types/CheckoutLinesUpdate";
import useCheckout from "@saleor/hooks/useCheckout";
import FileUpload from "@saleor/components/CustomFileUploadButton/CustomFileUploadButton";
import { IMAGEAUDIOENUM } from "../constant";
import InputTextMui from "@saleor/components/InputTextMui";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import PriceInputBox from "../common/PriceInputBox";
import CartActions from "../common/cartAction";
import AddImage from "../common/AddImage";
import { useTopUpServices } from "@saleor/containers/CheckoutState/queries";

interface StandardCartWithoutPropsTypes {
  item: CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines;
  index: number;
  serviceSlug: string;
}

const useStyles = makeStyles(
  theme => ({
    itemRow: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      backgroundColor: "#EFEFEF", // borderBottom: "1px solid #e0e0e0 !important",
      padding: "12px",
      borderRadius: "12px",
      marginTop: 8,
      "&:last-child": {
        borderBottom: "none"
      }
    },
    itemDetails: {
      display: "flex",
      width: "100%",
      alignItems: "center",
      gap: "8px"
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
      cursor: "pointer",
      gap: "4px",
      background: "rgba(246, 246, 246, 1)",
      padding: "0 0.5rem",
      borderRadius: 12,
      height: "30px",
      marginTop: "8px",
      marginLeft: "-3px",
      width: "70px",
      border: "1px solid rgba(0, 0, 0, 0.2)"
    },
    price: {
      color: "#323232",
      cursor: "text"
      // fontFamily: "Inter !important"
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

function arrayToObject(array) {
  return array?.reduce((acc, curr) => {
    acc[curr?.name] = curr?.price?.amount;
    return acc;
  }, {});
}
const StandardCartWithoutTopup: FC<StandardCartWithoutPropsTypes> = ({
  item,
  index,
  serviceSlug
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const { history, location } = useRouter();
  const [selectedVariant, setSelectVariant] = useState(null);
  const [productPrice, setProductPrice] = useState<number>(0);
  const [loadingDeleteId, setLoadingDeleteId] = useState<string | null>(null);
  const [imageDialogOpen, setImageDialogOpen] = useState(false);
  const [topUpServiceState, setTopUpServiceState] = useState({});
  const [addOnLoading, setAddOnLoading] = useState<"hanger" | "fold" | null>(
    null
  );
  const totalPrice = item.totalPrice.gross.amount;
  const classes = useStyles();
  const lineId = item.id;
  const {
    updateCart,
    checkoutCartLoading,
    uploadLineImageDelete,
    uploadLineImage,
    updateCartPriceAndDate,
    checkoutLines,
    deleteAddOn,
    createAddOn,
    updateCheckoutLinePriceAndDateLoading
  } = useCheckout();
  const uploadRef = useRef(null);
  const variantId = item?.variant?.id;
  const isAdding = variantId === selectedVariant;
  const servicePrice = checkoutLines?.[serviceSlug]?.[0].addOns;
  const serviceId =
    checkoutLines?.[serviceSlug]?.[0]?.service?.parentServices?.[0]?.id ||
    checkoutLines?.[serviceSlug]?.[0]?.service?.id ||
    null;
  const [openDialog, setOpenDialog] = React.useState({
    enable: false,
    dialog: "",
    submit: () => {},
    closeDialog: () => {},
    message: null
  });
  const topUpServicesUpdated = servicePrice?.map(addOn => {
    return {
      id: addOn?.childLine?.variant?.id,
      name: addOn?.childLine?.variant?.name,
      price: {
        amount: addOn?.childLine?.linePrice?.amount
      }
    };
  });
  const handleCloseDialog = () =>
    setOpenDialog({
      enable: false,
      dialog: "",
      submit: () => {},
      closeDialog: () => {},
      message: null
    });
  const [uploadFile, { loading: uploadFileLoading }] = uploadLineImage;
  const [
    uploadFileDelete,
    { loading: uploadFileDeleteLoading }
  ] = uploadLineImageDelete;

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

  const isHangerSelected = !!item?.addOns?.some(
    addOn => addOn?.childLine?.variant?.name?.toLowerCase() === "hanger"
  );
  const isShirtSelected = !!item?.addOns?.some(
    addOn => addOn?.childLine?.variant?.name?.toLowerCase() === "fold"
  );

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

  const selectedFile =
    item.extraData && item.extraData.length
      ? item.extraData
          .filter((data: any) => data.key === "image")
          .map((data: any) => ({ url: data.value, id: data.id }))
      : [];

  const aferATC = () => {
    setSelectVariant(null);
  };

  const handleRemove = () => {
    const totalQuantity = item?.quantity - 1;
    setSelectVariant(variantId);
    updateCart(variantId, totalQuantity, serviceSlug, lineId, aferATC);
  };

  const handleIncr = () => {
    const totalQuantity = item?.quantity + 1;
    setSelectVariant(variantId);
    updateCart(variantId, totalQuantity, serviceSlug, lineId, aferATC);
  };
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

  const getAddOnIdByName = (name: string) => {
    const found = item?.addOns?.find(
      addOn =>
        addOn?.childLine?.variant?.name?.toLowerCase() === name.toLowerCase()
    );
    return found?.id || null;
  };

  const name = item?.variant?.name || item?.variant?.product?.name;
  const price = item?.linePrice?.amount || 0;
  const image =
    (item?.variant?.images?.length && item?.variant?.images[0]?.url) || "";

  const alt =
    (item?.variant?.images?.length && item?.variant?.images[0]?.alt) || "";

  const handleUpdatePrice = () => {
    if (
      price !== productPrice &&
      !updateCheckoutLinePriceAndDateLoading &&
      productPrice
    ) {
      updateCartPriceAndDate(lineId, serviceSlug, productPrice);
    }
    if (!parseInt(String(productPrice))) {
      setProductPrice(price);
    }
  };
  const handleAddOnClick = () => {
    history.push(
      `${location.pathname}/${item.id}/${serviceSlug}${location.search}`
    );
  };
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
              price
            }
          ]
        }
      }
    });
    // Optionally update UI state here if needed
  };

  useEffect(() => {
    if (item) {
      setProductPrice(price);
    }
  }, [price]);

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

  const foldClick = async () => {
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

  return (
    <Box key={index} className={classes.itemRow} sx={{ position: "relative" }}>
      {isAdding && checkoutCartLoading && (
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
        <Box sx={{ width: "100%" }}>
          <Stack direction="row" spacing={1.5}>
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
                width: "85%"
              }}
            >
              <Typography sx={{ fontSize: 20, fontWeight: 700 }}>
                {name}
              </Typography>
              <Stack
                direction="row"
                spacing={1}
                alignItems="center"
                justifyContent={"space-between"}
                sx={{ width: "100%" }}
              >
                <Stack
                  sx={{ paddingTop: "0.3rem", fontWeight: 700 }}
                  direction={{ xs: "column", sm: "row" }}
                  spacing={"0.4rem"}
                  alignItems={"center"}
                >
                  <PriceInputBox
                    productPrice={productPrice}
                    setProductPrice={setProductPrice}
                    handleUpdatePrice={handleUpdatePrice}
                    disabled={updateCheckoutLinePriceAndDateLoading}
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
                    /Piece
                  </Typography>{" "}
                  <Box
                    sx={{
                      display: "flex",
                      width: 100,
                      borderRadius: "8px",
                      overflow: "hidden"
                    }}
                  >
                    {/* Hanger */}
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
                    <Box
                      onClick={foldClick}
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
                </Stack>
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
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 55,
              height: "18px",
              border: "1px solid rgba(0, 0, 0, 0.2)",
              borderRadius: "8px",
              backgroundColor: "#fff",
              position: "absolute",
              bottom: 16,
              left: 20,
              "& .MuiTypography-root": { fontSize: 12, lineHeight: 1 }
            }}
            className={classes.buttonGroup}
          >
            <Minus
              size={10}
              onClick={handleRemove}
              style={{ cursor: "pointer" }}
            />{" "}
            <Typography sx={{ mx: 0.5 }}>{item?.quantity}</Typography>
            <Plus
              size={10}
              onClick={handleIncr}
              style={{ cursor: "pointer" }}
            />{" "}
          </Box>
        </Box>
      </Box>
      <Box className={classes.itemActions}>
        <Box
          className={classes.itemActions}
          sx={{
            position: "absolute",
            top: 12,
            right: 12
          }}
        >
          <Stack
            direction="row"
            spacing={1}
            alignItems={"end"}
            sx={{ marginTop: "7px" }}
          >
            {isExtraDataPresent ? (
              <>
                <Typography
                  sx={{
                    fontSize: { xs: "8px", sm: "14px" },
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
                  item={item}
                  uploadLineImage={uploadLineImage}
                  uploadLineImageDelete={uploadLineImageDelete}
                  imageDialogOpen={imageDialogOpen}
                  setImageDialogOpen={setImageDialogOpen}
                  selectedVariant={selectedVariant}
                  setSelectVariant={setSelectVariant}
                  selectedFile={selectedFile}
                  variantId={variantId}
                  isAdding={isAdding}
                  uploadFile={uploadFile}
                  uploadFileLoading={uploadFileLoading}
                  handleFileChange={handleFileChange}
                  uploadFileDelete={uploadFileDelete}
                  uploadFileDeleteLoading={uploadFileDeleteLoading}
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
                        fontSize: { xs: "8px", sm: "14px" },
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
                  fontSize: { xs: "8px", sm: "14px" },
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
            updateCart(variantId, 0, SERVICESLUG?.STEMIRON, lineId, aferATC);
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
  );
};

export default StandardCartWithoutTopup;
