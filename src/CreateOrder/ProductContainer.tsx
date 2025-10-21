import React, { useState, useEffect } from "react";
import {
  Stack,
  Typography,
  Container,
  Button,
  Grid,
  Box,
  Skeleton
} from "@mui/material";
import { makeStyles } from "@material-ui/core/styles";
import ProductCard from "../components/ProductCard/ProductCard";
import AddNewItem from "./AddNewItem";
import { CaretRight } from "@phosphor-icons/react/dist/ssr/CaretRight";
import { CaretLeft } from "@phosphor-icons/react/dist/ssr/CaretLeft";
import { useLocalState } from "../containers/LocalState/LocalState";
import { SmileyXEyes } from "@phosphor-icons/react";
import {
  garmentlisting,
  garmentlisting_garments_edges
} from "./types/garmentlisting";
import { SERVICESLUG } from "./constant";
import { ApolloError } from "apollo-client";
import { categoriesListing_garmentCategories_edges_node } from "./types/categoriesListing";
import useCheckout from "@saleor/hooks/useCheckout";
import { useTheme } from "@material-ui/styles";

const useStyles = makeStyles(
  theme => ({
    title: {
      fontSize: "20px !important",
      padding: "18px 0 14px 10px",
      color: "#454545"
    },
    box: {
      position: "relative",
      border: "1px solid rgba(220, 223, 228, 1)",
      borderRadius: "24px",
      paddingLeft: "8px !important",
      paddingRight: "0px !important"
    },
    gridContainer: {
      minHeight: 420,
      alignContent: "start",
      marginLeft: "0px !important",
      [theme.breakpoints.down("sm")]: {
        alignContent: "center"
      }
    },
    caretEnabled: {
      color: "rgba(102, 112, 133, 1)",
      cursor: "pointer"
    },
    caretDisabled: {
      color: "rgba(0,0,0,0.26)"
    },
    navButton: {
      border: "1px solid rgba(176, 176, 176, 1)",
      padding: "4px 6px",
      borderRadius: "8px",
      lineHeight: 1
    }
  }),
  { name: "product-container" }
);

const ProductContainer = ({
  garmentlist,
  error,
  loading,
  handleFetchMore,
  selectedCategory,
  setSelectedSublines,
  selectedSublines
}: {
  garmentlist: garmentlisting;
  error?: ApolloError;
  loading?: boolean;
  handleFetchMore?: () => void;
  selectedCategory: categoriesListing_garmentCategories_edges_node | null;
  setSelectedSublines: (sublines: any[]) => void;
  selectedSublines: any[];
}) => {
  const classes = useStyles();
  const { checkoutLines, selectedService, checkoutCartLoading } = useCheckout();
  const [currentPage, setCurrentPage] = useState(0);
  const theme = useTheme();
  const PerPage = 9; // Maximum to show per page
  const garments: garmentlisting_garments_edges[] =
    garmentlist?.garments?.edges;
  const totalCount: number = garmentlist?.garments?.totalCount;

  const temp =
    checkoutLines[selectedService?.subServiceSlug]?.[0]?.sublines?.length;

  useEffect(() => {
    setCurrentPage(0);
  }, [selectedCategory]);

  const handleNext = () => {
    if (!(endIndex >= garments?.length)) {
      setCurrentPage(currentPage + 1);
      if (totalCount > garments?.length) {
        handleFetchMore();
      }
    }
  };

  const handlePrevious = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const garmentLoading: boolean =
    (!garments && !garments?.length && !error?.message) || loading;
  const startIndex = currentPage * PerPage;
  const endIndex = startIndex + PerPage;
  const visibleItems: garmentlisting_garments_edges[] = garments?.slice(
    startIndex,
    endIndex
  );
  const leftItems = totalCount - endIndex;
  const showProducts = !error?.message && visibleItems?.length;
  const checkoutservice = checkoutLines[selectedService.subServiceSlug];

  return (
    <>
      <Container maxWidth="md" className={classes.box}>
        <Typography
          sx={{
            fontSize: "1.4rem",
            fontWeight: 600,
            marginY: "1rem",
            color: "#454545",
            marginLeft: "0.7rem"
          }}
        >
          Choose Garments
        </Typography>
        {selectedService?.slug === SERVICESLUG.LAUNDRY && (
          <Typography
            className={classes.title}
            sx={{
              fontSize: "20px",
              lineHeight: 1.3,
              color: "rgba(69, 69, 69, 1)",
              marginBottom: "20px",
              textAlign: "start",
              fontWeight: "600"
            }}
          >
            (
            {selectedSublines?.reduce(
              (acc, item) => acc + (item.quantity || 0),
              0
            )}
            /{checkoutLines[selectedService?.subServiceSlug]?.[0]?.subQuantity})
          </Typography>
        )}
        {garmentLoading ? (
          <ProductContainer.Skeleton />
        ) : (
          <>
            <Grid className={classes.gridContainer} container spacing={0}>
              {showProducts ? (
                visibleItems.map(
                  (item: garmentlisting_garments_edges, index) => (
                    <Grid
                      item
                      xs={4}
                      sm={4}
                      md={4}
                      key={index}
                      sx={{ paddingTop: "0px !important" }}
                    >
                      <Box
                        display="flex"
                        flexDirection="column"
                        alignItems="center"
                      >
                        <ProductCard
                          garment={item?.node}
                          index={index}
                          setSelectedSublines={setSelectedSublines}
                          selectedSublines={selectedSublines}
                        />
                      </Box>
                    </Grid>
                  )
                )
              ) : (
                <Grid
                  item
                  xs={12}
                  sm={12}
                  md={12}
                  sx={{ alignContent: "center" }}
                >
                  <Stack
                    direction={"column"}
                    alignItems={"center"}
                    justifyContent={"center"}
                  >
                    <SmileyXEyes size={64} />
                    <Typography
                      sx={{
                        textAlign: "center",
                        fontSize: "18px",
                        fontWeight: 700
                      }}
                      variant="body1"
                    >
                      No items found
                    </Typography>
                  </Stack>
                </Grid>
              )}
            </Grid>
            {showProducts ? (
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  margin: "10px 0",
                  alignItems: "center",
                  marginLeft: "10px"
                }}
              >
                {leftItems > 0 ? (
                  <Typography sx={{ fontSize: 14 }} variant="h5">
                    <span style={{ color: "#E77A50" }}> + </span> {leftItems}{" "}
                    More
                  </Typography>
                ) : (
                  <></>
                )}
                <Stack
                  direction="row"
                  sx={{ marginLeft: 3, marginRight: 2 }}
                  spacing={1}
                >
                  <Box onClick={handlePrevious} className={classes.navButton}>
                    <CaretLeft
                      className={
                        currentPage === 0
                          ? classes.caretDisabled
                          : classes.caretEnabled
                      }
                      size={20}
                      weight="bold"
                    />
                  </Box>
                  <Box onClick={handleNext} className={classes.navButton}>
                    <CaretRight
                      className={
                        endIndex >= garments?.length
                          ? classes.caretDisabled
                          : classes.caretEnabled
                      }
                      size={20}
                      weight="bold"
                    />
                  </Box>
                </Stack>
              </Box>
            ) : (
              <></>
            )}
          </>
        )}
      </Container>
      {/* {openProductForm ? <AddNewItem closeForm={handleClose} /> : <></>} */}
    </>
  );
};

ProductContainer.Skeleton = () => {
  const classes = useStyles();
  return (
    <Grid className={classes.gridContainer} container spacing={2}>
      {Array.from({ length: 9 }).map((_, index) => (
        <Grid item xs={4} sm={4} md={4} key={index}>
          <Skeleton variant="rounded" height={92} width={92} />
        </Grid>
      ))}
    </Grid>
  );
};

export default ProductContainer;
