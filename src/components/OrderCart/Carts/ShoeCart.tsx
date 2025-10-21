import React, { useState, useRef, useEffect, FC } from "react";
import useRouter from "use-react-router";

import {
  Box,
  CircularProgress,
  IconButton,
  Stack,
  Typography
} from "@mui/material";
import { Camera, Minus, Plus, UserPlus, XCircle } from "@phosphor-icons/react";
import { makeStyles } from "@material-ui/core";
import { CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines } from "@saleor/containers/CheckoutState/types/CheckoutLinesUpdate";
import useCheckout from "@saleor/hooks/useCheckout";
import FileUpload from "@saleor/components/CustomFileUploadButton/CustomFileUploadButton";
import { IMAGEAUDIOENUM } from "../constant";
import InputTextMui from "@saleor/components/InputTextMui";
import CartActions from "../common/cartAction";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import { SERVICESLUG } from "@saleor/CreateOrder/constant";
import CustomDialogMui from "@saleor/components/CustomDialogMui/CustomDialogMui";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import PriceInputBox from "../common/PriceInputBox";

interface StandardCartWithoutPropsTypes {
  item: CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines;
  index: number;
  serviceSlug: string;
  groupedLines: CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines[];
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
    },
    disabled: {
      color: "rgba(128, 125, 126, 1)"
    }
  }),
  { name: "StandardCart" }
);

const StandardCartWithoutTopup: FC<StandardCartWithoutPropsTypes> = ({
  item,
  index,
  serviceSlug,
  groupedLines
}) => {
  const [selectedVariant, setSelectVariant] = useState(null);
  const [productPrice, setProductPrice] = useState<number>(0);
  const { history, location } = useRouter();
  const [imageDialogOpen, setImageDialogOpen] = useState(false);
  const classes = useStyles();
  const lineId = item.id;
  const {
    updateCart,
    checkoutCartLoading,
    uploadLineImageDelete,
    uploadLineImage,
    updateCartPriceAndDate,
    updateCheckoutLinePriceAndDateLoading
  } = useCheckout();
  const uploadRef = useRef(null);
  const variantId = item?.variant?.id;
  const isAdding = variantId === selectedVariant;
  const totalPrice = groupedLines.reduce(
    (sum, line) => sum + (line.totalPrice?.gross?.amount || 0),
    0
  );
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

  const [uploadFile, { loading: uploadFileLoading }] = uploadLineImage;
  const [
    uploadFileDelete,
    { loading: uploadFileDeleteLoading }
  ] = uploadLineImageDelete;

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

  const name = item?.variant?.product?.name;
  const price = item?.linePrice?.amount || 0;

  const image =
    (item?.variant?.images?.length && item?.variant?.images[0]?.url) || "";

  const alt =
    (item?.variant?.images?.length && item?.variant?.images[0]?.alt) || "";

  const subName = item?.variant?.name;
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
  const handleUpdatePrice = () => {
    if (
      price !== productPrice &&
      !updateCheckoutLinePriceAndDateLoading &&
      productPrice
    ) {
      // Update price for all grouped lines
      groupedLines.forEach(line => {
        updateCartPriceAndDate(line.id, serviceSlug, productPrice);
      });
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
  useEffect(() => {
    if (item) {
      setProductPrice(price);
    }
  }, [price]);

  return (
    <Box sx={{ backgroundColor: "#EFEFEF" }}>
      <Box
        key={index}
        className={classes.itemRow}
        sx={{ position: "relative" }}
      >
        {/* {isAdding && checkoutCartLoading && (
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
        )} */}
        <Box className={classes.itemDetails}>
          <Box sx={{ width: "100%" }}>
            <Stack direction="row" spacing={1.5}>
              <img
                src={groupedLines[0]?.variant?.images?.[0]?.url || ""}
                alt={groupedLines[0]?.variant?.images?.[0]?.alt || ""}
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
                <Typography sx={{ fontSize: 20, fontWeight: 700 }}>
                  {groupedLines[0]?.variant?.product?.name}
                </Typography>
                <Stack
                  sx={{ paddingTop: "0.3rem", fontWeight: 700 }}
                  direction={{ xs: "column", sm: "row" }}
                  spacing={"0.4rem"}
                  alignItems={"center"}
                  justifyContent={"space-between"}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      flexDirection: { xs: "column", sm: "row" }
                    }}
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
                        marginTop: "4px",
                        marginLeft: "4px"
                      }}
                      className={classes.price}
                    >
                      /piece
                    </Typography>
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
            {/* <Box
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
              />
              <Typography className={`ms-1 me-1`} sx={{ mx: 0.5 }}>
                {item?.quantity}
              </Typography>
              <Plus
                onClick={handleIncr}
                size={10}
                style={{ cursor: "pointer" }}
              />
            </Box> */}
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
                  <CustomDialogMui
                    open={imageDialogOpen}
                    handleClose={() => setImageDialogOpen(false)}
                    title="Your Images"
                    sx={{
                      "& .MuiDialogContent-root": {
                        borderRadius: "1rem !important",
                        padding: "0px",
                        maxHeight: "max-content"
                      },
                      "& .MuiDialog-paper": {
                        minWidth: "50%"
                      }
                    }}
                    actions={
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          width: "100%",
                          gap: 2
                        }}
                      >
                        <Box sx={{ flex: 1 }}>
                          <FileUpload
                            selectedFile={selectedFile}
                            accept="image/*"
                            loading={uploadFileLoading && isAdding}
                            ButtonUI={({ onClick }) => (
                              <Box
                                sx={{
                                  display: "flex",
                                  justifyContent: "Space-between"
                                }}
                              >
                                <ButtonMui
                                  buttonType="secondary"
                                  onClick={onClick}
                                  sx={{
                                    paddingX: 2,
                                    // width: "100%",
                                    color: "#B0B0B0",
                                    borderRadius: "0.9rem",
                                    border: "1px solid #B0B0B0",
                                    backgroundColor: "white",
                                    minWidth: "20%"
                                  }}
                                >
                                  Add another
                                </ButtonMui>
                                <ButtonMui
                                  buttonType="primary"
                                  onClick={() => setImageDialogOpen(false)}
                                  sx={{
                                    paddingX: 2,
                                    // width: "100%",
                                    color: "white",
                                    borderRadius: "0.9rem",
                                    minWidth: "20%"
                                  }}
                                >
                                  Save Images
                                </ButtonMui>
                              </Box>
                            )}
                            onDelete={handleFileDelete}
                            onChange={handleFileChange}
                          />
                        </Box>
                      </Box>
                    }
                  >
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
                      {selectedFile
                        .map((file, idx) => {
                          let src = "";
                          if (typeof file === "string" && file) {
                            src = file;
                          } else if (file instanceof File) {
                            try {
                              src = URL.createObjectURL(file);
                            } catch {
                              src = "";
                            }
                          }
                          return src ? { src, idx } : null;
                        })
                        .filter(Boolean)
                        .map(({ src, idx }) => (
                          <Box
                            key={idx}
                            sx={{ position: "relative", width: 80, height: 80 }}
                          >
                            <img
                              src={src}
                              alt={`uploaded-${idx}`}
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                                borderRadius: 8,
                                border: "1px solid #eee"
                              }}
                            />
                            <IconButton
                              size="small"
                              onClick={() => handleFileDelete(idx)}
                              sx={{
                                position: "absolute",
                                top: 2,
                                right: 2,
                                background: "rgba(255,255,255,0.7)"
                              }}
                            >
                              <XCircle size={18} color="#E77A50" />
                            </IconButton>
                          </Box>
                        ))}
                    </Box>
                  </CustomDialogMui>
                </>
              ) : (
                <FileUpload
                  selectedFile={selectedFile}
                  accept="image/*"
                  loading={
                    (uploadFileLoading || uploadFileDeleteLoading) &&
                    selectedVariant === item.variant.id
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
              )}{" "}
              {/* <Stack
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
              </Stack> */}
            </Stack>
          </Box>
        </Box>{" "}
        {/* Top-right XCircle icon */}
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
          {/* <IconButton
            onClick={() => {
              setSelectVariant(variantId);
              updateCart(variantId, 0, SERVICESLUG?.SHOES, lineId, aferATC);
            }}
          >
            <XCircle size={26} />
          </IconButton> */}
          <IconButton
            onClick={() => {
              groupedLines.forEach(line => {
                setSelectVariant(line.variant.id);
                updateCart(
                  line.variant.id,
                  0,
                  SERVICESLUG?.SHOES,
                  line.id,
                  aferATC
                );
              });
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
      <Stack
        direction="row"
        spacing={2}
        sx={{ mb: 1, justifyContent: "space-evenly", position: "relative" }}
      >
        {groupedLines.map((sub, idx) => {
          const isAddingSub =
            selectedVariant === sub.variant.id && checkoutCartLoading;
          return (
            <Box
              key={sub.id}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                background: "#fff",
                borderRadius: "12px",
                px: 2,
                paddingRight: "10px",
                py: 1,
                boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
                mr: 2,
                width: "46%",
                border: "1px solid rgba(0, 0, 0, 0.2)",
                position: "relative"
              }}
            >
              {isAddingSub && (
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
              <Typography
                sx={{
                  color: "#E77A50",
                  mr: 2,
                  minWidth: 80
                }}
              >
                {sub.variant.name}
              </Typography>
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 72,
                  height: "28px",
                  border: "1px solid rgba(0, 0, 0, 0.2)",
                  borderRadius: "8px",
                  ml: 1,
                  background: "#F1F1F1"
                }}
              >
                <Minus
                  size={14}
                  onClick={() => {
                    setSelectVariant(sub.variant.id);
                    updateCart(
                      sub.variant.id,
                      sub.quantity - 1,
                      serviceSlug,
                      sub.id,
                      aferATC
                    );
                  }}
                  style={{ cursor: "pointer" }}
                />
                <Typography sx={{ mx: 1 }}>{sub.quantity}</Typography>
                <Plus
                  size={14}
                  onClick={() => {
                    setSelectVariant(sub.variant.id);
                    updateCart(
                      sub.variant.id,
                      sub.quantity + 1,
                      serviceSlug,
                      sub.id,
                      aferATC
                    );
                  }}
                  style={{ cursor: "pointer" }}
                />
              </Box>
              {/* XCircle for this sub-item */}
              <IconButton
                size="small"
                sx={{
                  position: "absolute",
                  top: "-0.8rem",
                  right: "-12px",
                  zIndex: 2
                }}
                onClick={() => {
                  setSelectVariant(sub.variant.id);
                  updateCart(sub.variant.id, 0, serviceSlug, sub.id, aferATC);
                }}
              >
                <XCircle size={18} />
              </IconButton>
            </Box>
          );
        })}
      </Stack>
    </Box>
  );
};

export default StandardCartWithoutTopup;
