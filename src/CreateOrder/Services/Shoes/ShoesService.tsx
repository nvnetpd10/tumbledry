import React, { useCallback, useEffect, useState } from "react";
import { makeStyles } from "@material-ui/core";
import { Grid } from "@mui/material";
import ProductContainer from "../../ProductContainer";
import {
  garmentListing,
  useCategoiesListing
} from "@saleor/CreateOrder/queries";
import useCheckout from "@saleor/hooks/useCheckout";
import { SERVICESLUG } from "@saleor/CreateOrder/constant";
import { useLazyQuery } from "react-apollo";
import {
  garmentlisting,
  garmentlistingVariables
} from "@saleor/CreateOrder/types/garmentlisting";
import {
  categoriesListing_garmentCategories_edges,
  categoriesListing_garmentCategories_edges_node
} from "@saleor/CreateOrder/types/categoriesListing";
import SearchBarCreateOrder from "@saleor/CreateOrder/SearchBarCreateOrder";
import SearchList from "../../components/CreateOrderGarmentSearchList";
import { debounce } from "lodash-es";

const useStyles = makeStyles(
  theme => ({
    containerGrid: {
      marginTop: theme.spacing(2)
    },
    productContainer: {
      marginBottom: theme.spacing(2)
    }
  }),
  { name: "ShoesService" }
);

const ShoesService = () => {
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
            garmentService: [selectedServiceId],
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
        sx={{ marginTop: 0 }}
        className={classes.containerGrid}
        container
        spacing={2}
      >
        {/* Product Container */}
        <Grid item xs={12} md={12} className={classes.productContainer}>
          <ProductContainer
            garmentlist={garmentlist}
            loading={garmentloading}
            handleFetchMore={handleFetchMore}
            error={error}
            selectedCategory={selectedCategory} // Pass selectedCategory as a prop to trigger rerender
          />
        </Grid>

        {/* Order Cart */}
        {/* <Grid item xs={12} md={5}>
          <OrderCart />
        </Grid> */}
      </Grid>
    </>
  );
};

export default ShoesService;
