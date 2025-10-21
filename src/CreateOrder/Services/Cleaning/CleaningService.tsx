import React, { useCallback, useEffect, useState } from "react";
import { makeStyles } from "@material-ui/core";
import {
  Box,
  CircularProgress,
  Grid,
  ListItem,
  ListItemText,
  Stack,
  Typography
} from "@mui/material";
import CategoryList from "../../CategoryList";
import ProductContainer from "../../ProductContainer";
import {
  garmentListing,
  useCategoiesListing
} from "@saleor/CreateOrder/queries";
import {
  categoriesListing_garmentCategories_edges,
  categoriesListing_garmentCategories_edges_node
} from "@saleor/CreateOrder/types/categoriesListing";
import useCheckout from "@saleor/hooks/useCheckout";

import {
  garmentlisting,
  garmentlisting_garments_edges,
  garmentlistingVariables
} from "@saleor/CreateOrder/types/garmentlisting";
import { useLazyQuery } from "react-apollo";
import SearchBarCreateOrder from "@saleor/CreateOrder/SearchBarCreateOrder";
import debounce from "lodash-es/debounce";
import SearchList from "../../components/CreateOrderGarmentSearchList";

const useStyles = makeStyles(
  theme => ({
    containerGrid: {
      marginTop: theme.spacing(2)
    },
    categoryList: {
      [theme.breakpoints.down("sm")]: {
        order: 1
      }
    },
    productContainer: {
      [theme.breakpoints.down("sm")]: {
        order: 2 // Make this appear above OrderCart on smaller screens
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
      marginTop: theme.spacing(2),
      [theme.breakpoints.up("md")]: {
        marginTop: 0
      }
    }
  }),
  { name: "CleaningService" }
);

const CleaningService = () => {
  const classes = useStyles();
  const { selectedService } = useCheckout();
  const [searchValue, setSearchValue] = useState<string>("");
  const [
    selectedCategory,
    setSelectedCategroy
  ] = useState<categoriesListing_garmentCategories_edges_node | null>(null);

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

  const [
    getGarmentList,
    { data: garmentlist, loading: garmentloading, error, fetchMore }
  ] = useLazyQuery<garmentlisting, garmentlistingVariables>(garmentListing);

  const [
    searchGarmentList,
    { data: searchedGarmentList, loading: searchedGarmentLoading }
  ] = useLazyQuery<garmentlisting, garmentlistingVariables>(garmentListing);

  const categories: (categoriesListing_garmentCategories_edges | null)[] =
    categorieslist?.garmentCategories?.edges || [];

  useEffect(() => {
    if (!loading && categories) {
      getGarmentList({
        variables: {
          first: 10,
          filter: {
            garmentService: [selectedServiceId],
            garmentCategory: [categories[0]?.node?.id]
          },
          service: [selectedServiceId]
        }
      });
      setSelectedCategroy(categories[0]?.node);
    }
  }, [loading]);

  const handleCategory = (
    item: categoriesListing_garmentCategories_edges_node
  ) => {
    getGarmentList({
      variables: {
        first: 10,
        filter: {
          garmentService: [selectedServiceId],
          garmentCategory: [item?.id]
        },
        service: [selectedServiceId]
      }
    });
    setSelectedCategroy(item);
  };

  const handleFetchMore = () => {
    const hasNext = garmentlist?.garments?.pageInfo?.hasNextPage;
    const after = garmentlist?.garments?.pageInfo?.endCursor;
    if (hasNext) {
      fetchMore({
        query: garmentListing,
        updateQuery: (previousResults, { fetchMoreResult }) => {
          if (!fetchMoreResult) {
            return previousResults;
          }
          return {
            garments: {
              ...fetchMoreResult?.garments,
              edges: [
                ...previousResults?.garments?.edges,
                ...fetchMoreResult?.garments?.edges
              ]
            }
          };
        },
        variables: {
          first: 10,
          filter: {
            garmentService: [selectedServiceId],
            garmentCategory: [selectedCategory?.id]
          },
          service: [selectedServiceId],
          after
        }
      });
    }
  };

  const debouncedSearch = useCallback(
    debounce((searchValue: string) => {
      setSearchValue(searchValue);
      searchGarmentList({
        variables: {
          first: 10,
          filter: {
            ...(searchValue && { search: searchValue })
          }
        }
      });
    }, 500),
    []
  );

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value.trim();
    debouncedSearch(value);
  };

  return (
    <>
      <Grid
        className={classes.containerGrid}
        container
        spacing={2}
        justifyContent="space-between"
        sx={{ marginTop: 0 }}
      >
        <Grid item xs={12} sm={5} md={4} className={classes.categoryList}>
          <CategoryList
            categories={categories}
            loading={loading}
            selectedCategory={selectedCategory}
            handleCategory={handleCategory}
          />
        </Grid>

        <Grid
          item
          xs={12}
          sm={7}
          md={8}
          className={classes.productContainer}
          sx={{
            flexBasis: {
              xs: "98.333333% !important",
              sm: "68.333333% !important"
            }
          }}
        >
          <ProductContainer
            garmentlist={garmentlist}
            loading={garmentloading}
            handleFetchMore={handleFetchMore}
            error={error}
            selectedCategory={selectedCategory} // Pass selectedCategory as a prop to trigger rerender
          />
        </Grid>

        {/* <Grid item xs={12} sm={12} md={5} className={classes.orderCart}>
          <OrderCart />
        </Grid> */}
      </Grid>
    </>
  );
};

export default CleaningService;
