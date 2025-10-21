import React, { FC, useState, useRef, useEffect } from "react";
import useRouter from "use-react-router";
import {
  Box,
  CircularProgress,
  Stack,
  Typography,
  IconButton
} from "@mui/material";
import { Minus, Plus, Camera, XCircle } from "@phosphor-icons/react";
import { makeStyles } from "@material-ui/core";
import useCheckout from "@saleor/hooks/useCheckout";
import { SERVICESLUG } from "@saleor/CreateOrder/constant";
import FileUpload from "@saleor/components/CustomFileUploadButton/CustomFileUploadButton";
import { IMAGEAUDIOENUM } from "../constant";
import InputTextMui from "@saleor/components/InputTextMui";
import { CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines } from "@saleor/containers/CheckoutState/types/CheckoutLinesUpdate";
import CartActions from "../common/cartAction";
import AddImage from "../common/AddImage";

interface CarpetCartPropsTypes {
  item: CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines;
  index: number;
  serviceSlug: string;
}

const useStyles = makeStyles(
  theme => ({
    itemRow: {
      display: "flex",
      alignItems: "start",
      justifyContent: "space-between",
      // borderBottom: "1px solid #e0e0e0 !important",
      marginTop: 8,
      borderRadius: "12px",
      "&:last-child": {
        borderBottom: "none"
      }
    },
    itemDetails: {
      display: "flex",
      alignItems: "center",
      gap: "8px"
    },
    productImage: {
      height: 69,
      width: 79,
      borderRadius: "10px"
    },
    buttonGroup: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "4px",
      height: "1.5rem",
      background: "rgba(241, 241, 241, 1)",
      borderRadius: 12,
      marginTop: "4px",
      padding: "10px"
    },
    price: {
      color: "rgba(128, 125, 126, 1)"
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

const CarpetCart: FC<CarpetCartPropsTypes> = ({ item, index, serviceSlug }) => {
  const {
    updateCart,
    checkoutCartLoading,
    uploadLineImage,
    uploadLineImageDelete,
    updateCartPriceAndDate,
    updateCheckoutLinePriceAndDateLoading
  } = useCheckout();
  const [selectedLine, setSelectedLine] = useState(null);
  const [productPrice, setProductPrice] = useState<number>(0);
  const uploadRef = useRef(null);
  const { history, location } = useRouter();
  const [imageDialogOpen, setImageDialogOpen] = useState(false);
  const [selectedVariant, setSelectVariant] = useState(null);

  const variantId = item?.variant?.id;
  const lineId = item?.id;
  const isAdding = selectedLine === lineId;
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

  const afterATC = () => {
    setSelectedLine(null);
  };

  const handleRemove = () => {
    const totalQuantity = item?.quantity - 1;
    setSelectedLine(lineId);
    updateCart(variantId, totalQuantity, SERVICESLUG.CARPET, lineId, afterATC);
  };

  const handleIncr = () => {
    const totalQuantity = item?.quantity + 1;
    setSelectedLine(lineId);
    updateCart(variantId, totalQuantity, SERVICESLUG.CARPET, lineId, afterATC);
  };

  const handleUpdatePrice = () => {
    if (
      price !== productPrice &&
      !updateCheckoutLinePriceAndDateLoading &&
      productPrice
    ) {
      setSelectedLine(lineId);
      updateCartPriceAndDate(item?.id, serviceSlug, productPrice);
    }
    if (!parseInt(String(productPrice))) {
      setProductPrice(price);
    }
  };

  const handleFileChange = (files: any) => {
    const checkoutId = item?.id;
    setSelectedLine(lineId);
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
        setSelectedLine(null);
      });
    }
  };

  const aferATC = () => {
    setSelectedLine(null);
  };

  const handleFileDelete = (id: string) => {
    if (id) {
      setSelectedLine(lineId);
      uploadFileDelete({
        variables: {
          extraDataId: id
        }
      }).then(e => {
        setSelectedLine(null);
      });
    }
  };

  const classes = useStyles();
  const price = item?.pricePerArea?.amount;
  const name = item?.variant?.name || item?.variant?.product?.name;
  const image =
    (item?.variant?.images?.length && item?.variant?.images[0]?.url) || "";

  const alt =
    (item?.variant?.images?.length && item?.variant?.images[0]?.alt) || "";

  const handleAddOnClick = () => {
    history.push(
      `${location.pathname}/${item.id}/${serviceSlug}${location.search}`
    );
  };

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

  useEffect(() => {
    if (item) {
      setProductPrice(price);
    }
  }, [price]);

  return (
    <Stack
      direction="column"
      sx={{
        position: "relative",
        backgroundColor: "rgba(239, 239, 239, 1)",
        border: "1px solid rgba(0, 0, 0, 0.1)",
        padding: "8px",
        borderRadius: "12px"
      }}
    >
      {checkoutCartLoading && (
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
            zIndex: 10
          }}
        >
          <CircularProgress sx={{ color: "#000" }} size={24} />
        </Box>
      )}
      <Box
        key={index}
        className={classes.itemRow}
        sx={{ position: "relative" }}
      >
        <Box className={classes.itemDetails}>
          <Box>
            <Stack direction="row" spacing={1.5}>
              <Box sx={{ position: "relative" }}>
                <img
                  src={image}
                  alt={alt}
                  className={classes.productImage}
                  style={{ borderRadius: "10px" }}
                />
                <Box
                  sx={{
                    maxWidth: 80,
                    position: "absolute",
                    bottom: "8px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    cursor: "pointer"
                  }}
                  className={classes.buttonGroup}
                >
                  <Minus size={11} onClick={handleRemove} />
                  <Typography
                    className="ms-1 me-1"
                    sx={{
                      marginLeft: "4px",
                      marginRight: "4px",
                      fontSize: 12
                    }}
                  >
                    {item?.quantity}
                  </Typography>
                  <Plus size={11} onClick={handleIncr} />
                </Box>
              </Box>
              <Stack
                direction="column"
                spacing={0}
                sx={{
                  cursor: "pointer",
                  justifyContent: "space-between"
                }}
              >
                <Typography sx={{ fontSize: 14, fontWeight: 700 }}>
                  {name}
                </Typography>

                <Stack direction="row" spacing={1} alignItems={"center"}>
                  <Stack
                    sx={{ paddingTop: "0.3rem" }}
                    direction={"row"}
                    spacing={"0.4rem"}
                    alignItems={"center"}
                  >
                    {/* <InputTextMui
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
                    /> */}
                    <Box
                      sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: "12px",
                        border: "rgba(0, 0, 0, 0.2)",
                        backgroundColor: "#fff",
                        width: "4.5rem",
                        height: "32px",
                        "& input": {
                          textAlign: "center",
                          padding: "5px 0px",
                          fontSize: "14px",
                          border: "none",
                          background: "transparent",
                          outline: "none",
                          width: "50%",
                          fontWeight: 700,
                          color: "#323232"
                        }
                      }}
                    >
                      <span
                        style={{
                          color: "#323232",
                          fontWeight: 700
                        }}
                      >
                        Rs.
                      </span>
                      <input
                        type="text"
                        disabled={updateCheckoutLinePriceAndDateLoading}
                        value={productPrice}
                        onChange={e => {
                          const newValue = e.target.value.replace(
                            /\D|(?<=\d{6})./g,
                            ""
                          );
                          setProductPrice(newValue);
                        }}
                        onKeyDown={e => {
                          if (e.key === "Enter") {
                            handleUpdatePrice();
                          }
                        }}
                        onBlur={handleUpdatePrice}
                      />
                    </Box>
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
                    </Typography>
                  </Stack>

                  {/* Price Badge */}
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
        </Box>

        <Box className={classes.itemActions}>
          <Box
            className={classes.itemActions}
            sx={{
              position: "absolute",
              top: "-8px",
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
                    fontSize: { xs: "8px", sm: "11px" },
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
      </Box>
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
        <IconButton
          onClick={() => {
            setSelectedLine(variantId);
            updateCart(variantId, 0, SERVICESLUG?.CARPET, lineId, aferATC);
          }}
        >
          <XCircle size={26} />
        </IconButton>
      </Box>{" "}
      <CartActions
        openDialog={openDialog}
        handleClose={handleCloseDialog}
        serviceSlug={serviceSlug}
        item={item}
      />
      <Box
        sx={{
          backgroundColor: "rgba(255, 255, 255, 1)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "12px",
          borderRadius: "12px",
          marginTop: "12px"
        }}
      >
        <Typography
          sx={{ fontSize: 12, fontWeight: 700, color: "rgba(52, 52, 52, 1)" }}
        >
          Length:{" "}
          {item?.length?.value ? (item.length.value * 3.28084).toFixed(2) : ""}
          ft
        </Typography>

        <Typography
          sx={{ fontSize: 12, fontWeight: 700, color: "rgba(52, 52, 52, 1)" }}
        >
          Breadth:{" "}
          {item?.breadth?.value
            ? (item.breadth.value * 3.28084).toFixed(2)
            : ""}
          ft
        </Typography>

        <Typography
          sx={{ fontSize: 12, fontWeight: 700, color: "rgba(52, 52, 52, 1)" }}
        >
          {item?.areaSquare.toFixed(2)} Sq.ft
        </Typography>
        {/* <Typography sx={{ fontSize: 12, fontWeight: 700, color: 'rgba(52, 52, 52, 1)' }}>
          {item?.length?.value*item?.breadth?.value .toFixed(2)} Sq.ft
        </Typography> */}
      </Box>
    </Stack>
  );
};

export default CarpetCart;
