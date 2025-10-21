import React, { useState } from "react";
import { PencilSimpleLine, Trash } from "@phosphor-icons/react";
import { makeStyles } from "@material-ui/core/styles";
import {
  Box,
  Container,
  Stack,
  Typography,
  Checkbox,
  Grid,
  CircularProgress
} from "@mui/material";
import { useLocalState } from "../../containers/LocalState/LocalState";
import { Minus, Plus } from "@phosphor-icons/react";
import ButtonMui from "../../components/ButtonMui/ButtonMui";
import { SERVICESLUG } from "@saleor/CreateOrder/constant";
import useCheckout from "@saleor/hooks/useCheckout";
import useRouter from "use-react-router";
import { useCategoiesListing } from "@saleor/CreateOrder/queries";

const useStyles = makeStyles(
  theme => ({
    container: {
      position: "relative",
      maxWidth: "100%",
      minHeight: "100%",
      border: "2px solid rgba(220, 223, 228, 1)",
      borderRadius: 12,
      padding: "0.8rem",
      backgroundColor: "#F1F1F1"
    },
    heading: {
      fontSize: 24,
      fontWeight: 600,
      borderBottom: "1px solid rgba(209, 209, 216, 1)",
      padding: "3px 0 8px 0",
      margin: 0
    },
    itemRowNew: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "8px 0",
      marginTop: 8,
      "&:last-child": {
        borderBottom: "none"
      }
    },
    itemRow: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      // borderBottom: "1px solid #e0e0e0 !important",
      // padding: "8px 0",
      // marginTop: 8,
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
      height: 112,
      width: 112,
      borderRadius: "0.8rem !important"
    },
    buttonGroup: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "4px",
      padding: "0.4rem 0.5rem",
      background: "rgba(246, 246, 246, 1)",
      borderRadius: 12,
      border: "1px solid #00000033"
    },
    price: {
      color: "rgba(128, 125, 126, 1)"
    },
    itemActions: {
      display: "flex",
      alignItems: "center",
      gap: "16px" // Increased gap for proper alignment
    },
    topup: {
      border: "1px solid rgba(60, 66, 66, 1)",
      borderRadius: 8,
      padding: "2px 12px 2px 4px"
    },
    disabled: {
      color: "rgba(128, 125, 126, 1)"
    }
  }),
  { name: "Order-Create" }
);

const SubItemList = ({ subItem, index }) => {
  const classes = useStyles();
  const [quantity, setQuantity] = useState(1);
  const [enableEdit, setEnableEdit] = useState(false);
  const { cartSubItems } = useLocalState();
  const { checkoutCartLoading } = useCheckout();

  const handleRemove = () => {
    if (quantity > 1) {
      setQuantity(qty => qty - 1);
    } else {
      const removeSubItem = cartSubItems?.filter(
        item => item.id !== subItem?.id
      );
      // handleCartSubItems(removeSubItem);
    }
  };

  const handleIncr = () => {};

  return (
    <Grid container key={index}>
      <Grid
        sx={{ fontSize: "11px", fontWeight: 600 }}
        item
        xs={3}
        sm={3}
        md={3}
      >
        {subItem?.category}
      </Grid>
      <Grid
        sx={{ fontSize: "11px", fontWeight: 600 }}
        item
        xs={3}
        sm={3}
        md={3}
      >
        {subItem?.name}
      </Grid>
      <Grid
        sx={{ pointerEvents: `${enableEdit ? "unset" : "none"}` }}
        item
        xs={3}
        sm={3}
        md={3}
      >
        <Box className={classes.buttonGroup}>
          {checkoutCartLoading ? (
            <CircularProgress sx={{ color: "#000" }} size={18} />
          ) : (
            <>
              <Minus size={12} onClick={handleRemove} />
              <Typography
                className="ms-1 me-1"
                sx={{
                  fontSize: 14,
                  marginLeft: 1,
                  marginRight: 1
                }}
              >
                {quantity}
              </Typography>
              <Plus onClick={handleIncr} size={12} />
            </>
          )}
        </Box>
      </Grid>
      {!enableEdit ? (
        <Grid
          sx={{
            fontSize: "8px",
            fontWeight: 700,
            color: "rgba(68, 120, 9, 1)",
            textDecoration: "underline",
            textAlign: "end",
            cursor: "pointer"
          }}
          onClick={() => {
            setEnableEdit(true);
          }}
          item
          xs={3}
          sm={3}
          md={3}
        >
          Edit
        </Grid>
      ) : (
        <></>
      )}
    </Grid>
  );
};

const renderCart = (service, productId, categoryType) => {
  const classes = useStyles();
  const { cartSubItems } = useLocalState();
  const {
    checkoutLines,
    deleteAddOn,
    updateCart,
    selectedService,
    checkoutCartLoading
  } = useCheckout();
  const [selectedLine, setSelectedLine] = useState(null);
  const { history } = useRouter();

  // New state to track the loading delete for an add-on
  const [loadingDeleteId, setLoadingDeleteId] = useState(null);

  const product = checkoutLines?.[service]?.find(
    item => item?.id === productId
  );

  const name = product?.variant?.name || product?.variant?.product?.name;
  const image =
    (product?.variant?.images?.length && product?.variant?.images[0]?.url) ||
    "";
  const alt =
    (product?.variant?.images?.length && product?.variant?.images[0]?.alt) ||
    "";
  const quantity = product?.quantity;
  const price = product?.linePrice?.amount;

  const handleIncr = () => {
    const totalQuantity = quantity + 1;
    setSelectedLine(product?.id);
    updateCart(
      product?.variant?.id,
      totalQuantity,
      selectedService?.slug,
      product?.id
    );
  };

  const handleRemove = () => {
    if (quantity > 1) {
      const totalQuantity = quantity - 1;
      setSelectedLine(product?.id);
      updateCart(
        product?.variant?.id,
        totalQuantity,
        selectedService?.slug,
        product?.id
      );
    }
  };

  const afterATC = () => {
    history.goBack();
  };

  const handleLineDelete = () => {
    setSelectedLine(productId?.id);
    updateCart(
      product?.variant?.id,
      0,
      selectedService?.slug,
      product?.id,
      afterATC
    );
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

  switch (service) {
    case SERVICESLUG.CLEANING:
      return (
        <Stack direction="column" sx={{ width: "100%" }}>
          <Box className={classes.itemRow}>
            <Box className={classes.itemDetails}>
              <Box>
                <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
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
                      justifyContent: "space-between"
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: 20,
                        fontWeight: 700,
                        marginTop: "0.2rem"
                      }}
                    >
                      {categoryType} - {name}
                    </Typography>

                    <Box sx={{ marginY: 0.5 }}>
                      {product?.addOns?.map(item => (
                        <Stack
                          key={item?.id}
                          direction="row"
                          justifyContent="space-between"
                          spacing={{ xs: 1, md: 2 }}
                          alignItems="center"
                        >
                          <Stack direction="row">
                            <Typography sx={{ fontSize: 10, fontWeight: 700 }}>
                              {item?.childLine?.variant?.name}
                            </Typography>
                          </Stack>
                          <Stack direction="row" spacing={{ xs: 0.5, md: 1 }}>
                            <Typography sx={{ fontSize: 10, fontWeight: 700 }}>
                              ₹{item?.childLine?.linePrice?.amount}
                            </Typography>
                            {loadingDeleteId === item?.id ? (
                              <CircularProgress
                                sx={{
                                  color: "#000000",
                                  "& svg": { margin: "0 !important" }
                                }}
                                size={12}
                              />
                            ) : (
                              <Trash
                                size={12}
                                onClick={() => handleAddOnDelete(item?.id)}
                                style={{ cursor: "pointer" }}
                              />
                            )}
                          </Stack>
                        </Stack>
                      ))}
                    </Box>
                    <Box display={"flex"} gap={1} marginBottom={"0.2rem"}>
                      <Box
                        sx={{ maxWidth: 80 }}
                        className={classes.buttonGroup}
                      >
                        {checkoutCartLoading ? (
                          <CircularProgress
                            sx={{ color: "#000", marginY: 0.2, maxWidth: 80 }}
                            size={10}
                          />
                        ) : (
                          <>
                            <Minus size={10} onClick={handleRemove} />
                            <Typography
                              className="ms-1 me-1"
                              sx={{
                                fontSize: 14,
                                marginLeft: 1,
                                marginRight: 1
                              }}
                            >
                              {quantity}
                            </Typography>
                            <Plus onClick={handleIncr} size={10} />
                          </>
                        )}
                      </Box>
                      <Box
                        className={classes.buttonGroup}
                        sx={{ backgroundColor: "#fff" }}
                      >
                        <Typography sx={{ fontWeight: "bold" }}>
                          Rs.{price}
                        </Typography>
                      </Box>
                      <Typography
                        sx={{ position: "relative", bottom: "-1rem" }}
                      >
                        /piece
                      </Typography>
                    </Box>
                  </Stack>
                </Stack>
              </Box>
              <Box
                display="flex"
                justifyContent="flex-end"
                gap={1}
                sx={{
                  position: { xs: "absolute" },
                  marginTop: { xs: 2, sm: 0 },
                  top: { xs: 16 },
                  right: { xs: 16 }
                }}
              >
                <PencilSimpleLine
                  size={20}
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    history.goBack();
                  }}
                />
                <Trash
                  size={20}
                  style={{ cursor: "pointer" }}
                  onClick={handleLineDelete}
                />
              </Box>
            </Box>
          </Box>
        </Stack>
      );
    case SERVICESLUG.CARPET:
      return (
        <Stack
          direction="column"
          sx={{
            justifyContent: "space-between",
            borderBottom: "1px solid #e0e0e0",
            paddingBottom: 1
          }}
        >
          <Box className={classes.itemRowNew}>
            <Box
              sx={{
                justifyContent: "space-between",
                alignItems: "start",
                width: "100%"
              }}
              className={classes.itemDetails}
            >
              <Box>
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
                      justifyContent: "space-between"
                    }}
                  >
                    <Typography sx={{ fontSize: 14, fontWeight: 700 }}>
                      {name}
                    </Typography>

                    <Box sx={{ marginY: 0.5 }}>
                      {product?.addOns?.map(item => (
                        <Stack
                          key={item?.id}
                          direction="row"
                          justifyContent="space-between"
                          spacing={{ xs: 1, md: 2 }}
                          alignItems="center"
                        >
                          <Stack direction="row">
                            <Typography sx={{ fontSize: 10, fontWeight: 700 }}>
                              {item?.childLine?.variant?.name}
                            </Typography>
                          </Stack>
                          <Stack direction="row" spacing={{ xs: 0.5, md: 1 }}>
                            <Typography sx={{ fontSize: 10, fontWeight: 700 }}>
                              ₹{item?.childLine?.linePrice?.amount}
                            </Typography>
                            {loadingDeleteId === item?.id ? (
                              <CircularProgress
                                sx={{
                                  color: "#000000",
                                  "& svg": { margin: "0 !important" }
                                }}
                                size={12}
                              />
                            ) : (
                              <Trash
                                size={12}
                                onClick={() => handleAddOnDelete(item?.id)}
                                style={{ cursor: "pointer" }}
                              />
                            )}
                          </Stack>
                        </Stack>
                      ))}
                    </Box>

                    <Box
                      sx={{
                        maxWidth: 80
                      }}
                      className={classes.buttonGroup}
                    >
                      {checkoutCartLoading ? (
                        <CircularProgress
                          sx={{ color: "#000", marginY: 0.2, maxWidth: 80 }}
                          size={10}
                        />
                      ) : (
                        <>
                          <Minus size={10} onClick={handleRemove} />
                          <Typography
                            className="ms-1 me-1"
                            sx={{
                              fontSize: 9,
                              marginLeft: 1,
                              marginRight: 1
                            }}
                          >
                            {quantity}
                          </Typography>
                          <Plus onClick={handleIncr} size={10} />
                        </>
                      )}
                    </Box>
                  </Stack>
                </Stack>
              </Box>
              <Box className={classes.itemActions}>
                <Stack
                  className={classes.topup}
                  direction="column"
                  sx={{ alignItems: "start", border: "none" }}
                >
                  {/* Additional content if needed */}
                </Stack>
              </Box>
            </Box>
          </Box>
          <Stack
            direction="row"
            sx={{ justifyContent: "space-between", alignItems: "center" }}
          >
            <Typography
              variant="body2"
              sx={{ fontSize: "14px", fontWeight: 700 }}
              className={classes.price}
            >
              {price?.toFixed(2)}/Piece
            </Typography>
            <Box>
              {/* <Typography sx={{ fontSize: 10, fontWeight: 700 }}>
                Length({product["Length"]}ft) X Breadth({product["Breadth"]}ft)
              </Typography> */}
            </Box>
          </Stack>
        </Stack>
      );

    default:
      return (
        <Stack direction="column" sx={{ justifyContent: "space-between" }}>
          <Box
            sx={{ display: "flex", flexDirection: "column" }}
            className={classes.itemRow}
          >
            <Box sx={{ width: "100%" }} className={classes.itemDetails}>
              <Box>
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
                      justifyContent: "space-between"
                    }}
                  >
                    <Typography sx={{ fontSize: 14, fontWeight: 700 }}>
                      {name}
                    </Typography>
                    <Box sx={{ marginY: 0.5 }}>
                      {product?.addOns?.map(item => (
                        <Stack
                          key={item?.id}
                          direction="row"
                          justifyContent="space-between"
                          spacing={{ xs: 1, md: 2 }}
                          alignItems="center"
                        >
                          <Stack direction="row">
                            <Typography sx={{ fontSize: 10, fontWeight: 700 }}>
                              {item?.childLine?.variant?.name}
                            </Typography>
                          </Stack>
                          <Stack direction="row" spacing={{ xs: 0.5, md: 1 }}>
                            <Typography sx={{ fontSize: 10, fontWeight: 700 }}>
                              ₹{item?.childLine?.linePrice?.amount}
                            </Typography>
                            {loadingDeleteId === item?.id ? (
                              <CircularProgress
                                sx={{
                                  color: "#000000",
                                  "& svg": { margin: "0 !important" }
                                }}
                                size={12}
                              />
                            ) : (
                              <Trash
                                size={12}
                                onClick={() => handleAddOnDelete(item?.id)}
                                style={{ cursor: "pointer" }}
                              />
                            )}
                          </Stack>
                        </Stack>
                      ))}
                    </Box>
                  </Stack>
                </Stack>
                <Typography
                  variant="body2"
                  sx={{ fontSize: "14px", fontWeight: 700, marginTop: "4px" }}
                  className={classes.price}
                >
                  ₹{product?.pricePerWeight?.amount || 0}/Kg
                </Typography>
              </Box>
            </Box>
            {cartSubItems?.length ? (
              <Stack
                sx={{ paddingBottom: 1, width: "100%", marginTop: 1 }}
                direction="column"
              >
                {cartSubItems?.map((subItem: any, index: number) => (
                  <SubItemList key={index} subItem={subItem} index={index} />
                ))}
              </Stack>
            ) : null}
          </Box>
        </Stack>
      );
  }
};

const TopUpCart = ({ serviceSlug, productId }) => {
  const classes = useStyles();
  const { selectedService, checkoutLines } = useCheckout();
  const [selectedVariant, setSelectVariant] = useState(null);

  const selectedServiceId = selectedService?.primary;

  const { data: categorieslist, loading } = useCategoiesListing({
    displayLoader: true,
    variables: {
      first: 10,
      filter: {
        garmentService: [selectedServiceId]
      }
    }
  });

  const categoryType = categorieslist?.garmentCategories?.edges[0].node?.name;

  return (
    <Container
      maxWidth="xl"
      className={classes.container}
      sx={{ position: "relative" }}
    >
      {/* <h3 className={classes.heading}>All Items</h3> */}

      {renderCart(serviceSlug, productId, categoryType)}

      {/* <Stack sx={{ padding: "1rem" }}>
        <Stack
          spacing={0.2}
          direction="row"
          sx={{ justifyContent: "start", alignItems: "center" }}
        >
          <Checkbox
            sx={{
              color: "rgba(168, 200, 32, 1)",
              paddingLeft: 0,
              "&.Mui-checked": {
                color: "rgba(168, 200, 32, 1)"
              }
            }}
          />
          <span style={{ fontSize: 12, fontWeight: 600 }}>
            Express Service(on overall bill)
          </span>
        </Stack>
      </Stack> */}

      {/* Button Box - Responsive */}

      {/* <ButtonMui
          sx={{ fontSize: 14, padding: "8px 30px" }}
          buttonType="primary"
          onClick={() => {
            history.goBack();
          }}
        >
          Continue with Items
        </ButtonMui> */}
    </Container>
  );
};

export default TopUpCart;
