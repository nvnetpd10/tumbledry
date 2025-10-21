import React, { useState } from "react";
import {
  Stack,
  Box,
  Checkbox,
  FormControlLabel,
  List,
  ListItem,
  Typography,
  Grid,
  Card,
  CardActionArea,
  CardMedia,
  CardContent,
  IconButton,
  styled
} from "@mui/material";
import { X } from "@phosphor-icons/react";
import { useTheme } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import CustomDialogMui from "@saleor/components/CustomDialogMui/CustomDialogMui";
import SearchBarMui from "@saleor/components/SearchBarMui/SearchBarMui";
import { useCollectionsListing, useCollectionsProducts } from "../queries";
import { flattenServices } from "@saleor/packages/utils";

const Container = styled(Box)(() => ({
  border: "2px solid #D3D3D3",
  borderRadius: "12px",
  overflow: "hidden",
  width: "220px"
}));

const Item = styled(ListItem)(() => ({
  borderBottom: "2px solid #D3D3D3",
  "&:last-child": {
    borderBottom: "none"
  },
  paddingTop: "8px",
  paddingBottom: "8px"
}));

const defaultButtonStyle = {
  borderRadius: "12px",
  marginLeft: "0px !important",
  padding: "10px 14px",
  width: "8rem",
  fontSize: "12px",
  cursor: "pointer"
};

const useStyles = makeStyles(
  theme => ({
    selectedTap: {
      ...defaultButtonStyle,
      color: "white",
      border: "none",
      backgroundColor: theme.palette.primary.main,
      "@media (max-width:600px)": {
        width: "130px", // Fixed width for mobile screens
        height: "60px" // Fixed height for mobile screens
      }
    },
    unselectedTap: {
      ...defaultButtonStyle,
      color: "black",
      cursor: "not-allowed",
      backgroundColor: "rgba(247, 250, 255, 1)",
      border: "1px solid rgba(176, 176, 176, 1)",
      "@media (max-width:600px)": {
        width: "130px",
        height: "60px"
      }
    },

    containerGrid: {
      marginTop: `${theme.spacing(2)} !important`
    },

    categoryList: {
      [theme.breakpoints.down("sm")]: {
        order: 1
      }
    },
    productContainer: {
      [theme.breakpoints.down("sm")]: {
        order: 2 // Appear above OrderCart on smaller screens
      }
    },
    cardImage: {
      borderRadius: 8,
      width: 35,
      height: 35,
      [theme.breakpoints.down("sm")]: {
        width: 25,
        height: 25
      }
    },
    orderCart: {
      [theme.breakpoints.down("sm")]: {
        order: 3
      }
    },
    productName: {
      fontWeight: 700,
      fontSize: "14px !important",
      lineHeight: "21px !important",
      textAlign: "start",
      [theme.breakpoints.down("sm")]: {
        fontSize: "12px"
      }
    },
    productPrice: {
      color: "rgba(128, 125, 126, 1)",
      fontSize: "14px !important",
      margin: "4px 2px !important",
      [theme.breakpoints.down("sm")]: {
        fontSize: "12px",
        margin: "2px 1px"
      }
    },
    atcButton: {
      fontSize: "10px !important",
      padding: "4px 10px !important",
      cursor: "pointer",
      borderRadius: "8px",
      backgroundColor: "rgba(213, 255, 33, 1) !important",
      minWidth: "6rem !important",
      [theme.breakpoints.down("sm")]: {
        fontSize: "9px !important",
        width: "90px !important",
        height: "28px",
        padding: "0"
      }
    },
    orderSummary: {
      [theme.breakpoints.up("md")]: {
        marginTop: 0
      },
      marginTop: `${theme.spacing(2)} !important`
    }
  }),
  { name: "CreateOrder" }
);

const SelectGarmentModal = ({
  open,
  handleClose,
  editServiceId,
  serviceList,
  setPackageFormData
}) => {
  const theme = useTheme();
  const classes = useStyles();
  const [selectedCollections, setSelectedCollections] = useState([]);

  const services = flattenServices(serviceList);

  const {
    data: collectionsData,
    loading: collectionsLoading
  } = useCollectionsListing({
    displayLoader: true,
    skip: !open,
    variables: {
      first: 20,
      filter: {
        services: [editServiceId]
      }
    }
  });
  const collections = collectionsData?.collections?.edges || [];

  const {
    data: collectionsProduct,
    loading: collectionsProductLoading
  } = useCollectionsProducts({
    displayLoader: true,
    skip: !open,
    variables: {
      first: 30,
      filter: {
        services: [editServiceId],
        ...(selectedCollections.length > 0 ? { ids: selectedCollections } : {})
      }
    }
  });

  const handleToggle = category => () => {
    const categoryId = category.node.id;
    setSelectedCollections(prev =>
      prev.includes(categoryId)
        ? prev.filter(v => v !== categoryId)
        : [...prev, categoryId]
    );

    setPackageFormData(prev => {
      return {
        ...prev,
        validServiceInputs: prev.validServiceInputs.map(service =>
          service.service === editServiceId
            ? {
                ...service,
                validGarmentCollections: service.validGarmentCollections.includes(
                  categoryId
                )
                  ? service.validGarmentCollections.filter(
                      id => id !== categoryId
                    ) // remove if already exists
                  : [...service.validGarmentCollections, categoryId] // add if not
              }
            : service
        )
      };
    });
  };


  return (
    <CustomDialogMui
      title="Select Garment to Create Collection"
      open={open}
      handleClose={handleClose}
      sx={{
        "& .MuiDialog-paper": {
          minWidth: "70rem"
        }
      }}
    >
      <Stack spacing={2}>
        <SearchBarMui placeholder="Search by Garments" />
        <Stack
          direction="row"
          spacing={{ xs: 0, md: 2 }}
          sx={{
            display: {
              xs: "grid", // Use grid for small screens
              md: "flex" // Use flex for medium and larger screens
            },
            alignItems: {
              xs: "start",
              md: "center"
            },
            flexWrap: {
              md: "wrap"
            },
            gap: "12px",
            marginTop: "20px",
            gridTemplateColumns: {
              xs: "repeat(2, 1fr)" // 2 columns for small screens
            }
          }}
        >
          {services?.map(item => (
            <button
              className={
                editServiceId === item?.id
                  ? classes.selectedTap
                  : classes.unselectedTap
              }
            >
              {item?.name}
            </button>
          ))}
        </Stack>

        <Grid container>
          {" "}
          {/* adds gap between children */}
          {/* Left side */}
          <Grid item xs={3}>
            {collections.length > 0 ? (
              <Container>
                <List disablePadding>
                  {collections.map(category => (
                    <Item key={category?.node?.id}>
                      <FormControlLabel
                        control={
                          <Checkbox
                            checked={selectedCollections.includes(
                              category?.node?.id
                            )}
                            onChange={handleToggle(category)}
                            sx={{
                              color: theme.palette.primary.main,
                              "&.Mui-checked": {
                                color: theme.palette.primary.main
                              }
                            }}
                          />
                        }
                        label={category?.node?.name}
                      />
                    </Item>
                  ))}
                </List>
              </Container>
            ) : (
              <Typography
                sx={{
                  padding: "16px",
                  textAlign: "center",
                  color: "#666",
                  fontFamily: "Poppins"
                }}
              >
                No collections available for this service
              </Typography>
            )}
          </Grid>
          {/* Right side */}
          <Grid item xs={9}>
            <Box>
              {collectionsProduct?.collections?.edges.map(
                (collectionEdge: any) => {
                  const collection = collectionEdge.node;
                  const products = collection.products?.edges || [];

                  return (
                    <Box
                      key={collection?.id}
                      sx={{
                        border: "1px solid #E77A50",
                        borderRadius: 3,
                        p: 2,
                        mb: 4
                      }}
                    >
                      {/* Header */}
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          mb: 2
                        }}
                      >
                        <Typography variant="subtitle1" fontWeight={600}>
                          {collection.name || "Unnamed Collection"}
                        </Typography>
                        <IconButton
                          size="small"
                          onClick={() => {
                            setSelectedCollections(prev =>
                              prev.filter(id => id !== collection.id)
                            );

                            setPackageFormData(prev => ({
                              ...prev,
                              validServiceInputs: prev.validServiceInputs.map(
                                service =>
                                  service.service === editServiceId
                                    ? {
                                        ...service,
                                        validGarmentCollections: service.validGarmentCollections.filter(
                                          id => id !== collection.id
                                        )
                                      }
                                    : service
                              )
                            }));
                          }}
                        >
                          <X />
                        </IconButton>
                      </Box>

                      {/* Conditional rendering */}
                      {products.length === 0 ? (
                        <Typography variant="body2" color="text.secondary">
                          No products in this collection
                        </Typography>
                      ) : (
                        <Grid container spacing={2}>
                          {products.map((productEdge: any) => {
                            const product = productEdge.node;
                            return (
                              <Grid item xs={6} sm={4} md={2} key={product.id}>
                                <Card onClick={() => toggleSelect(product.id)}>
                                  <CardActionArea>
                                    <CardMedia
                                      component="img"
                                      height="100"
                                      image="https://via.placeholder.com/150"
                                      alt={product.name}
                                      sx={{ borderRadius: 2 }}
                                    />
                                    <CardContent
                                      sx={{
                                        p: 1,
                                        textAlign: "center",
                                        "&:last-child": { pb: 1 }
                                      }}
                                    >
                                      <Typography variant="body2">
                                        {product.name}
                                      </Typography>
                                    </CardContent>
                                  </CardActionArea>
                                </Card>
                              </Grid>
                            );
                          })}
                        </Grid>
                      )}
                    </Box>
                  );
                }
              )}
            </Box>
          </Grid>
        </Grid>
      </Stack>
    </CustomDialogMui>
  );
};

export default SelectGarmentModal;
