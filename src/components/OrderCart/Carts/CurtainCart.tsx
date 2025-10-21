import React, { FC, useState, useRef, useEffect } from "react";
import {
  Box,
  CircularProgress,
  IconButton,
  Stack,
  Typography
} from "@mui/material";
import {
  Camera,
  CoatHanger,
  Minus,
  Plus,
  SelectionBackground,
  ShirtFolded,
  XCircle
} from "@phosphor-icons/react";
import { makeStyles } from "@material-ui/core";
import useCheckout from "@saleor/hooks/useCheckout";
import { SERVICESLUG } from "@saleor/CreateOrder/constant";
import { CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines } from "@saleor/containers/CheckoutState/types/CheckoutLinesUpdate";
import FileUpload from "@saleor/components/CustomFileUploadButton/CustomFileUploadButton";
import { IMAGEAUDIOENUM } from "../constant";
import InputTextMui from "@saleor/components/InputTextMui";
import ButtonMui from "../../ButtonMui/ButtonMui";
import DialogMui from "@saleor/components/DialogMui";
import { globalFonts } from "@saleor/theme";
interface CurtainCartPropsTypes {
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
      borderRadius: "0.5rem",
      backgroundColor: "#EFEFEF",
      padding: "0.5rem",
      marginTop: 8,
      "&:last-child": {
        borderBottom: "none"
      }
    },
    itemDetails: {
      display: "flex",
      flexDirection: "column",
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
      padding: "0 0.2rem",
      gap: "1px",
      background: "rgba(246, 246, 246, 1)",
      borderRadius: 8,
      position: "absolute",
      left: "11px",
      bottom: "1rem",
      [theme.breakpoints.down(400)]: {
        bottom: "4.5rem"
      }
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
    topup: {},
    disabled: {
      color: "rgba(128, 125, 126, 1)"
    }
  }),
  { name: "StandardCart" }
);

const CurtainCart: FC<CurtainCartPropsTypes> = ({
  item,
  index,
  serviceSlug
}) => {
  const classes = useStyles();
  const {
    updateCart,
    checkoutCartLoading,
    uploadLineImageDelete,
    uploadLineImage,
    updateCartPriceAndDate,
    updateCheckoutLinePriceAndDateLoading,
    createAddOn,
    checkoutLines,
    deleteAddOn
  } = useCheckout();

  const uploadRef = useRef(null);
  const [selectedLine, setSelectedLine] = useState(null);
  const [productPrice, setProductPrice] = useState<number>(0);

  const [selected, setSelected] = useState<{ hanger: boolean; shirt: boolean }>(
    {
      hanger: false,
      shirt: false
    }
  );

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

  const totalPrice = item.totalPrice.gross.amount;

  const curtainLines = checkoutLines.curtain;

  const isAddOnPresent = Array.isArray(item.addOns) && item.addOns.length > 0;

  const [addOnLoading, setAddOnLoading] = useState<"hanger" | "fold" | null>(
    null
  );
  const variantId = item?.variant?.id;
  const lineId = item?.id;
  const isAdding = selectedLine === lineId;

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

  const [imageDialogOpen, setImageDialogOpen] = useState(false);

  const afterATC = () => {
    setSelectedLine(null);
  };

  const handleRemove = () => {
    const totalQuantity = item?.quantity - 1;
    setSelectedLine(lineId);
    updateCart(variantId, totalQuantity, SERVICESLUG.CURTAIN, lineId, afterATC);
  };

  const handleIncr = () => {
    const totalQuantity = item?.quantity + 1;
    setSelectedLine(lineId);
    updateCart(variantId, totalQuantity, SERVICESLUG.CURTAIN, lineId, afterATC);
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

  const name = item?.variant?.name || item?.variant?.product?.name;
  const price = item?.pricePerPanel?.amount || 0;
  const image =
    (item?.variant?.images?.length && item?.variant?.images[0]?.url) || "";

  const alt =
    (item?.variant?.images?.length && item?.variant?.images[0]?.alt) || "";

  const totalPanels = Number(item?.numberOfPanels) * Number(item?.quantity);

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

  useEffect(() => {
    if (item) {
      setProductPrice(price);
    }
  }, [price]);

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
        <Box>
          <Stack direction="row" spacing={1}>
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
                // border: "1px solid red",
                width: "100%"
              }}
            >
              <Box
                display={"flex"}
                alignItems="center"
                justifyContent={"space-between"}
                gap={1}
              >
                <Typography sx={{ fontSize: 14, fontWeight: 700 }}>
                  {name}
                </Typography>

                <Box className={classes.itemActions}>
                  <Stack
                    direction="column"
                    spacing={1}
                    alignItems={"end"}
                    paddingRight={1}
                  >
                    {selectedFile.length > 0 ? (
                      <>
                        <Typography
                          sx={{
                            fontSize: "0.7rem",
                            fontWeight: 700,
                            color: "#E77A50",
                            textDecoration: "underline"
                          }}
                          variant="body2"
                          onClick={() => {
                            setImageDialogOpen(true);
                          }}
                        >
                          Add Image
                        </Typography>
                        <DialogMui
                          openDialog={imageDialogOpen}
                          onClose={() => setImageDialogOpen(false)}
                          title="Your Images"
                          sx={{
                            "& .MuiDialog-paper": {
                              borderRadius: "24px",
                              width: "90%"
                            }
                          }}
                          sxTitle={{
                            fontSize: "1.25rem",
                            color: "#000",
                            fontWeight: 600,
                            paddingBottom: "0.5rem",
                            fontFamily: globalFonts.jkarta
                          }}
                        >
                          <FileUpload
                            selectedFile={selectedFile}
                            accept="image/*"
                            loading={
                              (uploadFileLoading || uploadFileDeleteLoading) &&
                              isAdding
                            }
                            sx={{
                              width: "100%"
                            }}
                            ButtonUI={({ onClick }) => (
                              <Stack
                                className={classes.topup}
                                direction="column"
                                sx={{
                                  alignItems: "start",
                                  cursor: "pointer",
                                  width: "100%"
                                }}
                              >
                                <Box
                                  sx={{
                                    display: "flex",
                                    gap: 1,
                                    justifyContent: "space-between",
                                    width: "100%"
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
                                      backgroundColor: "white"
                                    }}
                                    onChange={handleFileChange}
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
                                      borderRadius: "0.9rem"
                                    }}
                                  >
                                    Save Images
                                  </ButtonMui>
                                </Box>
                              </Stack>
                            )}
                            onDelete={handleFileDelete}
                            onChange={handleFileChange}
                          />
                          {/* <Typography>Hi</Typography> */}
                        </DialogMui>
                      </>
                    ) : (
                      <FileUpload
                        selectedFile={selectedFile}
                        accept="image/*"
                        loading={
                          (uploadFileLoading || uploadFileDeleteLoading) &&
                          isAdding
                        }
                        ButtonUI={({ onClick }) => (
                          <Stack
                            onClick={onClick}
                            className={classes.topup}
                            direction="column"
                            sx={{
                              alignItems: "start",
                              cursor: "pointer"
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: "0.7rem",
                                fontWeight: 700,
                                color: "#E77A50",
                                textDecoration: "none"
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
                    {/* <Typography
                      variant="body2"
                      sx={{ fontSize: "10px", fontWeight: 700 }}
                    >
                      Panels({totalPanels})
                    </Typography> */}
                  </Stack>
                </Box>
              </Box>

              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={0.5}
                alignItems="center"
                justifyContent={"space-between"}
                overflow={"auto"}
              >
                <Stack
                  sx={{ paddingTop: "0.3rem", fontWeight: 700 }}
                  direction={{ xs: "column", sm: "row" }}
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
                      backgroundColor: "white",
                      "& input": {
                        textAlign: "center",
                        padding: "5px 10px",
                        fontSize: "16px",
                        color: "#323232"
                      },
                      "& .MuiOutlinedInput-notchedOutline": {
                        border: "1px solid rgba(0, 0, 0, 0.2)"
                      },
                      "&.MuiOutlinedInput-root": {
                        boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
                        borderRadius: "12px"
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
                    /Panel
                  </Typography>

                  {/* <Box
                    sx={{
                      display: "flex",
                      width: 100,
                      borderRadius: "8px",
                      overflow: "hidden"
                    }}
                  >
                    {/* Hanger  
                    <Box
                      onClick={() =>
                        setSelected(prev => ({ ...prev, hanger: !prev.hanger }))
                      }
                      sx={{
                        ...base,
                        borderRight: 0,
                        borderRadius: "8px 0 0 8px",
                        backgroundColor: selected.hanger ? "#E77A50" : "#FFFFFF"
                      }}
                    >
                      <CoatHanger
                        size={26}
                        weight="thin"
                        color={selected.hanger ? "#FFFFFF" : "#000000"}
                      />
                    </Box>

                    {/* Shirt 
                    <Box
                      onClick={() =>
                        setSelected(prev => ({ ...prev, shirt: !prev.shirt }))
                      }
                      sx={{
                        ...base,
                        borderRadius: "0 8px 8px 0",
                        backgroundColor: selected.shirt ? "#E77A50" : "#FFFFFF"
                      }}
                    >
                      <ShirtFolded
                        size={26}
                        weight="thin"
                        color={selected.shirt ? "#FFFFFF" : "#000000"}
                      />
                    </Box>
                  </Box> */}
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

              <Box
                sx={{
                  maxWidth: 80
                }}
                className={classes.buttonGroup}
              >
                <Minus size={12} onClick={handleRemove} />
                <Typography
                  className={`ms-1 me-1`}
                  sx={{
                    fontSize: 14,
                    marginLeft: 1,
                    fontWeight: "bold",
                    marginRight: 1
                  }}
                >
                  {item?.quantity}
                </Typography>
                <Plus onClick={handleIncr} size={12} />
              </Box>
            </Stack>
          </Stack>
        </Box>
        {/* <Stack
          sx={{
            paddingTop: "0.3rem",
            border: "1px solid #0000001A",
            borderRadius: "1rem",
            backgroundColor: "#ffffff",
            padding: "0.3rem 0.5rem",
            overflowX: "auto"
          }}
          direction={"row"}
          spacing={"0.4rem"}
          alignItems={"center"}
          justifyContent={"space-between"}
        >
          <Typography
            sx={{
              fontSize: "0.9rem",
              fontWeight: 500,
              fontFamily: `${globalFonts.geist} !important`
            }}
          >
            Length: {item.length.value.toFixed(2)}
            {item.length.unit}
          </Typography>
          <Typography
            sx={{
              fontSize: "0.9rem",
              fontWeight: 500,
              fontFamily: `${globalFonts.geist} !important`
            }}
          >
            Breadth: {item.breadth.value.toFixed(2)}
            {item.breadth.unit}
          </Typography>
          <Typography
            sx={{
              fontSize: "0.9rem",
              fontWeight: 500,
              fontFamily: `${globalFonts.geist} !important`
            }}
          >
            {(item.length.value * item.breadth.value).toFixed(2)}sq.
            {item.breadth.unit}
          </Typography>

           // <InputTextMui
          //   disabled={updateCheckoutLinePriceAndDateLoading}
          //   value={productPrice}
          //   onChange={e => {
          //     const newValue = e.target.value.replace(/\D|(?<=\d{6})./g, "");
          //     setProductPrice(newValue);
          //   }}
          //   sx={{
          //     width: "4.5rem",
          //     "& input": {
          //       textAlign: "center",
          //       padding: "5px 10px",
          //       fontSize: "14px"
          //     }
          //   }}
          //   onKeyDown={e => {
          //     if (e.key === "Enter") {
          //       handleUpdatePrice();
          //     }
          //   }}
          //   onBlur={handleUpdatePrice}
          // />
          // <Typography
          //   variant="body2"
          //   sx={{ fontSize: "14px", fontWeight: 700, marginTop: "4px" }}
          //   className={classes.price}
          // >
          //   /Panel
          // </Typography> 
        </Stack> */}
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
            setSelectedLine(variantId);
            updateCart(variantId, 0, SERVICESLUG?.CURTAIN, lineId, afterATC);
          }}
        >
          <XCircle size={26} />
        </IconButton>
      </Box>
    </Box>
  );
};

export default CurtainCart;
